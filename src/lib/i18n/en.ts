const en = {
	meta: {
		title: 'Kinovna — your own media server for movies and series',
		description:
			'Kinovna is a self-hosted media server. It keeps movies and series with all their versions and tracks and plays them unchanged in the browser, on TVs, phones and desktops.'
	},
	nav: {
		features: 'Features',
		apps: 'Apps',
		download: 'Download',
		server: 'Server',
		github: 'Kinovna on GitHub',
		menu: 'Open menu',
		close: 'Close menu',
		language: 'Language'
	},
	hero: {
		title: 'Your own media server for movies and series.',
		lede: 'Kinovna keeps the films on your disks in order, reads every file down to the last audio track and plays it as it is — in the browser, on the TV, on your phone. No transcoding, no cloud account.',
		cta: 'Download apps',
		secondary: 'How the server runs',
		version: 'Version {version}',
		released: 'released {date}',
		notes: 'What’s new',
		openSource: 'Open source',
		shotLabel: 'The movie library in Kinovna'
	},
	shot: {
		address: 'kinovna.home',
		home: 'Home',
		library: 'Library',
		movies: 'Movies',
		series: 'Series',
		lists: 'Lists',
		admin: 'Administration',
		dashboard: 'Dashboard',
		storage: 'Storage',
		users: 'Users',
		plugins: 'Plugins',
		all: 'All',
		search: 'Search movies',
		genre: 'Genre',
		resolution: 'Resolution',
		audio: 'Audio language',
		any: 'Any',
		addTitle: 'Add title',
		watched: 'Watched',
		czAudio: 'CZ audio',
		czSubs: 'CZ subtitles'
	},
	features: {
		title: 'What Kinovna does',
		library: {
			title: 'Titles with versions, versions with tracks.',
			body: 'One film can live on your disks several times — a 4K remux on the NAS, a 1080p copy for the laptop. Kinovna keeps them as versions of a single title, each with its own audio and subtitle tracks, and every app picks the version its screen can play.',
			meta: 'Metadata from TMDB · ČSFD and IMDb for what TMDB doesn’t know · custom titles'
		},
		adding: {
			title: 'You decide what goes in.',
			body: 'Add a title by hand from TMDB and attach files from disk or a direct HTTP link. Scans and folder watching are there when you want them: unambiguous files — the next episode, another version — are added on their own, everything else waits in Found files with a suggestion.',
			meta: 'Manual adding · folder scans · change watching · Found files'
		},
		playback: {
			title: 'Played as it is.',
			body: 'Kinovna plays the file directly whenever the device can decode it. When only the container doesn’t fit, it remuxes; when only the audio doesn’t, it converts just the audio. The picture is never re-encoded, and you continue where you stopped on any device.',
			meta: 'Direct play · remux · audio-only transcoding · HLS'
		},
		household: {
			title: 'One server for the whole household.',
			body: 'Profiles with their own history and lists, permissions per role, age limits per title. A TV signs in with a short code shown on screen — nobody types a password with a remote.',
			meta: 'Profiles · roles · age limits · TV pairing by code'
		},
		admin: {
			title: 'Configured in the browser, extended with plugins.',
			body: 'Storage roots, excluded folders, scheduled tasks and stream rules are all set in the admin interface; the config file only holds what the server needs to start. Plugins run as separate processes with declared permissions and install from the official catalog.',
			meta: 'Admin UI · scheduled tasks · plugin catalog with updates'
		}
	},
	excerpt: {
		versions: 'Versions',
		play: 'Play',
		defaultVersion: 'Default',
		foundFiles: 'Found files',
		suggested: 'Suggested title',
		match: '{percent} match',
		addVersion: 'Add as a version',
		otherTitle: 'Another title',
		autoAdded: 'Added automatically',
		autoReason: 'Second version of an existing title',
		playbackInfo: 'Playback info',
		method: 'Method',
		remux: 'Remux',
		container: 'Container',
		video: 'Video',
		audio: 'Audio',
		subtitles: 'Subtitles',
		copied: 'copied',
		converted: 'converted',
		resume: 'Continue on the living room TV',
		tvTitle: 'Sign in to {server}',
		tvStep: 'On your phone open {url} and enter the code',
		tvValid: 'The code is valid for {minutes} min',
		whoWatches: 'Who’s watching?',
		kids: 'Kids',
		pluginsTitle: 'Plugins',
		installed: 'Installed',
		update: 'Update to {version}',
		catWatch: 'Watch sync',
		catMetadata: 'Metadata',
		catImport: 'Library import',
		catFiles: 'Files'
	},
	apps: {
		title: 'An app for every screen',
		lead: 'Native apps for desktops, phones and TVs, and a web app built into the server. All of them talk to the same library.',
		desktop: 'Desktop',
		mobile: 'Phone and tablet',
		tv: 'Television',
		browser: 'Browser',
		windows: 'Windows 10 and 11, 64-bit',
		macos: 'Apple Silicon, M1 and newer',
		linux: 'AppImage or .deb',
		android: 'Phones and tablets',
		ios: 'iPhone and iPad',
		androidtv: 'Android TV and Google TV',
		appletv: 'Apple TV with tvOS',
		webos: 'LG televisions',
		tizen: 'Samsung televisions',
		web: 'Part of the server, nothing to install'
	},
	download: {
		title: 'Download',
		lead: 'Version {version}, released {date}. Installers are published on GitHub.',
		notes: 'Release notes',
		all: 'All releases',
		platform: 'Platform',
		file: 'File',
		size: 'Size',
		get: 'Download',
		copy: 'Copy',
		copied: 'Copied',
		names: {
			windows: 'Windows',
			macos: 'macOS',
			linux: 'Linux · AppImage',
			linuxDeb: 'Linux · Debian, Ubuntu',
			android: 'Android',
			androidtv: 'Android TV, Google TV',
			ios: 'iPhone, iPad',
			appletv: 'Apple TV',
			webos: 'LG webOS',
			tizen: 'Samsung Tizen'
		},
		hints: {
			windows: 'Installer with automatic updates.',
			macos: 'The app is not notarised by Apple yet. After installing, run this once in Terminal:',
			linux: 'Needs mpv from your distribution’s packages.',
			linuxDeb: 'Installs together with mpv:',
			android: 'Allow installing apps from this source when Android asks.',
			androidtv: 'Install with the Downloader app or over ADB:',
			ios: 'Unsigned build — install it with AltStore or Sideloadly using your Apple ID.',
			appletv: 'Unsigned build — install it with Sideloadly or Xcode.',
			webos: 'Install on a TV in developer mode:',
			tizen: 'Signed with a Samsung certificate; installs only on TVs registered in it, via Tizen Studio:'
		}
	},
	server: {
		title: 'The server',
		lead: 'The apps connect to a Kinovna server running in your home. It serves the library, the API and the web app from one process — free and open source under the AGPL-3.0.',
		os: 'Linux with systemd',
		osNote: 'install scripts for Rocky Linux 9 and RHEL 9',
		db: 'MariaDB 10.11 or newer',
		dbNote: 'migrations run on every start',
		media: 'ffmpeg 7 and MediaInfo',
		mediaNote: 'for analysing files and converting audio',
		port: 'Port 8096',
		portNote: 'web app and API, works behind a reverse proxy',
		storage: 'Local disks and NFS',
		storageNote: 'any number of storage roots, read-only or writable',
		install: 'Install on Rocky Linux 9',
		installLead: 'The server is built from source on the machine it runs on. Four commands, run as a user with sudo:',
		steps: {
			source: 'Get the source',
			deps: 'Install MariaDB, ffmpeg, MediaInfo, Node.js and pnpm',
			depsNote: 'Rust comes from rustup.rs.',
			build: 'Build the web app and the server',
			service: 'Create the database, the configuration and the systemd service',
			serviceNote: 'Then open port 8096 in a browser; a setup wizard takes it from there.'
		},
		guide: 'Installation guide',
		code: 'Source code',
		other: 'Other distributions and updates are covered in the installation guide.',
		license: 'Server and apps: AGPL-3.0 · SDK and plugins: MIT'
	},
	footer: {
		tagline: 'Your own media server for movies and series.',
		project: 'Project',
		serverCode: 'Server source code',
		appsCode: 'App source code',
		releases: 'Releases',
		plugins: 'Plugin catalog',
		sdk: 'Plugin SDK',
		github: 'GitHub',
		privacy: "Privacy policy",
		languages: 'Languages',
		posters: 'Film posters in the screenshots are in the public domain, from Wikimedia Commons.'
	},
	privacy: {
		title: "Privacy policy",
		updated: "Last updated",
		intro: "This policy covers the Kinovna apps (Android, Android TV / Google TV, desktop, smart TV, iPhone, iPad and Apple TV) and the kinovna.com website.",
		sections: [
			{ title: "In short", body: ["Kinovna apps are clients for a Kinovna server that you, or someone you trust, run yourself. The apps send your data only to the server you connect them to. The Kinovna project does not operate any service that receives your data.", "The apps contain no advertising, analytics, tracking or crash reporting, and they do not sell or share your data."] },
			{ title: "Data the apps handle", body: ["Server address, your user name and password (sent only to your server when you sign in; the app then keeps an access token stored encrypted on the device).", "Profiles, settings, playback positions and watch history: they are saved on your server so you can continue on another device.", "Downloaded videos for offline viewing stay in the app storage on your device."] },
			{ title: "Who can see it", body: ["Your data is stored on the Kinovna server you connect to and is accessible to whoever administers that server. The Kinovna developers have no access to it. Depending on its configuration, a server may fetch movie information and images from online databases; that is done by the server, not by the apps."] },
			{ title: "Third-party services", body: ["Chromecast: when you cast, the Cast device and Google receive the stream address and the title being played. Google’s privacy policy applies.", "Android TV / Google TV: titles you are watching are added to the system “Continue watching” row on your TV.", "The desktop app checks GitHub for new versions. App stores (Google Play, Microsoft Store and others) process data under their own policies."] },
			{ title: "Permissions", body: ["Internet and network state (connecting to your server), notifications and foreground services (background playback and downloads), and on TV the system channel provider (the “Continue watching” row). No location, contacts, camera or microphone."] },
			{ title: "Security", body: ["Use HTTPS for servers reachable from the internet. Plain HTTP is allowed so the apps can connect to servers on a home network."] },
			{ title: "Deleting your data", body: ["Uninstalling the app deletes everything it stored on the device. Your account, history and settings on the server can be deleted by the server administrator."] },
			{ title: "Children", body: ["Kinovna is not directed at children under 13 and does not knowingly collect their data."] },
			{ title: "The kinovna.com website", body: ["The website uses no cookies and no analytics. Your browser remembers only the language you chose (local storage). The hosting and CDN provider processes technical data such as IP addresses to deliver the site and protect it from attacks."] },
			{ title: "Changes and contact", body: ["We will publish any changes on this page together with the date of the update. Questions about privacy: github.com/Kinovna."] }
		]
	}
};

export default en;

type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };
export type Dictionary = Widen<typeof en>;
