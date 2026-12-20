<p align="center"><img src="assets/icon.png" width="120" alt=""></p>

<h1 align="center">Kettle</h1>

<p align="center"><b>A companion for Steam.</b> Idle your games for hours and card drops without running them,<br>upload and manage your screenshots, switch launch options, and a toolbox of more Steam extras.</p>

<p align="center"><sub>Formerly <i>Steam Master Idler</i>. Updating keeps your settings, sign-in and stats.<br>Not affiliated with Valve or Steam.</sub></p>

---

## Features

- **Hours idler:** idle a game **forever**, **until its total reaches X hours**, **for another X hours**, or **until its card drops run out**.
- **Card idler:** one click farms every game that still has trading-card drops, using the idling behavior and order you choose. Each game stops when its drops are gone. It also runs **alongside** hours idling: while idling, tap **+ Card games** (or start the card idler) and the card games join the running session.
- **QR-code login:** scan with the Steam mobile app; no password typed. Username, password and Steam Guard also work. You only log in once.
- **All-time stats:** total time idled, game-hours added, card drops collected and sessions, plus your most-idled games and your whole library's playtime. Kept across restarts and updates.
- **Up to 32 games at once.** Extra games wait in a queue and start as others finish.
- **Session limit:** stop everything after X hours.
- **Runs in the tray:** closing the window keeps it idling. Desktop notifications tell you when targets are reached.
- **Play while idling:** on Windows it idles through your Steam app, so you can keep playing other games.
- Optional "start when I log in", custom status text and online/invisible status.
- **Tools tab** with extra Steam features that use the same sign-in. Each one has its own on/off switch, and a tool that's off isn't loaded at all:
  - **📷 Screenshot uploader:** screenshots you take in games (F12) are uploaded to your Steam screenshot library by themselves once you close the game, **private** by default.
  - **🗂 Screenshot manager:** every screenshot in one gallery: like or dislike them, back up the ones you like, move the rest to a trash you can restore from, and import any image (resized to fit Steam) as a screenshot.
  - **🚀 Launch options:** several launch option configs per game (plus its Default), switched with one click, and templates for any game.
  - **🏆 Achievement manager:** see, unlock and lock any game's achievements, like Steam Achievement Manager, at once or one every N minutes. No game install needed.
  - **🏷 Wishlist sale alerts:** a notification when a wishlist game is discounted enough, drops to your price, or may be delisted soon.
  - **🎁 Sale event helper:** claims the free daily sale sticker and goes through your Discovery Queue during Steam sales, once a day.
  - **🆓 Free game claimer:** paste store links or AppIDs of free games and they're added to your account.
  - **🃏 Badges & boosters:** badge progress per game, a notification when a badge can be crafted, and booster packs you can make.
  - **📊 Playtime reports:** a day-by-day history, a weekly summary on Monday, and games from your library worth a try.
  - **🧹 Library cleanup:** never/barely played games, games you can still refund, and DLC for games you don't own.
  - **💰 Market value:** what your cards, backgrounds, emoticons and boosters are worth (read-only).
  - **💾 Backups:** playtime, achievements and screenshots saved to a folder, daily or weekly.
  - **🖼 Profile rotator:** a different profile background / mini-profile / avatar frame on a schedule.
- **Backup & sync:** all of the app's settings backed up to your Google Drive, OneDrive, Dropbox or iCloud folder (or any folder, or a file), to restore on your next device.
- **Developer mode:** a 🛠 Developer tab with a live, searchable log of everything the app and Steam do, plus system info.
- **In-app updates:** a banner tells you when a new version is out. On Windows (installer) and Linux (AppImage), one click downloads it, checks it and restarts into it.
- **Light on resources:** the window is closed completely while the app sits in the tray (Settings → *Free memory while in the tray*), and the page stops refreshing while it's hidden. *Lite mode* (on by default) turns off graphics acceleration and keeps the page's memory small. With *Start Kettle when I log in* it starts straight into the tray, without building the window at all.
- **Opens where you left it:** the window's size, position and maximized state are remembered (in `window.json` in the data folder). If that spot is on a screen that's no longer connected, it opens centered at the same size.
- **Scales to your screen:** *Interface size* is automatic by default: 100% in a normal window, growing up to 200% in a big or maximized one. Pick a fixed size, or use Ctrl + / Ctrl − (Ctrl 0 goes back to automatic).

