const en = {
  "nav.label": "Main",
  "nav.home": "Home",
  "nav.projects": "Projects",
  "nav.experience": "Experience",
  "nav.skills": "Skills",
  "nav.skip": "Skip to content",
  "nav.breadcrumb": "Breadcrumb",
  "nav.language": "Language",
  "nav.theme": "Switch between light and dark",

  "action.email": "Email me",
  "action.copyEmail": "Copy address",
  "action.copied": "Copied",
  "action.resume": "Résumé (PDF)",
  "action.visit": "Open {name}",
  "action.docs": "Read the docs",
  "action.ask": "Ask me about it",
  "action.source": "Source code",
  "action.details": "How it works",
  "action.newTab": "(opens in a new tab)",

  "palette.open": "Search",
  "palette.title": "Search the site",
  "palette.placeholder": "Page, project or action",
  "palette.empty": "Nothing matches that.",
  "palette.theme": "Switch light / dark",
  "palette.pages": "Page",
  "palette.projects": "Project",
  "palette.actions": "Action",

  "home.projects": "Selected projects",
  "home.allProjects": "All projects",
  "home.work": "Day job",
  "home.allWork": "Experience and education",
  "home.skills": "What I work with",
  "home.allSkills": "All skills, and where I used them",
  "home.contact": "Have something to build?",
  "home.contactText":
    "Write to me about a role, a project or one of the tools here. Turkish or English, both are fine.",

  "projects.title": "Projects",
  "projects.lead":
    "Products, games and open-source tools I built, the most interesting ones first.",
  "project.highlights": "What it does",
  "project.stack": "Built with",
  "project.facts": "At a glance",
  "project.status": "Status",
  "project.since": "Since",
  "project.license": "License",
  "project.platforms": "Runs on",
  "project.screens": "Screenshots",
  "project.next": "Next project",
  "status.live": "Live",
  "status.alpha": "Live, in alpha",
  "status.maintained": "Maintained",
  "status.building": "In development",
  "status.finished": "Finished",
  "project.private": "Private",
  "project.privateBuilding":
    "I am still building this one. The code is private and it is not out yet, so there is nothing to open for now.",
  "project.privateFinished":
    "This one is finished, but the code is private and it is not published yet.",
  "project.closed": "Closed source",

  "experience.title": "Experience",
  "experience.lead": "Where I work, what I build there and what I studied.",
  "experience.product": "What I work on",
  "experience.education": "Education",

  "skills.title": "Skills",
  "skills.lead":
    "The tools I work with. Where one appears in a project or a job on this site, it links there.",

  "notFound.title": "Page not found",
  "notFound.text":
    "Nothing lives at this address. It may have moved in the redesign.",
  "notFound.home": "Go to the home page",

  "footer.source": "Source of this site",
};

export type UiKey = keyof typeof en;

const tr: Record<UiKey, string> = {
  "nav.label": "Ana menü",
  "nav.home": "Ana sayfa",
  "nav.projects": "Projeler",
  "nav.experience": "Deneyim",
  "nav.skills": "Yetenekler",
  "nav.skip": "İçeriğe geç",
  "nav.breadcrumb": "Sayfa yolu",
  "nav.language": "Dil",
  "nav.theme": "Açık ve koyu tema arasında geç",

  "action.email": "E-posta gönder",
  "action.copyEmail": "Adresi kopyala",
  "action.copied": "Kopyalandı",
  "action.resume": "Özgeçmiş (PDF)",
  "action.visit": "{name} sitesini aç",
  "action.docs": "Belgeleri oku",
  "action.ask": "Bana sorun",
  "action.source": "Kaynak kod",
  "action.details": "Nasıl çalışıyor",
  "action.newTab": "(yeni sekmede açılır)",

  "palette.open": "Ara",
  "palette.title": "Sitede ara",
  "palette.placeholder": "Sayfa, proje veya işlem",
  "palette.empty": "Eşleşen bir şey yok.",
  "palette.theme": "Açık / koyu temaya geç",
  "palette.pages": "Sayfa",
  "palette.projects": "Proje",
  "palette.actions": "İşlem",

  "home.projects": "Seçili projeler",
  "home.allProjects": "Tüm projeler",
  "home.work": "İşim",
  "home.allWork": "Deneyim ve eğitim",
  "home.skills": "Kullandığım teknolojiler",
  "home.allSkills": "Tüm yetenekler ve kullandığım yerler",
  "home.contact": "Birlikte bir şey geliştirelim mi?",
  "home.contactText":
    "Bir iş, bir proje veya buradaki araçlardan biri için yazabilirsiniz. Türkçe ya da İngilizce fark etmez.",

  "projects.title": "Projeler",
  "projects.lead":
    "Geliştirdiğim ürünler, oyunlar ve açık kaynak araçlar, en ilgi çekici olandan başlayarak.",
  "project.highlights": "Neler yapıyor",
  "project.stack": "Kullanılan teknolojiler",
  "project.facts": "Kısaca",
  "project.status": "Durum",
  "project.since": "Başlangıç",
  "project.license": "Lisans",
  "project.platforms": "Çalıştığı yerler",
  "project.screens": "Ekran görüntüleri",
  "project.next": "Sıradaki proje",
  "status.live": "Yayında",
  "status.alpha": "Yayında, alfa sürümü",
  "status.maintained": "Geliştirilmeye devam ediyor",
  "status.building": "Üzerinde çalışıyorum",
  "status.finished": "Tamamlandı",
  "project.private": "Gizli",
  "project.privateBuilding":
    "Bu projeyi hâlâ geliştiriyorum. Kodu gizli ve henüz yayında değil, bu yüzden şimdilik açılacak bir bağlantı yok.",
  "project.privateFinished":
    "Bu proje tamamlandı, ancak kodu gizli ve henüz yayınlanmadı.",
  "project.closed": "Kapalı kaynak",

  "experience.title": "Deneyim",
  "experience.lead":
    "Nerede çalıştığım, orada ne geliştirdiğim ve ne okuduğum.",
  "experience.product": "Üzerinde çalıştığım ürün",
  "experience.education": "Eğitim",

  "skills.title": "Yetenekler",
  "skills.lead":
    "Kullandığım araçlar. Bu sitedeki bir projede veya işte geçenler oraya bağlantı verir.",

  "notFound.title": "Sayfa bulunamadı",
  "notFound.text":
    "Bu adreste bir şey yok. Yeni tasarımda yeri değişmiş olabilir.",
  "notFound.home": "Ana sayfaya git",

  "footer.source": "Bu sitenin kaynak kodu",
};

export const ui = { en, tr };
