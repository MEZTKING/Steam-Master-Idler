'use strict';

// Desktop app: runs the idler server in-process and shows its page in a window.
// Closing the window keeps idling in the tray; quit from the tray menu.

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { app, BrowserWindow, Tray, Menu, Notification, nativeImage, shell, powerSaveBlocker, session, screen } = require('electron');

// one copy at a time - a second launch just focuses the existing window
if (!app.requestSingleInstanceLock()) {
	app.quit();
	return;
}

// The app used to be called "Steam Master Idler", and Electron names the data folder after the app.
// On Kettle's first start, move the old folder's data over (settings, sign-in, stats, backups).
function moveOldData() {
	const fs = require('fs');
	const oldDir = path.join(app.getPath('appData'), 'Steam Master Idler');
	const newDir = app.getPath('userData');
	if (path.resolve(oldDir) === path.resolve(newDir) || !fs.existsSync(path.join(oldDir, 'config.json')) || fs.existsSync(path.join(newDir, 'config.json'))) return;
	fs.mkdirSync(newDir, { recursive: true });
	const KEEP = ['config.json', 'state.json', '.session', 'logs', 'steam-user', 'backups', 'screenshot-backups', 'launch-option-backups'];
	for (const name of KEEP) {
		const from = path.join(oldDir, name);
		const to = path.join(newDir, name);
		if (!fs.existsSync(from) || fs.existsSync(to)) continue;
		try {
			fs.renameSync(from, to);
		} catch {
			try { fs.cpSync(from, to, { recursive: true }); } catch { /* leave it where it was */ }
		}
	}
	// paths saved in the settings that pointed into the old folder
	try {
		const f = path.join(newDir, 'config.json');
		const text = fs.readFileSync(f, 'utf8');
		const esc = JSON.stringify(oldDir).slice(1, -1);
		if (text.includes(esc)) fs.writeFileSync(f, text.split(esc).join(JSON.stringify(newDir).slice(1, -1)));
	} catch { /* fine */ }
}
try { moveOldData(); } catch (err) { console.error('moving old data failed:', err); }

// keep config / login / state in the per-user app data folder, not the install folder
process.env.IDLER_DATA_DIR = app.getPath('userData');
process.env.IDLER_DESKTOP = '1';   // shows the desktop-only settings in the page
const server = require('./server');

// "Lite mode" (on by default): no GPU acceleration (the page is plain HTML and doesn't need it, and the
// GPU process costs memory), no spare renderer kept warm, and a smaller, tighter JS heap for the window.
// These switches only work before the app is ready, so a change applies on the next start.
if (server.getConfig().liteMode !== false) {
	app.disableHardwareAcceleration();
	app.commandLine.appendSwitch('disable-features', 'SpareRendererForSitePerProcess,MediaRouter,HardwareMediaKeyHandling,Translate,AutofillServerCommunication');
	app.commandLine.appendSwitch('js-flags', '--max-old-space-size=256 --optimize-for-size');
}
// a garbage collection on demand for the main process, run when the window goes away (see toTray)
let collectGarbage = () => {};
try {
	require('v8').setFlagsFromString('--expose-gc');
	collectGarbage = require('vm').runInNewContext('gc');
} catch { /* not available: the normal collector still runs */ }

// started by "Start Kettle when I log in": stay in the tray
const startedHidden = process.argv.includes('--hidden') || (process.platform === 'darwin' && app.getLoginItemSettings().wasOpenedAtLogin);

const ICON = path.join(__dirname, '..', 'assets', 'icon.png');
const TRAY_ICON = path.join(__dirname, '..', 'assets', process.platform === 'darwin' ? 'trayTemplate.png' : 'tray.png');

let win = null;
let tray = null;
let url = null;
let quitting = false;
let trayHintShown = false;

