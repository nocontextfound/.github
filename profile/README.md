<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/banner-dark.png">
  <img src="img/banner-light.png" width="100%" alt="No Context. Small Mac apps, named after error messages. A grid of HTTP error codes, where 429 and 507 are road signs and a black cat sits in the place of 406.">
</picture>
</p>

Each app is named after the error that says what it helps with. All three are free, and work without an account.

<table>
<tr>
<td width="50%" valign="top">
<a href="https://429.heyalex.dev"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/429-dark.png">
  <img src="img/429-light.png" width="100%" alt="The 429 dashboard, with how much is left of each AI tool's limits.">
</picture></a>
<h3>429: Too Many Requests</h3>
<p><b>See the limit before you hit it.</b><br>Warns you before your AI coding tools run out, and says what’s using them up and which one still has room.</p>
<p><a href="https://429.heyalex.dev"><b>429.heyalex.dev</b></a><br><sub>macOS 14 and up</sub></p>
</td>
<td width="50%" valign="top">
<a href="https://507.heyalex.dev"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/507-dark.png">
  <img src="img/507-light.png" width="100%" alt="507 showing a disk as the lake behind a dam, and the day it will be full.">
</picture></a>
<h3>507: Insufficient Storage</h3>
<p><b>Know the day your Mac will be full.</b><br>Shows what’s filling your disk and who did it, then clears what your Mac can make again.</p>
<p><a href="https://507.heyalex.dev"><b>507.heyalex.dev</b></a><br><sub>macOS 15 and up</sub></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://406.heyalex.dev"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/406-dark.png">
  <img src="img/406-light.png" width="100%" alt="A black pixel cat on a shelf, next to boxes for the apps that belong to the day. Two others lie on the floor.">
</picture></a>
</td>
<td width="50%" valign="top">
<h3>406: Shoo Happens</h3>
<p><b>A pixel cat that does what you tell it, mostly.</b><br>Say “lock to this for an hour,” and it sends every other app away. It can also remind you, hide things, and click and type in a window, if you let it. Officially, 406 is Not Acceptable.</p>
<p><a href="https://406.heyalex.dev"><b>406.heyalex.dev</b></a><br><sub>macOS 15 and up</sub></p>
</td>
</tr>
</table>

<sub>The names and numbers in the pictures are examples.</sub>

### Install

Paste one line in Terminal. It downloads the app, checks it, and puts it in your Applications folder.

```sh
curl -fsSL https://429.heyalex.dev/install.sh | sh
```

```sh
curl -fsSL https://507.heyalex.dev/install.sh | sh
```

```sh
curl -fsSL https://406.heyalex.dev/install.sh | sh
```

You can read the scripts of [429](https://429.heyalex.dev/install.sh), [507](https://507.heyalex.dev/install.sh) and [406](https://406.heyalex.dev/install.sh) first. Apple hasn’t checked any of them, because that takes a paid developer account. If you download one from its website instead, macOS blocks it the first time, and the website shows how to open it.

### Good to know

- **What’s on your Mac stays there.** By themselves, the apps only go online to look for a newer version. 429 can also show your limits on the web and your phone, if you sign in for that. And 406 can ask Claude Code, Codex or OpenCode for help, if you turn that on.
- **You press the button.** 507 never clears anything by itself, and it asks before it does. 406 only touches your windows if you let it, and it’s made to ask before it sends, buys or deletes something.
- **The code isn’t public,** so there’s none to find here. The apps are on their websites.
