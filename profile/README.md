<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/banner-dark.png">
  <img src="img/banner-light.png" width="100%" alt="No Context. Small Mac apps, named after error messages. A grid of HTTP error codes, where 429 and 507 are road signs.">
</picture>

<br>

Each app is named after the error that says what it helps with. Both are free, and work without an account.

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

You can read [429’s script](https://429.heyalex.dev/install.sh) and [507’s script](https://507.heyalex.dev/install.sh) first. Apple hasn’t checked either app, because that takes a paid developer account. If you download one from its website instead, macOS blocks it the first time, and the website shows how to open it.

### Good to know

- **What’s on your Mac stays there.** By themselves, the apps only go online to look for a newer version. 429 can also show your limits on the web and your phone, if you sign in for that.
- **You press the button.** 507 never clears anything by itself, and what it clears goes to the Trash first.
- **The code isn’t public,** so there’s none to find here. The apps are on their websites.
