<div align="center">

<img src="icon-192.png" width="96" alt="Chapter Stash icon">

# Chapter Stash

**One tap to remember where you stopped reading.**
For manhwa, manga and manhua, on any site, in any reader.

[**Open the app →**](https://mathblender17.github.io/chapter-stash/)

</div>

---

You read a lot of series across a lot of sites. You remember the five you're reading this week, and the rest fade. When a series comes back from hiatus, or you've let 40 chapters pile up, you have to work out where you stopped.

Chapter Stash fixes that with one tap. On the chapter you're reading, tap **Share → Chapter Stash**. It saves the series, the chapter number, the cover and the link. You don't type anything, search for the title or pick it from a list.

<p align="center"><img src="docs/screenshot.jpg" width="320" alt="Chapter Stash showing a grid of manhwa covers with chapter numbers"></p>

## What it does

- **Saves from the share sheet.** It reads the series name and chapter number from the page title or the link.
- **Finds the cover by itself**, from [AniList](https://anilist.co).
- **Updates instead of duplicating.** Share Solo Leveling chapter 121 and the Solo Leveling card moves to 121.
- **Shows how long ago you read each series** ("today", "4mo ago", "1y ago") and which site you read it on, most recent first.
- **Takes you back.** Tap a cover to open the exact chapter page you left.
- **Search** across everything you've saved.
- **Works offline**, and has no accounts, ads or tracking.

## Install

### Android (Chrome)

1. Open **https://mathblender17.github.io/chapter-stash/** in **Chrome**.
2. Tap **⋮ → Install app**. If you only see *Add to Home screen*, tap it, then choose **Install**, not *Create shortcut*.
3. Chapter Stash now shows up in your **Share** menu. It may take a minute to appear, and the first time it may be under **More**.

> It has to be Chrome. Samsung Internet, Brave, Firefox and others can't add web apps to the Android Share menu.

### iPhone (Safari)

iOS doesn't let web apps join the Share menu, so a one-action Shortcut does it instead. It takes about a minute. The same steps are inside the app under *On an iPhone?*.

1. Open the **Shortcuts** app, tap **+**, and name the shortcut **Chapter Stash**.
2. Tap **ⓘ** and turn on **Show in Share Sheet**.
3. Add the action **Open URLs** and paste this into its URL field:
   `https://mathblender17.github.io/chapter-stash/#`
   Then, right after the `#`, insert the **Shortcut Input** variable.
4. On any chapter page in Safari, tap **Share → Chapter Stash**.

> **Keep the app as a Safari bookmark, not a Home Screen app.** On iPhone, a Home Screen web app keeps its own separate storage, and the Shortcut always opens Safari, so your list lives in Safari.

### Desktop

Open the link and paste a chapter URL into the box at the bottom.

## How to use it

| You want to… | Do this |
| --- | --- |
| Save where you are | On the chapter page, **Share → Chapter Stash** |
| Carry on reading | Open the app and tap the cover |
| Find a series | Type in the search box |
| Fix a wrong name or chapter | Tap **✎** on the cover |
| Delete a series | Tap **✎** and clear the name |
| Save without the share sheet | Paste the link into *Or paste a chapter link* → **Save** |
| Back up your list | **Export backup**, which downloads a `.json` file |
| Restore or move to a new phone | **Import backup** and pick that file |

## Where your data lives

**Only on your phone.** Your list is stored in the browser's own storage (`localStorage`) on the device you saved it from. There's no server, no account and no sync, and nothing goes to GitHub. This repo holds only the app's code.

The one thing that leaves your phone is the **series name**, sent to AniList to look up its cover.

Because the list lives only in the browser:

- **Clearing Chrome's site data, or uninstalling Chrome, erases it.**
- A new phone starts empty.

So tap **Export backup** now and then, and keep the file somewhere safe, like Drive or WhatsApp-to-yourself. **Import backup** merges it back in, and the newer save of each series wins.

## When it reads something wrong

Some sites use odd page titles. If a save comes out wrong, fix it with **✎**. To fix it for good, [open an issue](https://github.com/mathblender17/chapter-stash/issues) with the page title and link, and the parser can learn that site.

If a cover doesn't load, the app tries again the next time you open it. A very obscure title AniList doesn't have shows its first letter instead.

## For developers

It's a plain static site with no build step, no framework and no dependencies.

| File | What it is |
| --- | --- |
| `index.html` | The whole app: UI, storage, cover lookup, backup |
| `parse.js` | Turns a shared title or link into `{ name, chapter, url }` |
| `parse.test.js` | Checks the parser: `node parse.test.js` |
| `manifest.webmanifest` | Install info and the Android **share target** |
| `sw.js` | Offline cache |

Run it locally with any static server, for example `npx http-server .`, then try a fake share:
`http://localhost:8080/?title=Solo%20Leveling%20Chapter%20120&url=https://example.com/x`

**When you change anything, bump `VERSION` in `sw.js`.** Files are served cache-first, so installed phones only pick up a new version when that changes.

GitHub Pages serves the repo from `main`, root folder.

## License

[MIT](LICENSE). Use it, change it, build on it; just keep the copyright notice.
