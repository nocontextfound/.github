// Photographs every frame of art/cat/cat.html: node art/cat.mjs <light|dark> <folder>. Used by art/cat.sh.
import { spawn } from 'node:child_process'; import http from 'node:http'; import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises'; import os from 'node:os'; import path from 'node:path'
const [look, out] = process.argv.slice(2), here = path.join(import.meta.dirname, 'cat'), types = { html: 'text/html', js: 'text/javascript', png: 'image/png' }
const server = http.createServer(async (ask, answer) => { try { const file = path.basename(new URL(ask.url, 'http://x').pathname), data = await readFile(path.join(here, file)); answer.writeHead(200, { 'content-type': types[file.split('.').pop()] }); answer.end(data) } catch { answer.writeHead(404); answer.end() } }).listen(0, '127.0.0.1')
await new Promise((done) => server.on('listening', done))
const profile = await mkdtemp(path.join(os.tmpdir(), 'cat-')), chrome = spawn(process.env.CHROME, ['--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
const address = await new Promise((done) => { let text = ''; chrome.stderr.on('data', (some) => { text += some; const found = text.match(/ws:\/\/\S+/); if (found) done(found[0]) }) })
const tab = (await (await fetch(`http://127.0.0.1:${new URL(address).port}/json`)).json()).find((one) => one.type === 'page'), socket = new WebSocket(tab.webSocketDebuggerUrl)
await new Promise((done) => { socket.onopen = done })
let id = 0; const open = new Map()
socket.onmessage = ({ data }) => { const said = JSON.parse(data); open.get(said.id)?.(said.result) }
const go = (method, params = {}) => new Promise((done) => { open.set(++id, done); socket.send(JSON.stringify({ id, method, params })) })
const js = async (expression) => (await go('Runtime.evaluate', { expression, returnByValue: true })).result?.value
await go('Emulation.setDeviceMetricsOverride', { width: 800, height: 500, deviceScaleFactor: 2, mobile: false })
await go('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/cat.html#${look}` })
for (let n = 0; n < 100 && !(await js('window.isReady')); n++) await new Promise((done) => setTimeout(done, 50))
const frames = await js('window.frames')
for (let n = 0; n < frames; n++) { await js(`show(${n})`); const { data } = await go('Page.captureScreenshot', { format: 'png' }); await writeFile(path.join(out, `${String(n).padStart(4, '0')}.png`), Buffer.from(data, 'base64')) }
chrome.kill(); server.close(); await new Promise((done) => chrome.on('exit', done)); await rm(profile, { recursive: true, force: true, maxRetries: 5 }); process.exit(frames ? 0 : 1)
