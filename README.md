**You miss your We Bare Bears or any other stickers in Teams? We do too.**

# Teams Stickers

Local MV3 extension for Chromium (Chrome / Edge / Brave / Arc) and Firefox (incl. Zen) that adds a 🐻 sticker picker to Microsoft Teams Web.
No network, everything stays in the extension's IndexedDB.

<p align="center"><img src="docs/picker.png" alt="Sticker picker in Teams" width="360"></p>

## Install

Run `./build.sh` first — it assembles `dist/chromium` and `dist/firefox` from `shared/` plus the browser-specific folder.

**Chromium**

1. `chrome://extensions` (or `edge://extensions`) → enable **Developer mode**
2. **Load unpacked** → select `dist/chromium`
3. Click the extension icon → sticker manager opens → import stickers

**Firefox / Zen**

1. `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on…** → select `dist/firefox/manifest.json`
2. Click the extension icon → sticker manager opens → import stickers

A temporary add-on is removed on restart. For a permanent install, sign `dist/firefox` as an unlisted add-on
(`web-ext sign --channel=unlisted`) and install the resulting xpi.
Firefox inserts stickers through the real clipboard, so it needs clipboard permissions, overwrites what you had copied,
and cannot insert animated GIFs.

## Layout

- `shared/` — code and icons used by both browsers
- `chromium/`, `firefox/` — manifest, background script, picker storage access and insert strategy per browser

## Use

- In Teams, a 🐻 button sits above the message box (or bottom-right if none is found). `Alt+Shift+S` toggles it.
- Search by name / pack / tags; `Enter` sends the first result, `Esc` closes.
- Hover a sticker → ☆ to favorite. Tabs: All / Favorites / Recent.
- Clicking a sticker pastes it into the composer as an image; you then press Enter to send.
  If Teams ignores the synthetic paste, the sticker is copied to the clipboard instead — press `Ctrl+V`.

## Importing Telegram stickers

Get the pack as files (e.g. via a Telegram sticker-download bot, or saving from Telegram Desktop), then drop the
folder onto the manager. The folder name becomes the pack name.

| Format | Support |
| --- | --- |
| PNG, JPG, WebP | yes (WebP converted to PNG on insert) |
| GIF | yes, animated, inserted as-is |
| WebM (video stickers) | first frame only |
| TGS (animated Lottie) | not yet — convert to GIF/PNG first |

**Insert size** in the manager scales stickers down before pasting (default 160 px) so they don't show up huge.

## Disclaimer

Unofficial project, not affiliated with or endorsed by Microsoft or Cartoon Network.
No stickers are included — you import your own.
We Bare Bears is a trademark of Cartoon Network. The bear art in this repo (`icons/`, `art/`) is original and MIT-licensed.
Microsoft Teams is a trademark of Microsoft Corporation.