// The window opens where you left it: size, position and maximized, kept in window.json in the data folder.
// A saved spot that's no longer on any screen (monitor unplugged) is dropped, keeping just the size.
const WINDOW_FILE = path.join(app.getPath('userData'), 'window.json');
function savedBounds() {
	try {
		const b = JSON.parse(fs.readFileSync(WINDOW_FILE, 'utf8'));
		if (!(b.width >= 420 && b.height >= 500)) return null;
		const area = screen.getDisplayMatching({ x: b.x | 0, y: b.y | 0, width: b.width, height: b.height }).workArea;
		const onScreen = Number.isFinite(b.x) && Number.isFinite(b.y)
			&& b.x < area.x + area.width - 100 && b.x + b.width > area.x + 100 && b.y >= area.y - 10 && b.y < area.y + area.height - 100;
		const width = Math.min(b.width, area.width);
		const height = Math.min(b.height, area.height);
		return onScreen ? { x: b.x, y: b.y, width, height, maximized: !!b.maximized } : { width, height, maximized: !!b.maximized };
	} catch {
		return null;
	}
}
function saveBounds() {
	if (!win || win.isDestroyed() || win.isMinimized() || win.isFullScreen()) return;
	// while maximized, keep the normal size underneath, so un-maximizing next time goes back to it
	const b = win.isMaximized() ? win.getNormalBounds() : win.getBounds();
	try { fs.writeFileSync(WINDOW_FILE, JSON.stringify({ ...b, maximized: win.isMaximized() })); } catch { /* not important */ }
}

