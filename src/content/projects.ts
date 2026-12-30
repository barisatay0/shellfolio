import type { Project } from "./types";

import vellroomLogo from "../assets/vellroom/logo.png";
import vellroomCover from "../assets/vellroom/cover.png";
import courierCover from "../assets/mersin-courier/cover.webp";
import courierRide from "../assets/mersin-courier/ride.webp";
import courierSea from "../assets/mersin-courier/seafront.webp";
import courierCafe from "../assets/mersin-courier/cafe.webp";
import courierMarina from "../assets/mersin-courier/marina.webp";
import hearthLogo from "../assets/hearth/logo.png";
import hearthCover from "../assets/hearth/cover.webp";
import hearthEnergy from "../assets/hearth/energy.webp";
import hearthRoom from "../assets/hearth/room.webp";
import hearthDevices from "../assets/hearth/devices.webp";
import skipLogo from "../assets/skiplazier/logo.png";
import skipCover from "../assets/skiplazier/cover.webp";
import officeCover from "../assets/ai-office-tycoon/cover.webp";
import officeGarage from "../assets/ai-office-tycoon/garage.webp";
import officeLab from "../assets/ai-office-tycoon/lab.webp";
import officeMarket from "../assets/ai-office-tycoon/market.webp";
import officeMoney from "../assets/ai-office-tycoon/money.webp";
import bedestLogo from "../assets/bedest/logo.png";
import bedestCover from "../assets/bedest/cover.png";
import lockstepCover from "../assets/godot-lockstep-mcp/cover.png";
import lockstepDemo from "../assets/godot-lockstep-mcp/demo.mp4?url";
import bagentsLogo from "../assets/bagents/logo.png";
import typenvimLogo from "../assets/typenvim/logo.png";
import typenvimStart from "../assets/typenvim/1.png";
import typenvimSearch from "../assets/typenvim/2.png";
import typenvimCode from "../assets/typenvim/3.png";
import shellfolioLogo from "../assets/shellfolio/logo.png";
import shellfolioCover from "../assets/shellfolio/cover.png";

