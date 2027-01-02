<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/banner-dark.png">
  <img src="img/banner-light.png" width="100%" alt="No Context. Small Mac apps, named after error messages. A grid of HTTP error codes, where 300, 410, 429 and 507 are road signs and a black cat sits in the place of 406.">
</picture>
</p>

Each app is named after the error that says what it helps with. They’re all free, and none of them needs an account with us. 410 does need your own GitHub account, because that’s where it saves your projects.

<table>
<tr>
<td width="50%" valign="top">
<a href="https://429.heyalex.dev"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/429-dark.png">
  <img src="img/429-light.png" width="100%" alt="The 429 dashboard, with how much is left of each AI tool's limits.">
</picture></a>
<h3>429: Too Many Requests</h3>
<p><b>See the limit before you hit it.</b><br>Warns you before your AI coding tools run out, and says what’s using them up and which one still has room.</p>
<p><a href="https://429.heyalex.dev"><b>429.heyalex.dev</b></a> · <a href="#install-429">Install</a><br><sub>macOS 14 and up</sub></p>
</td>
<td width="50%" valign="top">
<a href="https://507.heyalex.dev"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/507-dark.png">
  <img src="img/507-light.png" width="100%" alt="507 showing a disk as the lake behind a dam, and the day it will be full.">
</picture></a>
<h3>507: Insufficient Storage</h3>
<p><b>Know the day your Mac will be full.</b><br>Shows what’s filling your disk and who did it, then clears what your Mac can make again.</p>
<p><a href="https://507.heyalex.dev"><b>507.heyalex.dev</b></a> · <a href="#install-507">Install</a><br><sub>macOS 15 and up</sub></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://410.heyalex.dev"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/410-dark.png">
  <img src="img/410-light.png" width="100%" alt="410 showing six projects as buildings in a town, with a green light for each day that’s backed up. One has work that’s only on this Mac.">
</picture></a>
<h3>410: Gone</h3>
<p><b>Your projects, saved somewhere else too.</b><br>Backs up your projects folder to your own GitHub while you work, also what you haven’t committed, and says what’s still only on your Mac.</p>
<p><a href="https://410.heyalex.dev"><b>410.heyalex.dev</b></a> · <a href="#install-410">Install</a><br><sub>macOS 15 and up, with a GitHub account</sub></p>
</td>
<td width="50%" valign="top">
<a href="https://406.heyalex.dev"><picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="img/406-dark.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="img/406-light.png">
  <source media="(prefers-color-scheme: dark)" srcset="img/406-dark.gif">
  <img src="img/406-light.gif" width="100%" alt="A black pixel cat on a shelf with four boxes. Someone types “Lock to this for an hour”, and the cat pushes every box but Notes to the floor.">
</picture></a>
<h3>406: Shoo Happens</h3>
<p><b>A pixel cat that does what you tell it, mostly.</b><br>Say “lock to this for an hour,” and it sends every other app away. It can also remind you, and click and type in a window, if you let it. Officially, 406 is Not Acceptable.</p>
<p><b>New:</b> it learns. Say “learn to tell me the weather,” and Claude Code or Codex on your Mac writes the trick. You decide if it stays. Draw or describe a character, and the cat becomes it. Say “fly,” and it grows wings and stays next to your mouse. You can also get a second cat, which does nothing for you.</p>
<p><picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/406-own-dark.png">
  <img src="img/406-own-light.png" width="252" alt="Three characters Claude drew from one line each: a dragon, a bee and a toaster.">
</picture></p>
<p><a href="https://406.heyalex.dev"><b>406.heyalex.dev</b></a> · <a href="#install-406">Install</a><br><sub>macOS 15 and up</sub></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://300.heyalex.dev"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/300-dark.png">
  <img src="img/300-light.png" width="100%" alt="300 with a short note on the left, and the chess game it turned into on a pixel board, with its list of moves.">
</picture></a>
<h3>300: Multiple Choices</h3>
<p><b>Turn any text into a chess game.</b><br>Each move says a bit of your note, and the game turns back into the same text. It hides a note, it doesn’t lock it.</p>
<p><a href="https://300.heyalex.dev"><b>300.heyalex.dev</b></a> · <a href="https://300.heyalex.dev/api">API</a> · <a href="https://github.com/nocontextfound/300">Code</a><br><sub>A website, so there’s nothing to install</sub></p>
</td>
</tr>
</table>

<sub>The names and numbers in the pictures are examples.</sub>

### Install

300 runs in your browser. For the others, paste the line of the app in Terminal. It downloads the app, checks it, and puts it in your Applications folder.

#### Install 429

```sh
curl -fsSL https://429.heyalex.dev/install.sh | sh
```

#### Install 507

```sh
curl -fsSL https://507.heyalex.dev/install.sh | sh
```

#### Install 410

```sh
curl -fsSL https://410.heyalex.dev/install.sh | sh
```

#### Install 406

```sh
curl -fsSL https://406.heyalex.dev/install.sh | sh
```

You can read the scripts of [429](https://429.heyalex.dev/install.sh), [507](https://507.heyalex.dev/install.sh), [410](https://410.heyalex.dev/install.sh) and [406](https://406.heyalex.dev/install.sh) first. Apple hasn’t checked any of them, because that takes a paid developer account. If you download one from its website instead, macOS blocks it the first time, and the website shows how to open it.

### Good to know

- **What’s on your Mac stays there, unless you set up something that sends it.** Until then, the Mac apps only go online to look for a newer version. 410 is made to send your projects: to your own GitHub, and nowhere else. It starts once you’ve signed in, picked a folder and seen the plan. The repos it makes are private. 429 can also show your limits on the web and your phone, if you sign in for that. And 406 can ask Claude Code, Codex or OpenCode for help, if you turn that on. A trick it learned can go online too, but only to the sites it named before you kept it. What you write on 300’s page stays in your browser. Its API, for programs, does get the text, and doesn’t keep it.
- **You press the button.** 507 never clears anything by itself, and it asks before it does. 406 only touches your windows if you let it, and it’s made to ask before it sends, buys or deletes something. 410 does back up by itself once you’ve set it up, but it doesn’t change your files, commits or branches.
- **Only 300’s code is public,** [here](https://github.com/nocontextfound/300). The Mac apps are on their websites.
