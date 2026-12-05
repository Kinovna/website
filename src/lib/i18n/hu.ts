import type { Dictionary } from './en';

const hu: Dictionary = {
	meta: {
		title: 'Kinovna — saját médiaszerver filmekhez és sorozatokhoz',
		description:
			'A Kinovna egy médiaszerver, amelyet te magad üzemeltetsz. A filmeket és sorozatokat minden verziójukkal és sávjukkal együtt kezeli, és változtatás nélkül játssza le őket böngészőben, tévén, telefonon és számítógépen.'
	},
	nav: {
		features: 'Funkciók',
		apps: 'Alkalmazások',
		download: 'Letöltés',
		server: 'Szerver',
		github: 'A Kinovna a GitHubon',
		menu: 'Menü megnyitása',
		close: 'Menü bezárása',
		language: 'Nyelv'
	},
	hero: {
		title: 'Saját médiaszerver filmekhez és sorozatokhoz.',
		lede: 'A Kinovna rendben tartja a lemezeiden lévő filmeket, minden fájlt az utolsó hangsávig beolvas, és úgy játssza le, ahogy van — böngészőben, tévén, telefonon. Átkódolás és felhőfiók nélkül.',
		cta: 'Alkalmazások letöltése',
		secondary: 'Hogyan fut a szerver',
		version: '{version} verzió',
		released: 'megjelent: {date}',
		notes: 'Újdonságok',
		openSource: 'Nyílt forráskód',
		shotLabel: 'A filmkönyvtár a Kinovnában'
	},
	shot: {
		address: 'kinovna.home',
		home: 'Kezdőlap',
		library: 'Könyvtár',
		movies: 'Filmek',
		series: 'Sorozatok',
		lists: 'Listák',
		admin: 'Adminisztráció',
		dashboard: 'Áttekintés',
		storage: 'Tárolók',
		users: 'Felhasználók',
		plugins: 'Bővítmények',
		all: 'Összes',
		search: 'Filmek keresése',
		genre: 'Műfaj',
		resolution: 'Felbontás',
		audio: 'Hang nyelve',
		any: 'Bármely',
		addTitle: 'Cím hozzáadása',
		watched: 'Megnézve',
		czAudio: 'CZ hang',
		czSubs: 'CZ felirat'
	},
	features: {
		title: 'Mire képes a Kinovna',
		library: {
			title: 'Címek verziókkal, verziók sávokkal.',
			body: 'Egy film többször is lehet a lemezeiden — egy 4K remux a NAS-on, egy 1080p másolat a laptopon. A Kinovna ezeket egyetlen cím verzióiként kezeli, mindegyiket saját hang- és feliratsávokkal, és minden alkalmazás azt a verziót választja, amelyet a kijelzője le tud játszani.',
			meta: 'Metaadatok a TMDB-ből · ČSFD és IMDb arra, amit a TMDB nem ismer · saját címek'
		},
		adding: {
			title: 'Te döntöd el, mi kerül be.',
			body: 'Egy címet kézzel adsz hozzá a TMDB-ből, és fájlokat csatolsz hozzá a lemezről vagy közvetlen HTTP-hivatkozással. Szkennelést és mappafigyelést akkor használsz, amikor akarsz: az egyértelmű fájlok — a következő epizód, egy újabb verzió — maguktól bekerülnek, minden más javaslattal együtt a Talált fájlok között vár.',
			meta: 'Kézi hozzáadás · mappaszkennelés · változásfigyelés · Talált fájlok'
		},
		playback: {
			title: 'Úgy játssza le, ahogy van.',
			body: 'A Kinovna közvetlenül játssza le a fájlt, amikor az eszköz dekódolni tudja. Ha csak a konténer nem megfelelő, átcsomagolja; ha csak a hang, akkor csak a hangot alakítja át. A képet soha nem kódolja újra, és bármelyik eszközön ott folytatod, ahol abbahagytad.',
			meta: 'Közvetlen lejátszás · átcsomagolás · csak hang átkódolása · HLS'
		},
		household: {
			title: 'Egy szerver az egész háztartásnak.',
			body: 'Profilok saját előzményekkel és listákkal, szerepkörönkénti jogosultságok, címenkénti korhatárok. A tévé a képernyőn megjelenő rövid kóddal jelentkezik be — senki sem gépel jelszót távirányítóval.',
			meta: 'Profilok · szerepkörök · korhatárok · tévé párosítása kóddal'
		},
		admin: {
			title: 'Böngészőben beállítva, bővítményekkel kiegészítve.',
			body: 'A tárolók gyökérmappáit, a kizárt mappákat, az ütemezett feladatokat és a streamszabályokat az adminisztrációs felületen állítod be; a konfigurációs fájl csak azt tartalmazza, ami a szerver indulásához kell. A bővítmények külön folyamatként futnak, deklarált jogosultságokkal, és a hivatalos katalógusból telepíthetők.',
			meta: 'Adminisztráció · ütemezett feladatok · bővítménykatalógus frissítésekkel'
		}
	},
	excerpt: {
		versions: 'Verziók',
		play: 'Lejátszás',
		defaultVersion: 'Alapértelmezett',
		foundFiles: 'Talált fájlok',
		suggested: 'Javasolt cím',
		match: '{percent} egyezés',
		addVersion: 'Hozzáadás verzióként',
		otherTitle: 'Másik cím',
		autoAdded: 'Automatikusan hozzáadva',
		autoReason: 'Egy meglévő cím második verziója',
		playbackInfo: 'Lejátszási adatok',
		method: 'Mód',
		remux: 'Átcsomagolás',
		container: 'Konténer',
		video: 'Kép',
		audio: 'Hang',
		subtitles: 'Felirat',
		copied: 'változatlan',
		converted: 'átalakítva',
		resume: 'Folytatás a nappali tévén',
		tvTitle: 'Bejelentkezés: {server}',
		tvStep: 'Nyisd meg a telefonodon a(z) {url} címet, és írd be a kódot',
		tvValid: 'A kód {minutes} percig érvényes',
		whoWatches: 'Ki néz most?',
		kids: 'Gyerekek',
		pluginsTitle: 'Bővítmények',
		installed: 'Telepítve',
		update: 'Frissítés erre: {version}',
		catWatch: 'Nézettség szinkronizálása',
		catMetadata: 'Metaadatok',
		catImport: 'Könyvtár importálása',
		catFiles: 'Fájlok'
	},
	apps: {
		title: 'Alkalmazás minden képernyőre',
		lead: 'Natív alkalmazások számítógépre, telefonra és tévére, valamint a szerverbe épített webes alkalmazás. Mindegyik ugyanazzal a könyvtárral dolgozik.',
		desktop: 'Számítógép',
		mobile: 'Telefon és tablet',
		tv: 'Televízió',
		browser: 'Böngésző',
		windows: 'Windows 10 és 11, 64 bites',
		macos: 'Apple Silicon, M1 és újabb',
		linux: 'AppImage vagy .deb',
		android: 'Telefonok és tabletek',
		ios: 'iPhone és iPad',
		androidtv: 'Android TV és Google TV',
		appletv: 'Apple TV tvOS-sel',
		webos: 'LG televíziók',
		tizen: 'Samsung televíziók',
		web: 'A szerver része, semmit sem kell telepíteni'
	},
	download: {
		title: 'Letöltés',
		lead: 'A(z) {version} verzió {date} jelent meg. A telepítőcsomagok a GitHubon vannak.',
		notes: 'Kiadási megjegyzések',
		all: 'Összes kiadás',
		platform: 'Platform',
		file: 'Fájl',
		size: 'Méret',
		get: 'Letöltés',
		copy: 'Másolás',
		copied: 'Másolva',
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
			windows: 'Telepítő automatikus frissítésekkel.',
			macos: 'Az alkalmazást az Apple még nem hitelesítette. Telepítés után egyszer futtasd a Terminálban:',
			linux: 'A disztribúciód csomagjaiból származó mpv kell hozzá.',
			linuxDeb: 'Az mpv-vel együtt települ:',
			android: 'Ha az Android rákérdez, engedélyezd az alkalmazások telepítését ebből a forrásból.',
			androidtv: 'Telepítsd a Downloader alkalmazással vagy ADB-n keresztül:',
			ios: 'Aláíratlan build — telepítsd AltStore-ral vagy Sideloadlyvel a saját Apple ID-ddel.',
			appletv: 'Aláíratlan build — telepítsd Sideloadlyvel vagy Xcode-dal.',
			webos: 'Telepítés fejlesztői módban lévő tévére:',
			tizen: 'Samsung-tanúsítvánnyal aláírva; csak a tanúsítványban szereplő tévékre telepíthető, Tizen Studióval:'
		}
	},
	server: {
		title: 'A szerver',
		lead: 'Az alkalmazások az otthonodban futó Kinovna-szerverhez csatlakoznak. A könyvtárat, az API-t és a webes alkalmazást egyetlen folyamat szolgálja ki — ingyenesen, nyílt forráskóddal, AGPL-3.0 licenc alatt.',
		os: 'Linux systemd-vel',
		osNote: 'telepítőszkriptek Rocky Linux 9-hez és RHEL 9-hez',
		db: 'MariaDB 10.11 vagy újabb',
		dbNote: 'a migrációk minden indításkor lefutnak',
		media: 'ffmpeg 7 és MediaInfo',
		mediaNote: 'a fájlok elemzéséhez és a hang átalakításához',
		port: '8096-os port',
		portNote: 'webes alkalmazás és API, reverse proxy mögött is működik',
		storage: 'Helyi lemezek és NFS',
		storageNote: 'tetszőleges számú tároló, csak olvasható vagy írható',
		install: 'Telepítés Rocky Linux 9-re',
		installLead: 'A szervert forráskódból kell lefordítani azon a gépen, ahol futni fog. Négy parancs egy sudo-jogú felhasználóval:',
		steps: {
			source: 'Töltsd le a forráskódot',
			deps: 'Telepítsd a MariaDB-t, az ffmpeget, a MediaInfót, a Node.js-t és a pnpm-et',
			depsNote: 'A Rustot a rustup.rs oldalról telepítheted.',
			build: 'Fordítsd le a webes alkalmazást és a szervert',
			service: 'Hozd létre az adatbázist, a konfigurációt és a systemd-szolgáltatást',
			serviceNote: 'Ezután nyisd meg böngészőben a 8096-os portot, a beállítási varázsló végigvezet.'
		},
		guide: 'Telepítési útmutató',
		code: 'Forráskód',
		other: 'Más disztribúciókat és a frissítést a telepítési útmutató írja le.',
		license: 'Szerver és alkalmazások: AGPL-3.0 · SDK és bővítmények: MIT'
	},
	footer: {
		tagline: 'Saját médiaszerver filmekhez és sorozatokhoz.',
		project: 'Projekt',
		serverCode: 'A szerver forráskódja',
		appsCode: 'Az alkalmazások forráskódja',
		releases: 'Kiadások',
		plugins: 'Bővítménykatalógus',
		sdk: 'Bővítmény-SDK',
		github: 'GitHub',
		privacy: "Adatvédelem",
		languages: 'Nyelvek',
		posters: 'A képernyőképeken látható filmplakátok közkincsek, a Wikimedia Commonsból származnak.'
	},
	privacy: {
		title: "Adatvédelmi irányelvek",
		updated: "Utolsó frissítés",
		intro: "Ezek az irányelvek a Kinovna alkalmazásokra (Android, Android TV / Google TV, asztali gép, okostévék, iPhone, iPad és Apple TV) és a kinovna.com webhelyre vonatkoznak.",
		sections: [
			{ title: "Röviden", body: ["A Kinovna alkalmazások egy Kinovna szerver kliensei, amelyet Ön vagy valaki, akiben megbízik, saját maga üzemeltet. Az alkalmazások az adatait csak arra a szerverre küldik, amelyhez csatlakoztatja őket. A Kinovna projekt nem üzemeltet olyan szolgáltatást, amely megkapná az adatait.", "Az alkalmazások nem tartalmaznak hirdetést, analitikát, követést vagy összeomlás-jelentést, és nem adják el és nem osztják meg az adatait."] },
			{ title: "Milyen adatokat kezelnek az alkalmazások", body: ["A szerver címét, a felhasználónevet és a jelszót (csak bejelentkezéskor kerül az Ön szerverére; utána az alkalmazás egy hozzáférési tokent tárol titkosítva az eszközön).", "Profilok, beállítások, lejátszási pozíciók és megtekintési előzmények: az Ön szerverén tárolódnak, hogy egy másik eszközön folytathassa.", "Az offline megtekintéshez letöltött videók az alkalmazás tárhelyén maradnak az eszközén."] },
			{ title: "Ki fér hozzá", body: ["Az adatai azon a Kinovna szerveren vannak, amelyhez csatlakozik, és annak rendszergazdája fér hozzájuk. A Kinovna fejlesztői nem férnek hozzájuk. Beállítástól függően a szerver filminformációkat és képeket tölthet le online adatbázisokból; ezt a szerver végzi, nem az alkalmazások."] },
			{ title: "Harmadik féltől származó szolgáltatások", body: ["Chromecast: átküldéskor a Cast eszköz és a Google megkapja a stream címét és a lejátszott cím nevét. A Google adatvédelmi irányelvei érvényesek.", "Android TV / Google TV: az elkezdett címek bekerülnek a tévé „Megtekintés folytatása” rendszersorába.", "Az asztali alkalmazás a GitHubon keres új verziókat. Az alkalmazásboltok (Google Play, Microsoft Store és mások) saját irányelveik szerint kezelik az adatokat."] },
			{ title: "Engedélyek", body: ["Internet és hálózati állapot (kapcsolódás a szerverhez), értesítések és előtérben futó szolgáltatások (háttérlejátszás és letöltések), tévén a rendszer csatornaszolgáltatója (a „Megtekintés folytatása” sor). Nincs helymeghatározás, névjegyek, kamera vagy mikrofon."] },
			{ title: "Biztonság", body: ["Az internetről elérhető szervereknél használjon HTTPS-t. A titkosítatlan HTTP engedélyezett, hogy az alkalmazások otthoni hálózaton lévő szerverekhez is csatlakozhassanak."] },
			{ title: "Az adatok törlése", body: ["Az alkalmazás eltávolításakor minden törlődik, amit az eszközön tárolt. A szerveren lévő fiókját, előzményeit és beállításait a szerver rendszergazdája törölheti."] },
			{ title: "Gyermekek", body: ["A Kinovna nem 13 év alatti gyermekeknek készült, és tudatosan nem gyűjt róluk adatot."] },
			{ title: "A kinovna.com webhely", body: ["A webhely nem használ sütiket és analitikát. A böngésző csak a választott nyelvet jegyzi meg (helyi tárhely). A tárhely- és CDN-szolgáltató technikai adatokat, például IP-címeket kezel a webhely kiszolgálásához és a támadások elleni védelemhez."] },
			{ title: "Változások és kapcsolat", body: ["Az esetleges változásokat ezen az oldalon tesszük közzé a frissítés dátumával. Adatvédelmi kérdések: github.com/Kinovna."] }
		]
	}
};

export default hu;