/** In the order they are shown: the first one is featured on the home page. */
export const projects: Project[] = [
  {
    slug: "vellroom",
    name: "Vellroom",
    tagline: {
      en: "listen to music together, in sync",
      tr: "birlikte, aynı anda müzik dinleyin",
    },
    logo: vellroomLogo,
    summary: {
      en: "Listen to music together, in sync, on every device. Paste a link, share the room, and everyone hears the same moment.",
      tr: "Her cihazda aynı anda, birlikte müzik dinleyin. Bir bağlantı yapıştırın, odayı paylaşın; herkes şarkının aynı anını duysun.",
    },
    story: [
      {
        en: "Vellroom turns a link into a shared listening room. Paste a song or playlist from YouTube, SoundCloud or Audius, a podcast or an audio file, send the room link, and phones and laptops play as one, across the table or across the country.",
        tr: "Vellroom bir bağlantıyı ortak bir dinleme odasına çevirir. YouTube, SoundCloud veya Audius'tan bir şarkı ya da çalma listesi, bir podcast veya ses dosyası yapıştırıp oda bağlantısını gönderin; telefonlar ve bilgisayarlar aynı masada da farklı şehirlerde de tek bir hoparlör gibi çalar.",
      },
      {
        en: "It is free, needs no account and is live at vellroom.com, with desktop apps for Windows, macOS and Linux.",
        tr: "Ücretsizdir, hesap gerektirmez. vellroom.com adresinde yayında; Windows, macOS ve Linux için masaüstü uygulamaları da var.",
      },
    ],
    highlights: [
      {
        title: { en: "Everyone in step", tr: "Herkes aynı anda" },
        text: {
          en: "Up to 50 devices in a room play the same song at the same moment.",
          tr: "Bir odada 50 cihaza kadar aynı şarkı aynı anda çalar.",
        },
      },
      {
        title: { en: "Music that moves with you", tr: "Sizinle gelen müzik" },
        text: {
          en: "Walk into another room and carry on from the exact moment on another device.",
          tr: "Başka bir odaya geçin, başka bir cihazda tam kaldığınız andan devam edin.",
        },
      },
      {
        title: { en: "Live audio", tr: "Canlı ses" },
        text: {
          en: "Share the sound of a browser tab or the whole computer with the room.",
          tr: "Bir tarayıcı sekmesinin ya da tüm bilgisayarın sesini odayla paylaşın.",
        },
      },
      {
        title: { en: "Private by default", tr: "Varsayılan olarak gizli" },
        text: {
          en: "Rooms are unlisted, can be locked with a passcode, and there are no ads or tracking cookies.",
          tr: "Odalar listelenmez, parolayla kilitlenebilir; reklam ve izleme çerezi yoktur.",
        },
      },
      {
        title: { en: "Twelve languages", tr: "On iki dil" },
        text: {
          en: "Including Turkish, Japanese, Hindi and right-to-left Arabic.",
          tr: "Türkçe, Japonca, Hintçe ve sağdan sola yazılan Arapça dahil.",
        },
      },
    ],
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "WebSocket",
      "Electron",
      "Tailwind CSS",
    ],
    status: "alpha",
    source: "closed",
    free: true,
    updates: "active",
    since: 2026,
    platforms: {
      en: "Web, Windows, macOS, Linux",
      tr: "Web, Windows, macOS, Linux",
    },
    appCategory: "MultimediaApplication",
    links: { site: "https://vellroom.com" },
    cover: {
      src: vellroomCover,
      alt: {
        en: "Vellroom: Listen together. Pick up anywhere. Two smiling arch-shaped characters stand side by side.",
        tr: "Vellroom: Listen together. Pick up anywhere. Yan yana duran, gülümseyen iki kemer biçimli karakter.",
      },
    },
  },
  {
    slug: "mersin-courier",
    name: "Mersin Courier",
    tagline: {
      en: "a courier life sim set in Mersin",
      tr: "Mersin'de geçen bir kurye oyunu",
    },
    icon: "gamepad",
    summary: {
      en: "A first-person courier and life sim on the real streets of Mersin, Türkiye. You start in debt, on a borrowed scooter.",
      tr: "Mersin'in gerçek sokaklarında geçen, birinci şahıs bakış açılı bir kurye ve yaşam simülasyonu. Borçla ve şirketin scooter'ıyla başlıyorsunuz.",
    },
    story: [
      {
        en: "You are broke and back in Mersin. A courier app gives you a scooter, a phone clamped to the handlebar and a city by the sea. Pick up the order, find the door, ring the intercom, and pay your debts one delivery at a time.",
        tr: "Paranız yok ve Mersin'e geri döndünüz. Bir kurye uygulaması size bir scooter, gidona takılı bir telefon ve deniz kenarında bir şehir veriyor. Siparişi alın, kapıyı bulun, zile basın ve borçlarınızı teslimat teslimat kapatın.",
      },
      {
        en: "The city is my own, so it had to feel right: the palms along the coast road, the marina, the evening light. The streets come from OpenStreetMap and are streamed in around the player as they ride.",
        tr: "Burası benim şehrim; Mersin'i bilen biri baktığında tanımalıydı: sahil yolundaki palmiyeler, marina, akşam ışığı. Sokaklar OpenStreetMap'ten geliyor ve siz sürdükçe çevrenizde yükleniyor.",
      },
    ],
    highlights: [
      {
        title: { en: "Real streets", tr: "Gerçek sokaklar" },
        text: {
          en: "The phone's navigation follows the city's real road network, one-way streets and turn restrictions included.",
          tr: "Telefondaki navigasyon şehrin gerçek yol ağını izler; tek yönler ve dönüş yasakları dahil.",
        },
      },
      {
        title: {
          en: "Traffic with a daily rhythm",
          tr: "Günün ritmine uyan trafik",
        },
        text: {
          en: "Taxis, dolmuş minibuses and buses follow a 24-hour density curve, and react to you.",
          tr: "Taksiler, dolmuşlar ve otobüsler 24 saatlik bir yoğunluk eğrisini izler ve size tepki verir.",
        },
      },
      {
        title: {
          en: "Day, night and four seasons",
          tr: "Gece, gündüz ve dört mevsim",
        },
        text: {
          en: "Rain wets the road and your visor, and the season changes what people order.",
          tr: "Yağmur yolu ve vizörünüzü ıslatır, mevsim insanların ne sipariş ettiğini değiştirir.",
        },
      },
      {
        title: {
          en: "A phone you really use",
          tr: "Gerçekten kullandığınız telefon",
        },
        text: {
          en: "Orders, map, bank, messages, music, the motorcycle dealer and your next flat all live on it.",
          tr: "Siparişler, harita, banka, mesajlar, müzik, motosiklet galerisi ve bir sonraki eviniz hep onun içinde.",
        },
      },
    ],
    stack: ["Godot", "GDScript", "Python", "OpenStreetMap"],
    status: "building",
    source: "closed",
    commercial: true,
    updates: "active",
    since: 2026,
    platforms: {
      en: "Planned for PC, Android and iOS",
      tr: "Hedef: PC, Android ve iOS",
    },
    appCategory: "GameApplication",
    links: {},
    cover: {
      src: courierCover,
      alt: {
        en: "A courier in a red helmet on a yellow motorcycle, riding past the palms of Mersin",
        tr: "Sarı bir motosiklette kırmızı kasklı bir kurye, Mersin'in palmiyeleri önünden geçiyor",
      },
    },
    screens: [
      {
        src: courierRide,
        alt: {
          en: "Riding a palm-lined boulevard in the evening sun, with the route on the small map",
          tr: "Akşam güneşinde palmiyeli bulvarda sürüş; rota küçük haritada",
        },
      },
      {
        src: courierSea,
        alt: {
          en: "The seafront at sunset, with its cycle lane and running track",
          tr: "Gün batımında sahil, bisiklet yolu ve koşu parkuru",
        },
      },
      {
        src: courierMarina,
        alt: {
          en: "Mersin Marina from above, with rows of boats",
          tr: "Yukarıdan Mersin Marina ve sıra sıra tekneler",
        },
      },
      {
        src: courierCafe,
        alt: {
          en: "People at the tables of a seaside café",
          tr: "Sahildeki bir kafenin masalarında oturanlar",
        },
      },
    ],
    note: {
      en: "Screenshots from the current build. Map data © OpenStreetMap contributors.",
      tr: "Görüntüler oyunun şu anki sürümünden. Harita verisi © OpenStreetMap katkıcıları.",
    },
  },
  {
    slug: "bedest",
    name: "Bedest",
    tagline: {
      en: "a multi-tenant SaaS backend on Bun",
      tr: "Bun ile çok kiracılı SaaS backend'i",
    },
    logo: bedestLogo,
    summary: {
      en: "An open-source, strictly typed backend foundation for multi-tenant B2B SaaS, on Bun, Elysia, Drizzle and PostgreSQL.",
      tr: "Çok kiracılı B2B SaaS için açık kaynak, tam tip güvenli backend temeli: Bun, Elysia, Drizzle ve PostgreSQL.",
    },
    story: [
      {
        en: "Every B2B product needs the same hard parts before its first real feature: tenants that can't see each other's data, sessions, roles, audit logs, storage. Bedest has them from day one, with no “any” in the code and validation on every input.",
        tr: "Her B2B ürünün ilk gerçek özelliğinden önce aynı zor parçalara ihtiyacı var: birbirinin verisini göremeyen kiracılar, oturumlar, roller, denetim kayıtları, dosya depolama. Bedest bunları ilk günden verir; kodda “any” yoktur ve her girdi doğrulanır.",
      },
      {
        en: "It grew into a small family: Bedest for SaaS, Bedest Lite for single-tenant apps, and the shared package bedest-core, all documented at bedest.info.",
        tr: "Zamanla küçük bir aileye dönüştü: SaaS için Bedest, tek kiracılı uygulamalar için Bedest Lite ve ortak bedest-core paketi. Hepsinin belgeleri bedest.info adresinde.",
      },
    ],
    highlights: [
      {
        title: { en: "Isolation in the database", tr: "Veritabanında yalıtım" },
        text: {
          en: "PostgreSQL row-level security guards every tenant table, and is forced even for the owner.",
          tr: "Her kiracı tablosunu PostgreSQL satır düzeyi güvenliği korur; tablo sahibi için bile zorunludur.",
        },
      },
      {
        title: { en: "Sessions done properly", tr: "Sağlam oturumlar" },
        text: {
          en: "Refresh-token rotation with reuse detection, revocation, account lockout and invitations.",
          tr: "Yeniden kullanımı fark eden refresh token rotasyonu, oturum iptali, hesap kilitleme ve davetler.",
        },
      },
      {
        title: {
          en: "An audit trail that stays",
          tr: "Silinemeyen denetim kaydı",
        },
        text: {
          en: "Append-only: the database itself refuses updates and deletes.",
          tr: "Yalnızca ekleme yapılır; güncelleme ve silmeyi veritabanının kendisi reddeder.",
        },
      },
      {
        title: {
          en: "Real time across nodes",
          tr: "Sunucular arası anlık bildirim",
        },
        text: {
          en: "WebSocket notifications per user or tenant, fanned out through Redis.",
          tr: "Kullanıcı veya kiracı bazında WebSocket bildirimleri, Redis ile tüm sunuculara dağıtılır.",
        },
      },
    ],
    stack: [
      "TypeScript",
      "Bun",
      "Elysia",
      "Drizzle",
      "PostgreSQL",
      "Redis",
      "WebSocket",
      "Docker",
    ],
    status: "live",
    source: "open",
    free: true,
    updates: "occasional",
    since: 2026,
    license: "MIT",
    links: {
      docs: "https://www.bedest.info",
      source: "https://github.com/bedest-hq/bedest",
    },
    cover: {
      src: bedestCover,
      alt: {
        en: "Bedest documentation home page with its flaming logo",
        tr: "Alevli logosuyla Bedest belgelerinin ana sayfası",
      },
    },
  },
  {
    slug: "hearth",
    name: "Hearth",
    tagline: {
      en: "a smart home that stays at home",
      tr: "buluta bağlı olmayan akıllı ev",
    },
    logo: hearthLogo,
    summary: {
      en: "A self-hosted smart home: lights, energy, climate, presence and music in one app, and I built the firmware, the server and the app myself.",
      tr: "Kendi sunucunuzda çalışan akıllı ev: ışıklar, enerji, iklim, varlık algılama ve müzik tek uygulamada. Cihaz yazılımını, sunucuyu ve uygulamayı kendim geliştirdim.",
    },
    story: [
      {
        en: "Hearth runs a home from one place, and it runs in that home. ESP32 nodes talk to a Go server over encrypted MQTT, and the app works in the browser, on the phone and as a desktop app. Only the optional assistant needs the internet.",
        tr: "Hearth bir evi tek yerden, evin kendi içinden yönetir. ESP32 cihazları Go ile yazılmış sunucuyla şifreli MQTT üzerinden konuşur; uygulama tarayıcıda, telefonda ve masaüstünde çalışır. İnternete yalnızca isteğe bağlı asistan ihtiyaç duyar.",
      },
      {
        en: "It never pretends. A command only records what you want; the light shows as on once the light itself says so.",
        tr: "Olmayan bir şeyi olmuş gibi göstermez. Komut yalnızca isteğinizi kaydeder; ışık, ancak kendisi bildirdiğinde açık görünür.",
      },
    ],
    highlights: [
      {
        title: { en: "Safety without a network", tr: "Ağ olmadan güvenlik" },
        text: {
          en: "Nodes protect themselves against overcurrent and overheating, even when the server is gone.",
          tr: "Cihazlar sunucu kapalıyken bile kendilerini aşırı akıma ve ısınmaya karşı korur.",
        },
      },
      {
        title: { en: "Nothing gets lost", tr: "Hiçbir şey kaybolmaz" },
        text: {
          en: "Devices keep important messages in flash and repeat them until the server confirms.",
          tr: "Cihazlar önemli mesajları kalıcı belleğe yazar ve sunucu onaylayana kadar yineler.",
        },
      },
      {
        title: { en: "Music that follows you", tr: "Sizi izleyen müzik" },
        text: {
          en: "Walk to another room and the music moves with you, through Spotify Connect or Snapcast.",
          tr: "Başka bir odaya geçin, müzik Spotify Connect veya Snapcast ile sizinle gelsin.",
        },
      },
      {
        title: { en: "An assistant that acts", tr: "İş yapan asistan" },
        text: {
          en: "“Play something calm in the kitchen” works, and so does asking what you used today.",
          tr: "“Mutfakta sakin bir şey çal” diyebilir, bugün ne kadar elektrik harcadığınızı sorabilirsiniz.",
        },
      },
    ],
    stack: [
      "Go",
      "Svelte",
      "TypeScript",
      "Python",
      "Tauri",
      "PostgreSQL",
      "TimescaleDB",
      "Mosquitto",
      "WebSocket",
      "ESP32",
      "Claude",
      "Docker",
    ],
    status: "finished",
    source: "private",
    updates: "occasional",
    since: 2026,
    platforms: {
      en: "Own server, web, desktop, ESP32",
      tr: "Kendi sunucunuz, web, masaüstü, ESP32",
    },
    appCategory: "LifestyleApplication",
    links: {},
    cover: {
      src: hearthCover,
      alt: {
        en: "Hearth home screen with scenes, music, live power use and rooms",
        tr: "Senaryolar, müzik, anlık güç kullanımı ve odalarla Hearth ana ekranı",
      },
    },
    screens: [
      {
        src: hearthEnergy,
        alt: {
          en: "Energy page with today's use, the month's forecast and a 24-hour chart",
          tr: "Günlük kullanım, aylık tahmin ve 24 saatlik grafikle enerji sayfası",
        },
      },
      {
        src: hearthRoom,
        alt: {
          en: "A room with its lights and brightness sliders",
          tr: "Işıkları ve parlaklık ayarlarıyla bir oda",
        },
      },
      {
        src: hearthDevices,
        alt: {
          en: "The list of rooms and devices",
          tr: "Oda ve cihaz listesi",
        },
      },
    ],
    note: {
      en: "The screenshots show sample data, not a real home.",
      tr: "Görüntülerde gerçek bir ev değil, örnek veriler var.",
    },
  },
  {
    slug: "godot-lockstep-mcp",
    name: "godot-lockstep-mcp",
    tagline: { en: "AI agents play Godot", tr: "Godot oynayan ajanlar" },
    summary: {
      en: "An MCP server that lets an AI agent build, play and test Godot games. The game stands still while the agent thinks.",
      tr: "Bir yapay zeka ajanının Godot oyunları yapmasını, oynamasını ve test etmesini sağlayan MCP sunucusu. Ajan düşünürken oyun durur.",
    },
    story: [
      {
        en: "An agent needs seconds between two actions. In a game that keeps running, the car is in the wall by then. Here the agent says “hold the throttle until the speed is above 30”, the game advances exactly that many frames, and freezes again.",
        tr: "Bir ajan iki hareket arasında saniyelere ihtiyaç duyar. Oyun akmaya devam ederse araba o sırada çoktan duvara girmiştir. Burada ajan “hız 30'u geçene kadar gaza bas” der, oyun tam o kadar kare ilerler ve yeniden donar.",
      },
      {
        en: "Whatever the agent played can be saved as a test and repeated without an agent. It needs no addon in the game and no dependency beyond Python's standard library.",
        tr: "Ajanın oynadığı her şey test olarak kaydedilip ajansız tekrarlanabilir. Oyuna eklenti kurulmaz, Python standart kütüphanesi dışında bağımlılık yoktur.",
      },
    ],
    highlights: [
      {
        title: { en: "Frozen between calls", tr: "Çağrılar arasında donar" },
        text: {
          en: "One frame is one physics tick, and time passes only when a tool asks for it.",
          tr: "Bir kare bir fizik adımıdır; zaman yalnızca bir araç istediğinde ilerler.",
        },
      },
      {
        title: {
          en: "From an empty folder to a build",
          tr: "Boş klasörden oyuna",
        },
        text: {
          en: "Creates the project, builds scenes in Godot itself, checks every file and exports the game.",
          tr: "Projeyi oluşturur, sahneleri Godot'nun içinde kurar, her dosyayı denetler ve oyunu dışa aktarır.",
        },
      },
      {
        title: {
          en: "Errors come with the answer",
          tr: "Hatalar yanıtla gelir",
        },
        text: {
          en: "Every reply lists new script errors with file, line and backtrace.",
          tr: "Her yanıt yeni betik hatalarını dosya, satır ve çağrı iziyle listeler.",
        },
      },
      {
        title: { en: "Tested on three systems", tr: "Üç sistemde test edilir" },
        text: {
          en: "Every change plays a real game on Linux, Windows and macOS.",
          tr: "Her değişiklik Linux, Windows ve macOS'ta gerçek bir oyun oynanarak sınanır.",
        },
      },
    ],
    stack: ["Python", "GDScript", "MCP", "AI agents", "GitHub Actions"],
    status: "live",
    source: "open",
    free: true,
    updates: "occasional",
    since: 2026,
    license: "MIT",
    platforms: { en: "Linux, Windows, macOS", tr: "Linux, Windows, macOS" },
    links: { source: "https://github.com/barisatay0/godot-lockstep-mcp" },
    cover: {
      src: lockstepCover,
      alt: {
        en: "A small red car in a 3D parking game, with the agent's command and the game's answer below",
        tr: "3B park oyununda küçük kırmızı bir araba; altında ajanın komutu ve oyunun yanıtı",
      },
    },
    video: {
      src: lockstepDemo,
      date: "2026-12-28",
      label: {
        en: "An agent types a name, drives a car into a parking bay, checks the result and saves it as a test. No sound.",
        tr: "Ajan bir isim yazar, arabayı park yerine sürer, sonucu denetler ve test olarak kaydeder. Videoda ses yok.",
      },
    },
  },
  {
    slug: "skiplazier",
    name: "SkipLazier",
    tagline: {
      en: "skip the parts you don't want to watch",
      tr: "izlemek istemediğiniz yerleri atlayın",
    },
    logo: skipLogo,
    summary: {
      en: "An open-source Chrome and Firefox extension that skips intros, recaps, sponsors and sensitive scenes on YouTube, Netflix and more.",
      tr: "YouTube, Netflix ve diğer sitelerde jenerikleri, özetleri, sponsorları ve hassas sahneleri atlayan açık kaynak Chrome ve Firefox eklentisi.",
    },
    story: [
      {
        en: "Every category gets its own action: skip it, ask first, play at 2×, mute, hide the picture or turn it off. SkipLazier works on YouTube, Netflix, Prime Video, Disney+, Crunchyroll, HBO Max, Paramount+, Twitch VODs and most HTML5 players, combining SponsorBlock data, YouTube chapters, the site's own skip buttons and parts you mark yourself.",
        tr: "Her kategori için kendi işlemini seçersiniz: atla, önce sor, 2× hızda oynat, sesini kapat, görüntüyü gizle veya kapat. SkipLazier; YouTube, Netflix, Prime Video, Disney+, Crunchyroll, HBO Max, Paramount+, Twitch VOD'ları ve çoğu HTML5 oynatıcıda çalışır. SponsorBlock verilerini, YouTube bölümlerini, sitenin kendi atlama düğmelerini ve sizin işaretlediğiniz yerleri birleştirir.",
      },
      {
        en: "If nobody has marked a video yet, an AI model of your choice can read its transcript (with a monthly cap you control, excluding local models) or inspect up to 24 frames when you scan manually with a vision model. There is no account and no server of mine in between.",
        tr: "Bir videoyu henüz kimse işaretlemediyse seçtiğiniz bir yapay zeka modeli altyazısını okuyabilir (yerel modeller hariç aylık limitiyle) veya görsel destekli bir modelle elle taradığınızda videodan 24 kareye kadar inceleyebilir. Hesap yoktur, arada bana ait bir sunucu da yoktur.",
      },
      {
        en: "It is free, open source under GPL-3.0, and available in English and Turkish with 15 themes, time-saved statistics and import/export. There is no store listing yet, so you can download it from GitHub and load the built dist/chrome or dist/firefox folder directly without building.",
        tr: "Ücretsizdir, GPL-3.0 lisansıyla açık kaynaktır; İngilizce ve Türkçe arayüz, 15 tema, kazanılan zaman istatistikleri ve içe/dışa aktarma sunar. Henüz mağaza kaydı yoktur; GitHub'dan indirip derleme yapmadan doğrudan dist/chrome veya dist/firefox klasörünü yükleyebilirsiniz.",
      },
    ],
    highlights: [
      {
        title: { en: "Always one key from undo", tr: "Tek tuşla geri alın" },
        text: {
          en: "Press U and the part comes back; it is offered next time instead of skipped. Shift+S or ] accepts an offer.",
          tr: "U tuşuna basın, bölüm geri gelsin; bir dahaki sefere atlanmaz, sorulur. Shift+S veya ] ile öneriyi onaylayın.",
        },
      },
      {
        title: { en: "Mark while you watch", tr: "İzlerken işaretleyin" },
        text: {
          en: "Shift+A where a part starts, Shift+A where it ends, pick a category and it is saved to your timeline.",
          tr: "Bölüm başlarken Shift+A, biterken Shift+A; kategori seçin ve zaman çizelgenize kaydedilsin.",
        },
      },
      {
        title: { en: "Your model, your key", tr: "Kendi modeliniz" },
        text: {
          en: "Gemini, Groq, Claude, OpenAI, or a local server like Ollama or LM Studio that costs nothing per scan.",
          tr: "Gemini, Groq, Claude, OpenAI ya da tarama başına ücreti olmayan Ollama veya LM Studio gibi yerel bir sunucu.",
        },
      },
      {
        title: { en: "Rules per channel", tr: "Kanala özel kurallar" },
        text: {
          en: "Never skip on a channel you want to support, or always skip its first or last seconds.",
          tr: "Desteklemek istediğiniz kanalda hiç atlamayın ya da ilk veya son saniyelerini hep atlayın.",
        },
      },
      {
        title: { en: "Share and subscribe", tr: "Paylaşın ve abone olun" },
        text: {
          en: "Copy a share code for one video, or subscribe to a published JSON list that refreshes once a day.",
          tr: "Tek bir video için paylaşım kodu kopyalayın ya da günde bir yenilenen paylaşılmış bir JSON listesine abone olun.",
        },
      },
      {
        title: { en: "Native skip buttons", tr: "Sitenin kendi düğmeleri" },
        text: {
          en: "Automatically clicks Skip intro, recaps and optionally Next episode across supported streaming sites.",
          tr: "Desteklenen platformlarda Jeneriği atla, özet ve isterseniz Sonraki bölüm düğmelerine otomatik tıklar.",
        },
      },
    ],
    stack: ["JavaScript", "Claude", "Playwright"],
    status: "live",
    source: "open",
    free: true,
    updates: "occasional",
    since: 2026,
    license: "GPL-3.0",
    platforms: {
      en: "Chrome, Edge, Brave, Firefox",
      tr: "Chrome, Edge, Brave, Firefox",
    },
    appCategory: "BrowserApplication",
    links: { source: "https://github.com/barisatay0/skiplazier" },
    cover: {
      src: skipCover,
      alt: {
        en: "The SkipLazier popup: a timeline of the parts in a video, and what to do with each category",
        tr: "SkipLazier penceresi: videodaki bölümlerin zaman çizgisi ve her kategori için yapılacak işlem",
      },
    },
  },
  {
    slug: "ai-office-tycoon",
    name: "AI Office Tycoon",
    tagline: {
      en: "a tycoon game about an AI lab",
      tr: "yapay zeka şirketi kurma oyunu",
    },
    icon: "gamepad",
    summary: {
      en: "An open-source pixel-art browser tycoon game: start in a garage with three AI agents, train your own model and overtake four rival labs.",
      tr: "Tarayıcıda çalışan açık kaynak piksel işletme oyunu: garajda üç yapay zeka ajanıyla başlayın, modelinizi eğitin ve dört rakibi geçin.",
    },
    story: [
      {
        en: "Tickets come in, and your agents plan, code, review and verify them automatically—each role excels at different stages. Rush and bugs pile up; three failed builds in a row burn an agent out, while clean streaks raise your pay. Every agent gets a model (Nano, Standard, Frontier, or your own) and standing instructions trading off speed, bugs, energy and token cost.",
        tr: "İşler gelir; ajanlarınız otomatik olarak planlar, kodlar, inceler ve doğrular—her rol farklı aşamalarda daha hızlıdır. Acele ederseniz hatalar birikir, art arda üç başarısız derleme bir ajanı tüketir; temiz teslimat serileri ise gelirinizi artırır. Her ajana hız, hata, enerji ve token maliyetini dengeleyen bir model (Nano, Standard, Frontier veya kendi modeliniz) ve kalıcı talimatlar verirsiniz.",
      },
      {
        en: "Every night brings salaries, token bills and power costs, and three nights in debt end the game—unless you take investor funding for a permanent revenue share. Research 15 projects in three branches, click thought bubbles over agents for research or morale, buy GPUs, and move from a garage with 4 desks to a campus with 18.",
        tr: "Her gece maaşlar, token ve elektrik faturaları kesilir; art arda üç gece borçta kalırsanız oyun biter—gelirden kalıcı pay karşılığı yatırımcı almadığınız sürece. Üç dalda 15 araştırma açın, araştırma veya moral için ajanların düşünce balonlarına tıklayın, ekran kartları alın ve 4 masalı garajdan 18 masalı kampüse geçin.",
      },
      {
        en: "Everything runs locally in the browser with no server, no account, no API key and no real AI behind it, saving progress to local storage. The source is public on GitHub and builds to a static site you can run with npm ci && npm run dev.",
        tr: "Her şey sunucu, hesap, API anahtarı ve gerçek bir yapay zeka olmadan tamamen tarayıcıda çalışır; ilerleme tarayıcının yerel depolamasına kaydedilir. Kaynak kodu GitHub'da açıktır; npm ci && npm run dev ile yerel olarak çalıştırılabilir veya statik site olarak derlenebilir.",
      },
    ],
    highlights: [
      {
        title: { en: "Six chapters", tr: "Altı bölüm" },
        text: {
          en: "From a 4-desk garage to an 18-desk campus and Project Singularity, with 14 awards, three difficulties and a final grade.",
          tr: "4 masalı garajdan 18 masalı kampüse ve Project Singularity'ye; 14 ödül, üç zorluk seviyesi ve dönem sonu notu.",
        },
      },
      {
        title: { en: "A model of your own", tr: "Kendi modeliniz" },
        text: {
          en: "Research the Model Lab, buy GPUs and train new generations—choose strengths, testing depth and price to win subscribers.",
          tr: "Model Laboratuvarı'nı açın, GPU alın ve yeni nesiller eğitin; güçlü yanları, test derinliğini ve fiyatı belirleyip abone kazanın.",
        },
      },
      {
        title: {
          en: "Rival labs & perks",
          tr: "Rakip laboratuvarlar ve yetenekler",
        },
        text: {
          en: "Four rival labs grow and ship their own models on the market table; agents unlock perks at levels 3, 6 and 9.",
          tr: "Dört rakip laboratuvar pazar tablosunda büyüyüp kendi modellerini çıkarır; ajanlar 3, 6 ve 9. seviyede yetenek kazanır.",
        },
      },
      {
        title: {
          en: "Tested by a bot that plays",
          tr: "Oynayan bir botla test edilir",
        },
        text: {
          en: "Deterministic simulation with seeded randomness, rule tests, fuzzing and a bot that plays whole games to ensure balance.",
          tr: "Tohumlu rastgelelikle deterministik simülasyon, kural testleri ve dengeyi doğrulamak için oyunu baştan sona oynayan bir bot.",
        },
      },
    ],
    stack: ["TypeScript", "React", "Vite", "Vitest"],
    status: "finished",
    source: "open",
    free: true,
    since: 2026,
    platforms: { en: "Web browser", tr: "Web tarayıcısı" },
    appCategory: "GameApplication",
    links: { source: "https://github.com/barisatay0/ai-office-game" },
    cover: {
      src: officeCover,
      alt: {
        en: "The campus office late in the game, with agents at their desks and tickets on the left",
        tr: "Oyunun sonlarında kampüs ofisi: masalarında ajanlar, solda işler",
      },
    },
    screens: [
      {
        src: officeGarage,
        alt: { en: "The first office, in a garage", tr: "Garajdaki ilk ofis" },
      },
      {
        src: officeLab,
        alt: {
          en: "Training a new model in the lab",
          tr: "Laboratuvarda yeni bir model eğitimi",
        },
      },
      {
        src: officeMarket,
        alt: {
          en: "The market table with four rival labs",
          tr: "Dört rakip laboratuvarla pazar tablosu",
        },
      },
      {
        src: officeMoney,
        alt: {
          en: "Income and costs, day by day",
          tr: "Gün gün gelir ve gider",
        },
      },
    ],
  },
  {
    slug: "bagents",
    name: "bagents",
    tagline: {
      en: "AI agents that turn issues into PRs",
      tr: "issue'ları PR'a çeviren ajanlar",
    },
    logo: bagentsLogo,
    summary: {
      en: "A team of AI agents, orchestrated in Rust, that picks up an issue and works it through to a reviewed pull request.",
      tr: "Rust ile yönetilen bir yapay zeka ajan ekibi: bir issue'yu alır ve incelenmiş bir pull request'e kadar götürür.",
    },
    story: [
      {
        en: "bagents watches an issue tracker. A team lead agent plans the change, a developer agent edits only the files in scope, and a reviewer agent checks the diff against the plan before a pull request is opened.",
        tr: "bagents bir iş takip sistemini izler. Takım lideri ajan değişikliği planlar, geliştirici ajan yalnızca kapsamdaki dosyaları düzenler, inceleyen ajan da pull request açılmadan önce değişiklikleri planla karşılaştırır.",
      },
      {
        en: "Language models guess; builds don't. So every change runs through the project's own build or linter, and the errors go back to the developer agent until it passes.",
        tr: "Dil modelleri tahmin eder, derleyiciler etmez. Bu yüzden her değişiklik projenin kendi derleme veya lint komutundan geçer, hatalar çözülene kadar geliştirici ajana geri döner.",
      },
    ],
    highlights: [
      {
        title: { en: "Reads code as code", tr: "Kodun yapısını anlar" },
        text: {
          en: "Tree-sitter maps the repository by symbols, so agents see signatures instead of whole files.",
          tr: "Tree-sitter depoyu sembollere göre haritalar; ajanlar tüm dosyalar yerine imzaları görür.",
        },
      },
      {
        title: { en: "Works with your tools", tr: "Mevcut araçlarla çalışır" },
        text: {
          en: "GitHub, GitLab and Jira for issues; GitHub, GitLab and Forgejo for code, in any mix.",
          tr: "İşler için GitHub, GitLab ve Jira; kod için GitHub, GitLab ve Forgejo, dilediğiniz birleşimde.",
        },
      },
      {
        title: { en: "Survives messy output", tr: "Bozuk çıktıya dayanıklı" },
        text: {
          en: "Repairs cut-off JSON and applies patches despite whitespace differences.",
          tr: "Yarım kalan JSON'u onarır, boşluk farklarına rağmen yamaları uygular.",
        },
      },
    ],
    stack: ["Rust", "Tokio", "Tree-sitter", "AI agents", "Docker"],
    status: "live",
    source: "open",
    free: true,
    updates: "occasional",
    since: 2026,
    license: "MIT",
    links: { source: "https://github.com/barisatay0/bagents" },
  },
  {
    slug: "typenvim",
    name: "TypeNvim",
    tagline: {
      en: "a Neovim setup for TypeScript",
      tr: "TypeScript için Neovim yapılandırması",
    },
    logo: typenvimLogo,
    summary: {
      en: "A fast, modular Neovim setup for TypeScript and web development, with tests one keystroke away.",
      tr: "TypeScript ve web geliştirme için hızlı, modüler bir Neovim yapılandırması; testler bir tuş uzağınızda.",
    },
    story: [
      {
        en: "TypeNvim is the editor I wanted for daily TypeScript work: small, modular and built around muscle memory. Plugins install themselves on the first start.",
        tr: "TypeNvim, günlük TypeScript işleri için istediğim editör: küçük, modüler ve kas hafızasına göre kurulmuş. Eklentiler ilk açılışta kendiliğinden yüklenir.",
      },
    ],
    highlights: [
      {
        title: { en: "Tests under the cursor", tr: "İmlecin altındaki test" },
        text: {
          en: "Run the nearest test or the whole file without giving up Vim's own motions.",
          tr: "Vim'in kendi hareketlerinden vazgeçmeden en yakın testi veya tüm dosyayı çalıştırın.",
        },
      },
      {
        title: { en: "Files as text", tr: "Metin gibi dosyalar" },
        text: {
          en: "Rename, move and delete files by editing a buffer, with oil.nvim.",
          tr: "oil.nvim ile dosyaları bir metin düzenler gibi adlandırın, taşıyın, silin.",
        },
      },
      {
        title: { en: "Native LSP", tr: "Yerleşik LSP" },
        text: {
          en: "Go to definition, diagnostics and refactoring on Vim's usual keys.",
          tr: "Tanıma gitme, tanılama ve yeniden düzenleme Vim'in alışılmış tuşlarında.",
        },
      },
    ],
    stack: ["Lua", "Neovim"],
    status: "live",
    source: "open",
    free: true,
    updates: "occasional",
    since: 2025,
    links: { source: "https://github.com/barisatay0/typenvim" },
    screens: [
      {
        src: typenvimStart,
        alt: {
          en: "TypeNvim start screen with recent files",
          tr: "Son dosyaları gösteren TypeNvim açılış ekranı",
        },
      },
      {
        src: typenvimSearch,
        alt: {
          en: "Searching for a file with Telescope in TypeNvim",
          tr: "TypeNvim'de Telescope ile dosya arama",
        },
      },
      {
        src: typenvimCode,
        alt: {
          en: "Editing Lua code in TypeNvim",
          tr: "TypeNvim'de Lua kodu düzenleme",
        },
      },
    ],
  },
  {
    slug: "shellfolio",
    name: "Shellfolio",
    tagline: {
      en: "an open-source Astro portfolio",
      tr: "açık kaynak Astro portfolyo şablonu",
    },
    logo: shellfolioLogo,
    summary: {
      en: "The open-source, bilingual Astro template behind this site, with search engine data generated from one content folder.",
      tr: "Bu sitenin arkasındaki açık kaynak, iki dilli Astro şablonu. Arama motoru verileri tek bir içerik klasöründen üretilir.",
    },
    story: [
      {
        en: "You are looking at it. Shellfolio is a portfolio template for developers: fill in one folder of typed content, and it generates the pages in every language, the sitemap, the structured data and a preview image for each page.",
        tr: "Şu anda ona bakıyorsunuz. Shellfolio geliştiriciler için bir portfolyo şablonu: tiplerle tanımlı tek bir içerik klasörünü doldurursunuz; her dildeki sayfaları, site haritasını, yapısal veriyi ve her sayfanın önizleme görselini o üretir.",
      },
    ],
    highlights: [
      {
        title: {
          en: "Readable without JavaScript",
          tr: "JavaScript olmadan okunur",
        },
        text: {
          en: "Static HTML. Scripts only add search, the theme switch and the copy button.",
          tr: "Statik HTML. Betikler yalnızca aramayı, tema düğmesini ve kopyalamayı ekler.",
        },
      },
      {
        title: {
          en: "Checked before it ships",
          tr: "Yayından önce denetlenir",
        },
        text: {
          en: "One command checks types, titles, language links, structured data and every internal link.",
          tr: "Tek komut tipleri, başlıkları, dil bağlantılarını, yapısal veriyi ve tüm iç bağlantıları denetler.",
        },
      },
    ],
    stack: ["Astro", "TypeScript", "Tailwind CSS"],
    status: "live",
    source: "open",
    free: true,
    updates: "occasional",
    since: 2026,
    license: "MIT",
    links: { source: "https://github.com/barisatay0/shellfolio" },
    cover: {
      src: shellfolioCover,
      alt: { en: "This site in its dark theme", tr: "Bu sitenin koyu teması" },
    },
  },
];