## Settings

Click **⚙ Settings** in the top bar.

**Idling method**
- **Through the Steam app on this PC** (Windows, the default there): the games show as running in your own Steam app, the way Idle Master does it, so **you can launch and play other games normally while idling**. The Steam app must be running and logged in to the same account. It uses `steamclient64.dll` from your own Steam install; no Valve files are bundled.
- **With the idler's own Steam login**: works without the Steam app (any OS, or a PC without Steam). Steam only lets one session play at a time, so starting a game in Steam disconnects the idler until you close that game, then it resumes.

The idler never changes your online status unless you pick one under **Show me as** (default: keep my Steam app's status).

| General | |
|---|---|
| Minimize to system tray | Minimizing or closing keeps idling in the tray. Off: closing quits. |
| Free memory while in the tray | Closes the window completely while it's in the tray (about 100 MB less); opening it again takes a second. On by default. |
| Start Kettle when I log in | Starts hidden in the tray when you log in to the computer (Windows, macOS and Linux). Same as the tray menu's *Start when I log in*. |
| Lite mode | No graphics acceleration, a smaller memory limit for the window, and memory handed back while it's in the tray. On by default; a change applies the next time Kettle starts. |
| Interface size | Automatic (grows with big windows) or 80% to 200%. Ctrl + / Ctrl − / Ctrl 0 change it too. |
| Dark theme | Switch between dark and light. |
| Show Steam username | Show your name in the top bar. |
| Prevent computer from sleeping | Keeps the computer awake while idling. |
| Shut down computer when done | Powers off when everything is finished, after a 60-second countdown you can cancel. |
| Idle only games I've played before | Skips games you haven't played yet, so new games stay refundable (Steam refunds games played under 2 hours). "Played" means at least N minutes, 1 by default. |
| Keep me signed in on this device | Saves your Steam sign-in (never your password). If Steam disconnects, the idler reconnects by itself and resumes. Off: sign in each time the app starts. |
| Take over idling when my other device stops | When your PC (or another device) stops playing/idling, this device starts idling its queue (or the card idler) a minute later, and pauses again if the other one starts. Not used when idling through the Steam app. |

**Card idling behavior**
- **Fast mode** (recommended): all card games together for 5 minutes, then each one alone for a moment to trigger drops, then repeat.
- **All games at once:** every card game together the whole time.
- **Idle each game individually:** one at a time until its drops run out.
- **Simultaneously up to 2 hours, then individually.**
- **More than 2 hours individually, then simultaneously.**

**Card idling order:** alphabetical, most drops first, or fewest drops first.

No game is actually launched, so there is no VAC risk.

## Tools

The first time you sign in, Kettle asks which tools you want (you can change it any time). Switch between **🎮 Idler** and **🧰 Tools** at the top of the window. Tools share the idler's Steam sign-in and keep running in the tray. Every tool is **off** until you switch it on in its header. A tool that's off isn't loaded and runs no timers or requests. Every tool you switch on also gets its own tab in the top menu, showing just that tool.

### 📷 Screenshot uploader (desktop app)

1. Open **🧰 Tools** and switch **Screenshot uploader** on.
2. Play and take screenshots with Steam (F12) as usual.
3. Close the game. The new screenshots are uploaded to your Steam screenshot library and you get a notification.

| Option | |
|---|---|
| When to upload | **After I close the game** (default), or **Right after each screenshot**. |
| Visibility on Steam | **Private** (default), Friends only, Unlisted or Public. |
| Steam folder | Found automatically. Set it only if Steam is installed somewhere unusual. |

- Only screenshots taken **after** you switch it on are uploaded automatically. **Choose from N older screenshots…** opens a picker with thumbnails grouped by game (newest first): tick single screenshots or a whole game, click one to see it full size (← → to browse, Space to select), then **Upload**. Any that Steam's own `screenshots.vdf` marks as uploaded aren't listed, and any Steam already has are skipped.
- The panel shows what's going on: **Uploading** (the screenshot going up now, which part of it, and how far the run is), **Up next** (everything waiting, in order, and why: next, waiting for the game to close, will retry, Steam refuses this game), and **Uploaded** (everything uploaded, newest first).
- Before sending anything it checks your Steam Cloud: a screenshot that's already there isn't sent again. **🔎 Find screenshots missing from Steam** compares every screenshot on your PC with your Steam Cloud (screenshots you uploaded in the Steam app count too): the ones already on Steam are counted as uploaded. The rest are put **on hold**: nothing is uploaded until you pick. A picker opens with them (all ticked), so you untick what you don't want and press **Upload**. With *Don't upload the ones I didn't pick* (on by default), the unticked ones are skipped for good; **Show skipped** brings them back to pick again. Close the picker without choosing and they stay on hold (**Pick which to upload** reopens it). A quiet version of this check runs once after signing in; it only marks what's already on Steam and holds nothing.
- A notification tells you when an upload starts (how many, which games) and when each game's screenshots are done. Click it to open Kettle.
- If Steam won't add a game's screenshots to your library (AccessDenied: the game isn't in your library, or is a demo, playtest or tool), that game is skipped instead of retried; **Retry** tries again.
- Uploads go game by game and from oldest to newest: the game with the oldest waiting screenshot goes first, and each game's screenshots in the order they were taken. Each game is announced when it's done.
- **Upload now** uploads everything waiting, even while the game is still running.
- The idler must be signed in to the **same Steam account** as your Steam app. Screenshots are read from `Steam/userdata/<your account id>/760/remote/<appid>/screenshots`.
- It knows a game has closed from the Steam app's `RunningAppID` (the registry on Windows, `registry.vdf` on Linux/macOS) and from Steam itself. While you idle through the Steam app, Steam reports the idled games instead of the one you play. Uploads then start once no new screenshot has been taken for 10 minutes.
- Steam's own screenshot manager may still show these screenshots as not uploaded, because the upload didn't go through the Steam app. Don't upload them again there.
- Failed uploads are retried 3 times, then listed with a **Retry** button.
- Screenshots of non-Steam games (shortcuts) aren't uploaded.

### 🗂 Screenshot manager (desktop app)

**🗂 Open the gallery** shows every screenshot the Steam app keeps on this PC (newest or oldest first, per game, or filtered: liked, disliked, not rated, on Steam or not, not backed up, trash). Click screenshots to select them, double-click (or ⤢) to view one full size: **L** like, **D** dislike, **U** clear, **← →** previous/next.

With the selected screenshots: 👍 **Like**, 👎 **Dislike**, **Clear rating**, 💾 **Back up**, ⇪ **Upload to Steam** (through the Screenshot uploader), ☁✕ **Remove from Steam** (from your Steam screenshot library; the file stays), 🗑 **Move to trash**. In the trash: ♻ **Restore** or **Delete forever** (the only thing that deletes files, after asking).

- **Back up automatically:** the screenshots you like (default), all of them except disliked ones, or off. Backups go to `<folder>/<Game>/` (default: `screenshot-backups` in the data folder), each file copied once.
- The trash is `<folder>/.trash`. Steam's own screenshot list may still show trashed screenshots until it notices they're gone.
- Ratings are kept by the app; Steam's files aren't changed.

**＋ Import images** turns any picture (PNG, JPG, WebP, BMP, GIF, AVIF…) into a Steam screenshot of the game you pick:

| Size | |
|---|---|
| Same as my screenshots of this game | the resolution most of your screenshots of that game have (e.g. 2560 × 1440) |
| 1280 × 720 · 1920 × 1080 · 2560 × 1440 · 3840 × 2160 | exactly that size |
| Original size | kept, only shrunk if it's over Steam's limit (16000 px a side, about 26 million pixels) |

**Fit:** the whole image with black bars, fill and crop the edges, or stretch. It's saved as a JPEG with a 200 px thumbnail in the game's Steam screenshots folder, named by when the image was made, and uploaded right away with **Upload to Steam right away** (needs the Screenshot uploader on).

### 🚀 Launch options (desktop app)

Open a game to see its configs: **Default** (the launch options Steam had when you first opened the game here; you can edit it) and your own, like "Performance" (`-novid -high`) or "Streaming". Pick one with the round button to make it the game's launch options. **＋ Add config** adds an empty one, **＋ From template…** one from your templates (edit them under **Templates**). **▶ Play** starts the game once with those options without changing anything. **Your games** lists every game with launch options, with a quick switch for each.

Steam keeps launch options in `userdata/<your account>/config/localconfig.vdf` and rewrites that file when it closes, so changes are saved while Steam is closed:
- Steam closed: saved right away.
- Steam running: **Restart Steam and apply now** (Steam closes, the change is saved, Steam starts again), or **When I close Steam** (saved the moment you close it).

Only that game's `LaunchOptions` line is changed; the rest of the file stays as it was. A copy of the file is kept before each change (`launch-option-backups` in the data folder, the newest 10).

### 🏆 Achievement manager

1. Switch it on, type a game from your library (or an AppID) and press **Load**.
2. Tick or untick achievements, or use **Unlock all** / **Lock all**, then press **Apply**.
3. Or press **Unlock gradually** to unlock the ticked ones one at a time, every N minutes. The queue survives restarts and shows at the top; **Cancel** stops it.

It reads and writes your achievements directly with Steam, so the game doesn't need to be installed and the Steam app doesn't need to run. If Steam only accepts the change from a session that's in the game, the idler briefly shows the game as running, then goes back to what it was idling. 🔒 *Protected* achievements can only be set by the game's own servers and can't be changed.

### 🏷 Wishlist sale alerts

Checks your wishlist every 1–24 hours (6 by default) and sends a notification when a game is discounted at least the set % (50% by default), or costs **My price** or less (set per game in the list). Each deal is announced once. Prices are in your account's store currency.

**Warn me when a game may be delisted soon** (off by default): flags wishlist games that are no longer sold on Steam, and once a day reads each game's recent Steam news for delisting notices ("will be removed from Steam", "last chance to buy", license expiring…). Flagged games are listed first with a link to the notice. Steam has no official signal for upcoming delistings, so this is a best guess.

### 🎁 Sale event helper

Once per Steam day (the store's day starts at 10:00 Pacific): claims the free daily sale item (sticker) and goes through 1–3 Discovery Queues, which give event rewards during sales. **Run now** does it immediately. Outside a sale there's simply nothing to claim.

### 🆓 Free game claimer

Paste one or more store links, AppIDs, or package IDs (`sub/123`), then press **Add to my account**. Free-to-play games are added right away; for limited-time free-to-keep games it claims the game's free package from the store. Results stay in the list below.

### 🃏 Badges & boosters

Reads your Badges pages every 6 hours: each game badge's level, cards collected of the set, and drops left. Badges you can craft are listed first, and you get a notification when one becomes craftable. With **Check the Booster Pack Creator too**, it also lists the booster packs you can make now and their gem price. It never crafts, buys or spends gems.

### 📊 Playtime reports

Every few hours it compares your library's playtime with the previous reading and books the difference on that day, building a history (kept 120 days) from the day you switch it on. Steam's playtime counts idling too. Shows a 7/30/90-day chart and per-game totals; every Monday a summary notification arrives. **Worth a try** picks a few games you never started or haven't played for a year, with a ▶ Play button that opens them in Steam.

### 🧹 Library cleanup

- **Refundable:** games bought in the last 14 days and played under 2 hours (Steam's refund rule), with the days left and a link to Steam's refund page. Gifts, keys and free licenses aren't counted.
- **Never played**, **Barely played** (under N minutes, 30 by default), **Not played in a year**.
- **Orphan DLC:** press **Scan my licenses** to find DLC on your account whose base game isn't.

### 💰 Market value

Reads your Steam community inventory (cards, foils, backgrounds, emoticons, boosters, gems) and the lowest Steam Market listing for each kind of item, in your wallet currency: total value, value after Steam's fees, by kind and per item. Prices are looked up about every 3.5 seconds (Steam limits this) and kept for a day. Read-only.

### 💾 Backups

Daily or weekly, into the folder you choose (default: `backups` in the data folder): `playtime.json` / `playtime.csv`, `achievements.json` (games played in the last 2 weeks, or every played game), and optionally new screenshots copied into `screenshots/<game>/` (each copied once). Keeps the newest N backups (10 by default). Runs a few minutes after signing in if one is overdue.

### 🖼 Profile rotator

Every 1 hour to 1 week, puts a different item you own on your profile: background, mini-profile background, avatar frame and/or animated avatar (pick which), at random or in order. Click items under **Show my items** to rotate only through those; the one you're wearing has a green dot.

## Backup & sync

Settings → **Backup & sync** saves all of this app's settings (tool settings, screenshot ratings and upload history, launch option configs, stats, ...) as one file into a folder your cloud drive keeps in sync, so your next device can restore them:

1. Pick a folder: the app finds your **Google Drive**, **OneDrive**, **Dropbox** and **iCloud Drive** folders on this computer (click one), or type any folder. Backups go into a `Kettle` folder inside it (backups made under the old name, in `Steam Master Idler`, are listed too).
2. **Back up automatically** (on by default): a couple of minutes after settings change, and once a day. Or **☁ Back up now**. The newest 20 per device are kept.
3. On the new device: choose the same cloud folder, then **Restore** next to the backup you want (from any device). The app restarts with those settings.

**Export to a file** / **Import a file…** does the same with a single file you move yourself (this also works on Android).

Your Steam sign-in and password are never in a backup: on a new device you sign in once.

## Developer mode

Settings → Troubleshooting → **Developer mode** adds a 🛠 **Developer** tab:

- **System:** version, runtime, memory, uptime, Steam connection, idling state, tools that are on, update state, data folder.
- **Live log:** everything the app, Steam and each tool log (the last 3000 entries), with timings for every action the page sends. Filter by level and category (click a chip to hide it, double-click to show only it), search (regex), follow/pause, copy what's shown, or save the debug report.
- **Detailed Steam traffic:** also log every message to and from Steam (memory only). Turn it on while debugging.

Nothing extra runs while the tab is closed. Passwords, tokens and cookie values are removed from everything logged.

### Adding a tool

Each tool is listed in `src/tools/index.js` (name, description, default settings) and lives in `src/tools/<id>/index.js` (see the comment at the top of `src/tools/index.js`), with its panel in the Tools section of `public/index.html`. A tool gets the shared Steam login, its own settings (`config.json` → `tools.<id>`), its own saved state (`state.json` → `tools.<id>`), the activity log and notifications, and its actions as `POST|GET /api/tools/<id>/<action>`. The on/off switch, loading and unloading are handled for it. `src/lib/steam-cm.js` sends raw Steam requests that steam-user has no method for; `src/lib/store.js` gets store prices; `src/lib/web.js` calls Steam websites with the login's web session.

## Download

> **Coming from Steam Master Idler?** Kettle is the same app with a new name. Install it over the old version (Windows installer, Android APK) or use the in-app updater: on first start your settings, Steam sign-in, stats and backups move to Kettle's data folder. On Windows, tick *Start when I log in* in the tray menu again if you used it. On Linux the `.deb` is now called `kettle`; remove the old `steam-master-idler` package afterwards.

Grab the installer for your system from the [Releases](https://github.com/MEZTKING/Steam-Master-Idler/releases) page:

| System | File |
|---|---|
| Windows | `Kettle-Setup-x.y.z.exe` (installer) or `Kettle-Portable-x.y.z.exe` (no install) |
| macOS | `Kettle-x.y.z-arm64.dmg` (Apple Silicon) or `…-x64.dmg` (Intel) |
| Linux | `.AppImage` or `.deb` |

The builds aren't code-signed, so the first launch shows a warning:
- **Windows:** "Windows protected your PC" → *More info* → *Run anyway*.
- **macOS:** right-click the app → *Open* → *Open*. Or run `xattr -cr "/Applications/Kettle.app"`.

## Android

The same app runs on Android 7.0 and newer. Grab the APK from the [Releases](https://github.com/MEZTKING/Steam-Master-Idler/releases) page (or a build's **Artifacts**):

| Phone | File |
|---|---|
| Almost every phone from the last ~8 years | `Kettle-x.y.z-arm64-v8a.apk` |
| Older 32-bit phones | `…-armeabi-v7a.apk` |
| Not sure | `…-universal.apk` (bigger, works everywhere) |

Install it (allow installing from your browser/files app when Android asks), open it and log in with your Steam **username and password**, then approve the sign-in in the Steam mobile app or type the Steam Guard code. Everything else works like the desktop app: hours idler, card idler, settings, debug report (opens the share sheet).

- It keeps running in the background with a notification showing what's idling. Use **Quit** in that notification to stop it.
- Allow it to run unrestricted when it asks about battery optimisation, or Android may pause it.
- If Android closes it anyway, it picks up the idling where it left off when it restarts.
- Phones can only idle with the app's own Steam login (there's no Steam app to idle through), so starting a game on your PC pauses the phone's idling until you close that game.

## Using it

1. Open the app and scan the QR code with the Steam mobile app (Steam Guard → scan QR), then tap Approve.
2. **To farm cards:** open the **🃏 Card idler** tab and click **▶ Start card idling**.
3. **To idle hours:** on the **⏱ Hours idler** tab, click **+ Add** on games in your library, pick a mode and hours for each, then click **▶ Start idling**.

Close the window and it keeps going in the tray. Choose **Quit** from the tray menu to stop. Quitting always takes you out of "in-game" status.

Your settings and login token are stored in your user data folder (tray → *Open data folder*). Delete `.session` there, or click **Log out**, to forget the login.

## Updates

The app checks GitHub for a new release shortly after starting and every 12 hours: one small request, nothing running in between. Turn it off under Settings → **Updates**. When there's a new version, a banner shows at the top:

| Installed as | What **Update** does |
|---|---|
| *Get beta versions* on | Also offers pre-releases (betas). Off: only finished releases. |
| Windows installer | Downloads it (in the background if *Download updates in the background* is on), checks its size and checksum, installs silently and restarts. Idling resumes after the restart. |
| Windows portable | Saves the new portable `.exe` next to the old one and starts it. Delete the old one afterwards. |
| Linux AppImage | Replaces the AppImage in place and restarts. |
| macOS / Linux `.deb` | Downloads the `.dmg`/`.deb` and opens it; you finish the install (unsigned apps can't replace themselves there). |
| Android | Opens the right APK in your browser; tap it to install over the old version. |
| From source | Shows the release page; update with `git pull && npm install`. |

## Run from source

Needs [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm start              # desktop app
android/prepare.sh && (cd android && ./gradlew assembleRelease)   # Android APKs (needs the Android SDK + NDK)
npm run web            # same UI in your browser at http://127.0.0.1:3000
npm run cli -- --help  # command-line version
npm test               # the tests (about 5 seconds, no Steam account needed)
npm run dist           # build an installer for your OS into dist/
npm run icons          # redraw every icon PNG from assets/src/icon.svg (needs Playwright)
```

From source, `config.json`, `.session` and `state.json` live in the project folder.

### Command line

```bash
npm run cli -- --qr                    # log in with a QR code in the terminal
npm run cli -- --list                  # your games and hours
npm run cli -- -g 730:100 -g 440:+5    # CS2 until 100h total, TF2 for 5 more hours
npm run cli -- -g 570                  # idle forever
npm run cli -- --cards                 # farm every game with card drops left
npm run cli -- --stop-after 8          # stop after 8 hours
npm run cli -- --played-only           # skip games you've never played
```

## Tests

`npm test` runs the tests in `tests/` with Node's built-in test runner. Steam is faked: the tests answer Steam's requests themselves, stand in for Steam Cloud storage with a local web server, and build a pretend Steam folder (screenshots, `screenshots.vdf`, `localconfig.vdf`) in a temporary home folder. They cover the screenshot uploader (waiting for the game to close, private uploads, the Steam Cloud check, refused games, upload order, finding missing screenshots), the screenshot manager, launch options and the Steam settings file editor, settings backup & sync, the updater (beta channel, damaged downloads), the other tools, and the local server (tools load only when on, cross-site requests refused, no secrets in the debug report).

Every push and pull request runs them first; the installers are only built, and a release only published, when they pass. Parts that need the real Steam app or a real account are listed in [docs/TESTING.md](docs/TESTING.md) as a checklist.

Notes for continuing development in a new session (code map, rules, release steps, open items): [docs/HANDOFF.md](docs/HANDOFF.md).

## Releasing

From GitHub: **Actions** → **Build** → **Run workflow** → tick **Publish a release**. It runs the tests, builds every installer and publishes them as a release of the version in `package.json` (it refuses to publish a version that's already released, so bump the version first). Tick **Beta** too, or use a version with a dash like `1.13.0-beta.1`, to publish a pre-release: only apps with Settings → Updates → **Get beta versions** are offered it.

Or push a version tag:

```bash
npm version 1.0.1      # bumps package.json and creates the tag
git push --follow-tags
```

Every push to `main` also builds the installers; download them from the run's **Artifacts** on the Actions tab.

Android APKs are signed with the project's key in `android/release.keystore` (password `steammasteridler`), so every build installs as an update over the last one. To sign with your own private key instead, set `ANDROID_KEYSTORE`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD` when building (changing keys means uninstalling the old app once).

## Troubleshooting

Settings → **Save debug report** writes one `.txt` file (to Downloads in the desktop app) with what the app and Steam exchanged. Passwords, tokens and cookie values are removed. Attach it to a bug report. The full log is in `logs/debug.log` in the data folder (tray → *Open logs folder*).

## How it works

The app logs in to Steam's client network with [steam-user](https://github.com/DoctorMcKay/node-steam-user), the same way a Steam client does, and reports the chosen games as being played. Steam then counts the playtime. Card drops are read from your badges page using the web session Steam issues at login.

The screenshot uploader does what the Steam app does when you press Upload: it uploads the image and its thumbnail to Steam Cloud (`Cloud.ClientBeginFileUpload` / `ClientCommitFileUpload`, app 760), then registers the screenshot for the game with the visibility you chose (`ClientUCMAddScreenshot`). Finding the screenshot folders and `screenshots.vdf` follows the approach of [SteaScreeLoaded](https://github.com/Alsweider/SteaScreeLoaded).

The achievement manager reads the game's stats schema and your progress with `ClientGetUserStats` and stores changes with `ClientStoreUserStats2` (achievements are bits of "achievement" stats), the same messages ArchiSteamFarm's achievement manager plugin uses. Wishlist, prices, Discovery Queue and the sale sticker use Steam's `Wishlist`, `StoreBrowse`, `Store` and `SaleItemRewards` services over the same connection.

---

Not affiliated with Valve or Steam. Idling is a grey area under Steam's terms of service; use it at your own risk.
