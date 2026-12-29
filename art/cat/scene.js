// The shelf from Shoo's website, with other boxes. One pixel of the drawing is four on the page. It only draws while something moves.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16)
const LOOKS = {
  light: { greys: ['#f1f1ef', '#e7e7e5', '#dadad8', '#c6c7c8', '#abadb1', '#8d9096'], orange: ['#ff7a1a', '#d35b08', '#ffa766'], ink: '#141416', quiet: '#5d5f65' },
  dark: { greys: ['#1d1e22', '#25262b', '#2e3036', '#3b3d44', '#4c4f57', '#62656e'], orange: ['#ff8a4c', '#d9622a', '#ffb58c'], ink: '#f5f5f4', quiet: '#a8aab0' },
}
export const PIXEL = 4, HIGH = 90
const SHELF = 52, FLOOR = 80, CAT = { wide: 48, high: 32 }, GRAVITY = 650

/** A made-up day: minutes in each app, and the orders that let it stay. */
const APPS = [['Notes', 95, 'all one'], ['Browser', 45, 'all'], ['Chess', 38, 'all'], ['Music', 30, 'all']]

export class Scene {
  constructor(canvas, pictures) {
    this.canvas = canvas; this.pen = canvas.getContext('2d'); this.pictures = pictures
    this.all = this.boxes = APPS.map(([name, minutes, fits], n) => ({ name, minutes, fits, high: 14 + (n * 5) % 7, least: Math.ceil((name.length * 7.5) / PIXEL), x: 0, y: 0, speed: 0 }))
    this.cat = { x: 0, y: 0, dx: 0, dy: 0, held: false, home: true, pose: 'sit-void', until: 0 }
  }

  size(width, isDark, isStill) {
    this.look = LOOKS[isDark ? 'dark' : 'light']; this.isStill = isStill
    this.wide = Math.ceil(width / PIXEL)
    const sharp = Math.min(3, Math.ceil(devicePixelRatio || 1))
    this.scale = PIXEL * sharp; this.sharp = sharp
    this.canvas.width = this.wide * this.scale; this.canvas.height = HIGH * this.scale
    this.canvas.style.width = this.wide * PIXEL + 'px'
    // A narrow screen has room for four apps with their names, not for six.
    this.isNarrow = this.wide < 176; this.boxes = this.all.filter((box) => !this.isNarrow || !['Maps', 'Mail'].includes(box.name))
    this.end = Math.floor(this.wide * (this.isNarrow ? 0.86 : 0.64)); this.margin = this.wide < 150 ? 8 : Math.round(Math.min(80, width * 0.05) / PIXEL)
    this.wall(); this.plan(true)
  }

  wall() {
    const wall = document.createElement('canvas'), pen = wall.getContext('2d')
    wall.width = this.wide; wall.height = HIGH
    for (let y = 0; y < HIGH; y++) for (let x = 0; x < this.wide; x++) {
      const shade = y >= FLOOR ? 2.6 - (1.4 * (y - FLOOR)) / 10 : Math.min(1, y / 14) * (0.06 + 0.95 * (y / HIGH) * Math.abs(x / this.wide - 0.35) + 0.25 * (y / HIGH))
      pen.fillStyle = this.look.greys[Math.floor(shade) + (shade % 1 > BAYER[(y & 3) * 4 + (x & 3)] ? 1 : 0)]
      pen.fillRect(x, y, 1, 1)
    }
    pen.fillStyle = this.look.greys[4]; pen.fillRect(0, FLOOR, this.wide, 1); pen.fillRect(this.margin - 4, SHELF + 3, this.end - this.margin + 4, 1)
    for (const x of [this.margin - 2, this.isNarrow ? Math.floor(this.wide * 0.5) : this.end - 4]) for (let n = 0; n < 3; n++) pen.fillRect(x, SHELF + 4 + n, 3 - n, 1)
    pen.fillStyle = this.look.greys[5]; pen.fillRect(this.margin - 4, SHELF, this.end - this.margin + 4, 3)
    this.back = wall
  }

  /** Where every box belongs after this order. With `now` they're there at once. */
  plan(now = false) {
    const on = this.boxes.filter((box) => box.fits.split(' ').includes(this.goal)), off = this.boxes.filter((box) => !on.includes(box))
    // As wide as its time, but never too narrow for its name. The same scale for both rows, small enough that both fit.
    const shelf = this.end - this.margin - 42, floor = this.isNarrow ? this.wide * 0.42 : this.wide - this.end - 8
    const sized = (box, scale) => Math.max(box.least, Math.round(box.minutes * scale)), length = (row, scale) => row.reduce((all, box) => all + sized(box, scale) + 2, 0)
    let scale = 0.42
    while (scale > 0.05 && (length(on, scale) > shelf || length(off, scale) > floor)) scale -= 0.01
    let x = this.margin
    for (const box of on) { box.wide = sized(box, scale); box.toX = x; box.toY = SHELF - box.high; box.isOn = true; x += box.wide + 2 }
    this.home = Math.min(this.end - 42, x + 1)
    x = this.wide - 6
    for (const box of off) { box.wide = sized(box, scale); x -= box.wide; box.toX = x; box.toY = FLOOR - box.high; box.isOn = false; x -= 2 }
    if (now || this.isStill) for (const box of this.boxes) { box.x = box.toX; box.y = box.toY; box.speed = 0 }
    if (now || this.isStill) { if (this.cat.home) { this.cat.x = this.home; this.cat.y = SHELF - CAT.high } }
  }

