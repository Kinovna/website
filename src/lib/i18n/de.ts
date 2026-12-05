import type { Dictionary } from './en';

const de: Dictionary = {
	meta: {
		title: 'Kinovna — dein eigener Medienserver für Filme und Serien',
		description:
			'Kinovna ist ein Medienserver, den du selbst betreibst. Er verwaltet Filme und Serien mit allen Versionen und Spuren und spielt sie unverändert im Browser, auf Fernsehern, Smartphones und Computern ab.'
	},
	nav: {
		features: 'Funktionen',
		apps: 'Apps',
		download: 'Download',
		server: 'Server',
		github: 'Kinovna auf GitHub',
		menu: 'Menü öffnen',
		close: 'Menü schließen',
		language: 'Sprache'
	},
	hero: {
		title: 'Dein eigener Medienserver für Filme und Serien.',
		lede: 'Kinovna hält die Filme auf deinen Festplatten in Ordnung, liest jede Datei bis zur letzten Tonspur aus und spielt sie so ab, wie sie ist — im Browser, auf dem Fernseher, auf dem Smartphone. Ohne Transcoding, ohne Cloud-Konto.',
		cta: 'Apps herunterladen',
		secondary: 'So läuft der Server',
		version: 'Version {version}',
		released: 'veröffentlicht am {date}',
		notes: 'Neuerungen',
		openSource: 'Open Source',
		shotLabel: 'Die Filmbibliothek in Kinovna'
	},
	shot: {
		address: 'kinovna.home',
		home: 'Start',
		library: 'Bibliothek',
		movies: 'Filme',
		series: 'Serien',
		lists: 'Listen',
		admin: 'Verwaltung',
		dashboard: 'Übersicht',
		storage: 'Speicher',
		users: 'Benutzer',
		plugins: 'Plugins',
		all: 'Alle',
		search: 'Filme suchen',
		genre: 'Genre',
		resolution: 'Auflösung',
		audio: 'Audiosprache',
		any: 'Beliebig',
		addTitle: 'Titel hinzufügen',
		watched: 'Gesehen',
		czAudio: 'CZ-Ton',
		czSubs: 'CZ-Untertitel'
	},
	features: {
		title: 'Was Kinovna kann',
		library: {
			title: 'Titel mit Versionen, Versionen mit Spuren.',
			body: 'Ein Film kann mehrfach auf deinen Festplatten liegen — ein 4K-Remux auf dem NAS, eine 1080p-Kopie für den Laptop. Kinovna führt sie als Versionen eines einzigen Titels, jede mit eigenen Ton- und Untertitelspuren, und jede App wählt die Version, die ihr Bildschirm abspielen kann.',
			meta: 'Metadaten von TMDB · ČSFD und IMDb für das, was TMDB nicht kennt · eigene Titel'
		},
		adding: {
			title: 'Du entscheidest, was hineinkommt.',
			body: 'Du fügst einen Titel von Hand aus TMDB hinzu und hängst Dateien von der Festplatte oder einen direkten HTTP-Link an. Scans und Ordnerüberwachung nutzt du, wenn du willst: Eindeutige Dateien — die nächste Folge, eine weitere Version — kommen von selbst hinzu, alles andere wartet mit einem Vorschlag unter Gefundene Dateien.',
			meta: 'Manuelles Hinzufügen · Ordnerscans · Änderungsüberwachung · Gefundene Dateien'
		},
		playback: {
			title: 'Abgespielt, wie es ist.',
			body: 'Kinovna spielt die Datei direkt ab, sobald das Gerät sie dekodieren kann. Passt nur der Container nicht, wird umverpackt; passt nur der Ton nicht, wird nur der Ton umgewandelt. Das Bild wird nie neu kodiert, und du machst auf jedem Gerät dort weiter, wo du aufgehört hast.',
			meta: 'Direktwiedergabe · Remux · Transcoding nur des Tons · HLS'
		},
		household: {
			title: 'Ein Server für den ganzen Haushalt.',
			body: 'Profile mit eigenem Verlauf und eigenen Listen, Rechte pro Rolle, Altersgrenzen pro Titel. Ein Fernseher meldet sich mit einem kurzen Code vom Bildschirm an — niemand tippt ein Passwort mit der Fernbedienung.',
			meta: 'Profile · Rollen · Altersgrenzen · Fernseher-Kopplung per Code'
		},
		admin: {
			title: 'Im Browser eingerichtet, mit Plugins erweitert.',
			body: 'Speicherorte, ausgeschlossene Ordner, geplante Aufgaben und Stream-Regeln stellst du in der Verwaltung ein; die Konfigurationsdatei enthält nur, was der Server zum Start braucht. Plugins laufen als eigene Prozesse mit deklarierten Rechten und werden aus dem offiziellen Katalog installiert.',
			meta: 'Verwaltung im Browser · geplante Aufgaben · Plugin-Katalog mit Updates'
		}
	},
	excerpt: {
		versions: 'Versionen',
		play: 'Abspielen',
		defaultVersion: 'Standard',
		foundFiles: 'Gefundene Dateien',
		suggested: 'Vorgeschlagener Titel',
		match: '{percent} Übereinstimmung',
		addVersion: 'Als Version hinzufügen',
		otherTitle: 'Anderer Titel',
		autoAdded: 'Automatisch hinzugefügt',
		autoReason: 'Zweite Version eines vorhandenen Titels',
		playbackInfo: 'Wiedergabe-Infos',
		method: 'Methode',
		remux: 'Remux',
		container: 'Container',
		video: 'Video',
		audio: 'Ton',
		subtitles: 'Untertitel',
		copied: 'unverändert',
		converted: 'umgewandelt',
		resume: 'Auf dem Wohnzimmer-Fernseher weiterschauen',
		tvTitle: 'Bei {server} anmelden',
		tvStep: 'Öffne auf dem Smartphone {url} und gib den Code ein',
		tvValid: 'Der Code gilt {minutes} Min.',
		whoWatches: 'Wer schaut?',
		kids: 'Kinder',
		pluginsTitle: 'Plugins',
		installed: 'Installiert',
		update: 'Auf {version} aktualisieren',
		catWatch: 'Wiedergabe-Sync',
		catMetadata: 'Metadaten',
		catImport: 'Bibliotheksimport',
		catFiles: 'Dateien'
	},
	apps: {
		title: 'Eine App für jeden Bildschirm',
		lead: 'Native Apps für Computer, Smartphones und Fernseher sowie eine Web-App, die im Server steckt. Alle arbeiten mit derselben Bibliothek.',
		desktop: 'Computer',
		mobile: 'Smartphone und Tablet',
		tv: 'Fernseher',
		browser: 'Browser',
		windows: 'Windows 10 und 11, 64-Bit',
		macos: 'Apple Silicon, M1 und neuer',
		linux: 'AppImage oder .deb',
		android: 'Smartphones und Tablets',
		ios: 'iPhone und iPad',
		androidtv: 'Android TV und Google TV',
		appletv: 'Apple TV mit tvOS',
		webos: 'LG-Fernseher',
		tizen: 'Samsung-Fernseher',
		web: 'Teil des Servers, nichts zu installieren'
	},
	download: {
		title: 'Download',
		lead: 'Version {version}, veröffentlicht am {date}. Die Installationspakete liegen auf GitHub.',
		notes: 'Versionshinweise',
		all: 'Alle Versionen',
		platform: 'Plattform',
		file: 'Datei',
		size: 'Größe',
		get: 'Herunterladen',
		copy: 'Kopieren',
		copied: 'Kopiert',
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
			windows: 'Installationsprogramm mit automatischen Updates.',
			macos: 'Die App ist noch nicht von Apple notarisiert. Führe nach der Installation einmal im Terminal aus:',
			linux: 'Benötigt mpv aus den Paketen deiner Distribution.',
			linuxDeb: 'Wird zusammen mit mpv installiert:',
			android: 'Erlaube die Installation aus dieser Quelle, wenn Android danach fragt.',
			androidtv: 'Installiere die App mit Downloader oder über ADB:',
			ios: 'Unsignierter Build — installiere ihn mit AltStore oder Sideloadly und deiner Apple-ID.',
			appletv: 'Unsignierter Build — installiere ihn mit Sideloadly oder Xcode.',
			webos: 'Installation auf einem Fernseher im Entwicklermodus:',
			tizen: 'Mit einem Samsung-Zertifikat signiert; lässt sich nur auf darin eingetragenen Fernsehern installieren, über Tizen Studio:'
		}
	},
	server: {
		title: 'Der Server',
		lead: 'Die Apps verbinden sich mit einem Kinovna-Server bei dir zu Hause. Ein einziger Prozess liefert Mediathek, API und Web-App — kostenlos und quelloffen unter der AGPL-3.0.',
		os: 'Linux mit systemd',
		osNote: 'Installationsskripte für Rocky Linux 9 und RHEL 9',
		db: 'MariaDB 10.11 oder neuer',
		dbNote: 'Migrationen laufen bei jedem Start',
		media: 'ffmpeg 7 und MediaInfo',
		mediaNote: 'zum Analysieren der Dateien und Umwandeln des Tons',
		port: 'Port 8096',
		portNote: 'Web-App und API, funktioniert auch hinter einem Reverse Proxy',
		storage: 'Lokale Festplatten und NFS',
		storageNote: 'beliebig viele Speicherorte, schreibgeschützt oder beschreibbar',
		install: 'Installation unter Rocky Linux 9',
		installLead: 'Der Server wird auf dem Rechner, auf dem er läuft, aus dem Quellcode gebaut. Vier Befehle als Benutzer mit sudo:',
		steps: {
			source: 'Quellcode holen',
			deps: 'MariaDB, ffmpeg, MediaInfo, Node.js und pnpm installieren',
			depsNote: 'Rust installierst du über rustup.rs.',
			build: 'Web-App und Server bauen',
			service: 'Datenbank, Konfiguration und systemd-Dienst anlegen',
			serviceNote: 'Danach Port 8096 im Browser öffnen, der Einrichtungsassistent übernimmt den Rest.'
		},
		guide: 'Installationsanleitung',
		code: 'Quellcode',
		other: 'Andere Distributionen und Updates beschreibt die Installationsanleitung.',
		license: 'Server und Apps: AGPL-3.0 · SDK und Plugins: MIT'
	},
	footer: {
		tagline: 'Dein eigener Medienserver für Filme und Serien.',
		project: 'Projekt',
		serverCode: 'Quellcode des Servers',
		appsCode: 'Quellcode der Apps',
		releases: 'Versionen',
		plugins: 'Plugin-Katalog',
		sdk: 'Plugin-SDK',
		github: 'GitHub',
		privacy: "Datenschutz",
		languages: 'Sprachen',
		posters: 'Die Filmplakate in den Screenshots sind gemeinfrei und stammen aus Wikimedia Commons.'
	},
	privacy: {
		title: "Datenschutzerklärung",
		updated: "Zuletzt aktualisiert",
		intro: "Diese Erklärung gilt für die Kinovna-Apps (Android, Android TV / Google TV, Desktop, Smart-TVs, iPhone, iPad und Apple TV) und die Website kinovna.com.",
		sections: [
			{ title: "Kurz gesagt", body: ["Die Kinovna-Apps sind Clients für einen Kinovna-Server, den Sie selbst oder jemand, dem Sie vertrauen, betreiben. Die Apps senden Ihre Daten nur an den Server, mit dem Sie sie verbinden. Das Kinovna-Projekt betreibt keinen Dienst, der Ihre Daten erhält.", "Die Apps enthalten keine Werbung, keine Analyse, kein Tracking und keine Absturzberichte und verkaufen oder teilen Ihre Daten nicht."] },
			{ title: "Welche Daten die Apps verarbeiten", body: ["Serveradresse, Benutzername und Passwort (werden nur bei der Anmeldung an Ihren Server gesendet; danach speichert die App ein Zugriffstoken verschlüsselt auf dem Gerät).", "Profile, Einstellungen, Wiedergabepositionen und Wiedergabeverlauf: Sie werden auf Ihrem Server gespeichert, damit Sie auf einem anderen Gerät weitermachen können.", "Zum Offline-Ansehen heruntergeladene Videos bleiben im App-Speicher auf Ihrem Gerät."] },
			{ title: "Wer Zugriff hat", body: ["Ihre Daten liegen auf dem Kinovna-Server, mit dem Sie sich verbinden, und sind für dessen Administrator zugänglich. Die Kinovna-Entwickler haben keinen Zugriff. Je nach Konfiguration kann der Server Filminformationen und Bilder aus Online-Datenbanken abrufen; das tut der Server, nicht die Apps."] },
			{ title: "Dienste Dritter", body: ["Chromecast: Beim Streamen erhalten das Cast-Gerät und Google die Stream-Adresse und den Titel. Es gilt die Datenschutzerklärung von Google.", "Android TV / Google TV: Angefangene Titel werden der System-Zeile „Weiterschauen“ auf Ihrem Fernseher hinzugefügt.", "Die Desktop-App sucht auf GitHub nach neuen Versionen. App-Stores (Google Play, Microsoft Store und andere) verarbeiten Daten nach ihren eigenen Richtlinien."] },
			{ title: "Berechtigungen", body: ["Internet und Netzwerkstatus (Verbindung zu Ihrem Server), Benachrichtigungen und Vordergrunddienste (Wiedergabe im Hintergrund und Downloads), auf dem Fernseher der System-Kanalanbieter (Zeile „Weiterschauen“). Kein Standort, keine Kontakte, keine Kamera, kein Mikrofon."] },
			{ title: "Sicherheit", body: ["Verwenden Sie HTTPS für Server, die aus dem Internet erreichbar sind. Unverschlüsseltes HTTP ist erlaubt, damit sich die Apps mit Servern im Heimnetz verbinden können."] },
			{ title: "Löschen Ihrer Daten", body: ["Beim Deinstallieren der App wird alles gelöscht, was sie auf dem Gerät gespeichert hat. Ihr Konto, Ihren Verlauf und Ihre Einstellungen auf dem Server kann der Serveradministrator löschen."] },
			{ title: "Kinder", body: ["Kinovna richtet sich nicht an Kinder unter 13 Jahren und erhebt wissentlich keine Daten von ihnen."] },
			{ title: "Die Website kinovna.com", body: ["Die Website verwendet keine Cookies und keine Analyse. Ihr Browser merkt sich nur die gewählte Sprache (lokaler Speicher). Der Hosting- und CDN-Anbieter verarbeitet technische Daten wie IP-Adressen, um die Website auszuliefern und vor Angriffen zu schützen."] },
			{ title: "Änderungen und Kontakt", body: ["Änderungen veröffentlichen wir auf dieser Seite mit dem Datum der Aktualisierung. Fragen zum Datenschutz: github.com/Kinovna."] }
		]
	}
};

export default de;