function createWindow() {
	// a bigger first window on big screens (the interface scales up with it, see applyZoom)
	const wa = screen.getPrimaryDisplay().workAreaSize;
	const saved = savedBounds();
	win = new BrowserWindow({
		width: saved?.width ?? Math.min(wa.width, Math.max(1200, Math.round(wa.width * 0.7))),
		height: saved?.height ?? Math.min(wa.height, Math.max(800, Math.round(wa.height * 0.8))),
		...(saved?.x != null ? { x: saved.x, y: saved.y } : {}),
		minWidth: 420,
		minHeight: 500,
		title: 'Kettle',
		icon: ICON,
		backgroundColor: '#0f141b',
		autoHideMenuBar: true,
		show: false,
		webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false },
	});
	win.loadURL(url);
	win.once('ready-to-show', () => {
		applyZoom();
		if (saved?.maximized) win.maximize();
		win.show();
	});
	win.on('closed', () => { win = null; });
	let boundsTimer = null;
	const queueSave = () => { clearTimeout(boundsTimer); boundsTimer = setTimeout(saveBounds, 500); };
	for (const ev of ['resize', 'move', 'maximize', 'unmaximize']) win.on(ev, queueSave);
	win.on('close', saveBounds);
	win.webContents.on('did-finish-load', applyZoom);
	let resizeTimer = null;
	win.on('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(applyZoom, 150); });
	// Ctrl + / Ctrl − / Ctrl 0 (and Ctrl + mouse wheel) set "Interface size" in the settings
	win.webContents.on('before-input-event', (e, input) => {
		if (input.type !== 'keyDown' || !(input.control || input.meta) || input.alt) return;
		const step = { '=': 1, '+': 1, Add: 1, '-': -1, _: -1, Subtract: -1 }[input.key] ?? (input.code === 'NumpadAdd' ? 1 : input.code === 'NumpadSubtract' ? -1 : null);
		if (step != null) { e.preventDefault(); stepZoom(step); } else if (input.key === '0' || input.code === 'Numpad0') { e.preventDefault(); setScale('auto'); }
	});
	win.webContents.on('zoom-changed', (e, dir) => stepZoom(dir === 'in' ? 1 : -1));

	// links to other sites open in the normal browser
	win.webContents.setWindowOpenHandler(({ url: target }) => {
		if (/^https?:\/\//.test(target)) shell.openExternal(target);
		return { action: 'deny' };
	});
	win.webContents.on('will-navigate', (e, target) => {
		if (!target.startsWith(url)) e.preventDefault();
	});

	// "Minimize to system tray": minimizing or closing hides the window and keeps idling.
	// With it off, minimize works normally and closing the window quits.
	win.on('minimize', (e) => {
		if (!server.getConfig().minimizeToTray) return;
		e.preventDefault();
		toTray();
	});
	win.on('close', (e) => {
		if (quitting) return;
		if (!server.getConfig().minimizeToTray) return app.quit();
		e.preventDefault();
		toTray();
		if (!trayHintShown && server.isIdling()) {
			trayHintShown = true;
			notify('Still idling in the background. Use the tray icon to open or quit.');
		}
	});
}

// "Free memory while in the tray": close the window completely (its page is what uses the memory);
// everything keeps running, and the tray icon builds a new window in about a second
function toTray() {
	if (!win) return;
	saveBounds();
	if (server.getConfig().freeMemoryInTray) {
		setImmediate(() => { if (win) win.destroy(); });
		setTimeout(trimMemory, 3000);
	} else {
		win.hide();
	}
}

// give memory back once there's no window: drop the page caches and collect the main process's garbage
function trimMemory() {
	if (win) return;
	session.defaultSession.clearCache().catch(() => {});
	collectGarbage();
}

// "Interface size": a fixed zoom, or automatic: 100% up to about 1400 × 850, then growing with the
// window (so a maximized window on a big monitor isn't a narrow column of tiny text), up to 200%
function zoomFactor() {
	const s = server.getConfig().uiScale;
	if (typeof s === 'number' && s > 0) return s;
	const [w, h] = win.getContentSize();
	return Math.min(2, Math.max(1, Math.round(Math.min(w / 1400, h / 850) * 20) / 20));
}
function applyZoom() {
	if (!win || win.isDestroyed()) return;
	const f = zoomFactor();
	if (Math.abs(win.webContents.getZoomFactor() - f) > 0.001) win.webContents.setZoomFactor(f);
}
function setScale(v) {
	try { server.applySettings({ uiScale: v }); } catch { /* fine */ }
	applyZoom();
}
function stepZoom(dir) {
	if (!win) return;
	const steps = [0.5, 0.67, 0.75, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3];
	const cur = win.webContents.getZoomFactor();
	const next = dir > 0 ? steps.find((x) => x > cur + 0.01) : [...steps].reverse().find((x) => x < cur - 0.01);
	if (next) setScale(next);
}

// "Start Kettle when I log in": Windows and macOS keep a login item; Linux uses an autostart .desktop file
const AUTOSTART_FILE = path.join(app.getPath('home'), '.config', 'autostart', 'kettle.desktop');
function loginItemOpts() {
	// the portable .exe runs from a temporary folder: start the .exe itself
	const exe = process.env.PORTABLE_EXECUTABLE_FILE;
	return exe ? { path: exe, args: ['--hidden'] } : { args: ['--hidden'] };
}
function startsAtLogin() {
	if (process.platform === 'linux') return fs.existsSync(AUTOSTART_FILE);
	return app.getLoginItemSettings(loginItemOpts()).openAtLogin;
}
function setStartAtLogin(on) {
	if (on === startsAtLogin()) return;
	if (process.platform === 'linux') {
		if (!on) { fs.rmSync(AUTOSTART_FILE, { force: true }); return; }
		const exe = process.env.APPIMAGE || process.execPath;
		const args = app.isPackaged ? '' : ` "${app.getAppPath()}"`;
		fs.mkdirSync(path.dirname(AUTOSTART_FILE), { recursive: true });
		fs.writeFileSync(AUTOSTART_FILE, ['[Desktop Entry]', 'Type=Application', 'Name=Kettle', 'Comment=Steam idler and screenshot uploader',
			`Exec="${exe}"${args} --hidden`, `Icon=${ICON}`, 'Terminal=false', 'X-GNOME-Autostart-enabled=true', ''].join('\n'));
		return;
	}
	app.setLoginItemSettings({ openAtLogin: on, openAsHidden: on, ...loginItemOpts() });
}
function syncStartAtLogin() {
	const want = !!server.getConfig().startAtLogin;
	try { setStartAtLogin(want); } catch (err) { notify(`Couldn't change "Start when I log in": ${err.message}`); }
	if (tray) buildTrayMenu();
}

function showWindow() {
	if (!url) return;
	if (!win) return createWindow();
	if (win.isMinimized()) win.restore();
	win.show();
	win.focus();
}

// clicking a notification opens the window; keep each one referenced until it closes, or the click is lost
const shown = new Set();
function notify(body) {
	if (!Notification.isSupported()) return;
	const n = new Notification({ title: 'Kettle', body, icon: ICON });
	shown.add(n);
	n.on('click', () => { shown.delete(n); showWindow(); });
	n.on('close', () => shown.delete(n));
	setTimeout(() => shown.delete(n), 60_000);
	n.show();
}

// "Prevent sleep": keep the computer awake while idling
let sleepBlocker = null;
function updateSleepBlocker() {
	const want = server.isIdling() && server.getConfig().preventSleep;
	if (want && sleepBlocker == null) sleepBlocker = powerSaveBlocker.start('prevent-app-suspension');
	if (!want && sleepBlocker != null) { powerSaveBlocker.stop(sleepBlocker); sleepBlocker = null; }
}

function buildTrayMenu() {
	const startAtLogin = startsAtLogin();
	tray.setContextMenu(Menu.buildFromTemplate([
		{ label: 'Open Kettle', click: showWindow },
		{ type: 'separator' },
		{
			label: 'Start when I log in',
			type: 'checkbox',
			checked: startAtLogin,
			click: (item) => { server.applySettings({ startAtLogin: item.checked }); },
		},
		{ label: 'Open data folder', click: () => shell.openPath(server.DATA_DIR) },
		{ label: 'Open logs folder', click: () => shell.openPath(require('path').join(server.DATA_DIR, 'logs')) },
		{ type: 'separator' },
		{ label: 'Quit', click: () => app.quit() },
	]));
}

function createTray() {
	tray = new Tray(nativeImage.createFromPath(TRAY_ICON));
	tray.setToolTip('Kettle');
	tray.on('click', showWindow);
	buildTrayMenu();
	server.events.on('log', () => {
		tray.setToolTip(server.isIdling() ? 'Kettle - idling' : 'Kettle');
	});
}

// In-app update (see lib/updater.js): the file is downloaded and checked; put it in place and restart.
// macOS .dmg / Linux .deb: opened for you to finish (unsigned apps can't replace themselves there).
async function installUpdate({ kind, file, version }) {
	try {
		if (kind === 'dmg' || kind === 'deb') {
			const err = await shell.openPath(file);
			if (err) throw new Error(err);
			notify(`Version ${version} downloaded. Finish installing it in the window that opened, then restart the app.`);
			return;
		}
		let relaunch = null;
		if (kind === 'portable') {
			// the running .exe can't be overwritten: put the new one next to it and start that
			const dest = path.join(process.env.PORTABLE_EXECUTABLE_DIR || path.dirname(process.env.PORTABLE_EXECUTABLE_FILE), path.basename(file));
			fs.copyFileSync(file, dest);
			relaunch = dest;
		} else if (kind === 'appimage') {
			const target = process.env.APPIMAGE;
			fs.copyFileSync(file, `${target}.new`);
			fs.chmodSync(`${target}.new`, 0o755);
			fs.renameSync(`${target}.new`, target);   // fine while running on Linux
			relaunch = target;
		} else if (kind !== 'nsis') {
			throw new Error(`can't install updates for ${kind}`);
		}
		quitting = true;
		await server.stop();   // stop idling and log off cleanly first
		if (kind === 'nsis') {
			// silent install into the same folder; --force-run starts the new version afterwards
			spawn(file, ['/S', '--updated', '--force-run'], { detached: true, stdio: 'ignore' }).unref();
		} else {
			app.relaunch({ execPath: relaunch, args: [] });
		}
		app.exit(0);
	} catch (err) {
		notify(`Couldn't install the update: ${err.message}`);
	}
}

app.on('second-instance', showWindow);
app.on('activate', showWindow);   // macOS dock click

app.on('before-quit', async (e) => {
	if (quitting) return;
	quitting = true;
	e.preventDefault();
	await server.stop();   // stop "playing" and log off Steam cleanly
	app.quit();
});

app.whenReady().then(async () => {
	if (process.platform === 'win32') app.setAppUserModelId('com.meztking.steammasteridler');
	url = await server.start(0);   // any free local port
	server.events.on('notify', notify);
	server.events.on('openPath', (dir) => shell.openPath(dir));
	server.events.on('installUpdate', installUpdate);
	// restored settings: restart to load them
	server.events.on('restart', async () => { quitting = true; await server.stop(); app.relaunch(); app.exit(0); });
	server.events.on('session', updateSleepBlocker);
	server.events.on('config', updateSleepBlocker);
	server.events.on('config', applyZoom);
	// the login item is the truth (it can be changed outside the app); the setting follows it
	try { server.getConfig().startAtLogin = startsAtLogin(); } catch { /* fine */ }
	let lastStart = server.getConfig().startAtLogin;
	server.events.on('config', (c) => { if (!!c.startAtLogin !== lastStart) { lastStart = !!c.startAtLogin; syncStartAtLogin(); } });
	// "Save debug report": put it in Downloads and show it in the file manager
	session.defaultSession.on('will-download', (e, item) => {
		item.setSavePath(path.join(app.getPath('downloads'), item.getFilename()));
		item.once('done', (_, state) => {
			if (state === 'completed') {
				shell.showItemInFolder(item.getSavePath());
				notify(`Debug report saved to ${item.getSavePath()}`);
			}
		});
	});
	createTray();
	// started hidden at login: don't build the window until it's opened from the tray
	if (!startedHidden) createWindow();
	else setTimeout(trimMemory, 30_000);
	// while there's no window, hand back memory now and then
	setInterval(() => { if (!win) collectGarbage(); }, 15 * 60_000).unref();
});

// the tray keeps the app alive, so don't quit when the window closes
app.on('window-all-closed', () => {});