  choose(goal) {
    const was = this.boxes.filter((box) => box.isOn).length
    this.goal = goal; this.plan()
    if (was) this.act('push', 1.1)
    if (!this.cat.home && !this.cat.held) this.jump()
  }
  act(pose, seconds) { this.cat.pose = pose; this.cat.until = seconds }
  /** From wherever it is, back onto the shelf. */
  jump() { this.cat.home = true }

  /** Moves everything by a moment. Says whether something is still moving. */
  move(seconds) {
    let moving = false
    for (const box of this.boxes) {
      const far = box.toX - box.x
      if (Math.abs(far) > 0.5) { box.x += far * Math.min(1, seconds * 7); moving = true } else box.x = box.toX
      // Over the edge first, and then down.
      if (box.toY > box.y) {
        if (box.x + box.wide / 2 > this.end || Math.abs(far) < 3) { box.speed += GRAVITY * seconds; box.y = Math.min(box.toY, box.y + box.speed * seconds) }
        moving = true
      } else if (box.toY < box.y) { box.y += (box.toY - box.y) * Math.min(1, seconds * 9); if (box.y - box.toY < 0.5) box.y = box.toY; moving = true } else box.speed = 0
    }
    const cat = this.cat
    if (cat.held) moving = true
    else if (cat.home) {
      const dx = this.home - cat.x, dy = SHELF - CAT.high - cat.y
      if (Math.abs(dx) + Math.abs(dy) > 0.6) { cat.x += dx * Math.min(1, seconds * 8); cat.y += dy * Math.min(1, seconds * 8); moving = true } else { cat.x = this.home; cat.y = SHELF - CAT.high }
    } else {
      const ground = this.under(cat)
      if (cat.y < ground || cat.dy) {
        cat.dy += GRAVITY * seconds; cat.y += cat.dy * seconds; cat.x = Math.max(0, Math.min(this.wide - 40, cat.x + cat.dx * seconds))
        if (cat.y >= ground) { cat.y = ground; cat.dy = cat.dy > 90 ? -cat.dy * 0.28 : 0; cat.dx *= 0.4; if (!cat.dy) this.act('glad', 1.2) }
        moving = true
      }
    }
    if (cat.until > 0) { cat.until -= seconds; moving = true; if (cat.until <= 0) cat.pose = 'sit-void' }
    return moving
  }
  /** What the cat lands on: the shelf, when it's above it, or the floor. */
  under(cat) { const feet = cat.x + 18; return cat.y <= SHELF - CAT.high + 1 && feet > this.margin - 6 && feet < this.end ? SHELF - CAT.high : FLOOR - CAT.high }

  draw() {
    const { pen, scale, look } = this
    pen.imageSmoothingEnabled = false
    pen.drawImage(this.back, 0, 0, this.canvas.width, this.canvas.height)
    const fill = (x, y, w, h, color) => { pen.fillStyle = color; pen.fillRect(Math.round(x) * scale, Math.round(y) * scale, w * scale, h * scale) }
    const text = (words, x, y, color, weight) => { pen.fillStyle = color; pen.font = `${weight} ${12.5 * this.sharp}px -apple-system, system-ui, sans-serif`; pen.fillText(words, x * scale, y * scale) }
    for (const box of this.boxes) {
      const [front, edge, lid] = box.isOn ? look.orange : [look.greys[4], look.greys[5], look.greys[3]], { x, y, wide, high } = box
      fill(x, y, wide, high, front); fill(x, y, wide, 2, lid); fill(x + wide - 1, y, 1, high, edge); fill(x, y + high - 1, wide, 1, edge); fill(x + wide / 2 - 1, y + 2, 3, 4, edge)
      if (box.x !== box.toX || box.y !== box.toY) continue
      if (box.isOn) { text(box.name, x, SHELF + 8, look.ink, 600); text(time(box.minutes), x, SHELF + 12, look.quiet, 400) } else text(box.name, x, y - 2, look.ink, 600)
    }
    const picture = this.pictures[this.cat.held ? 'stare' : this.cat.pose]
    if (picture) pen.drawImage(picture, Math.round(this.cat.x - 5) * scale, Math.round(this.cat.y) * scale, picture.width * scale, picture.height * scale)
  }
}
const time = (minutes) => (minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${minutes % 60} min` : ''}`)
