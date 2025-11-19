
import { Language, TeamGroup, RoadmapItem, Translation, FAQItem, Testimonial, BlogPost, ProductItem } from '../types';

export const LANGUAGES = [
  { code: Language.ID, label: 'Bahasa Indonesia' },
  { code: Language.EN, label: 'English' },
  { code: Language.DE, label: 'Deutsch' },
  { code: Language.ES, label: 'Español' },
  { code: Language.NL, label: 'Nederlands' },
  { code: Language.JA, label: '日本語' },
  { code: Language.ZH, label: '中文' },
  { code: Language.KO, label: '한국어' },
];

export const TRANSLATIONS: Record<Language, Translation> = {
  [Language.ID]: {
    common: {
      orderNow: "Pesan Sekarang",
      readMore: "Baca Selengkapnya",
      readArticle: "Baca Artikel",
      close: "Tutup",
      writtenBy: "Ditulis oleh",
      bestValue: "Nilai Terbaik",
      choose: "Pilih",
      learnMore: "Pelajari",
      openCollaboration: "Terbuka untuk Kolaborasi",
      sendMessage: "Kirim Pesan",
      sending: "Mengirim...",
      messageSent: "Pesan Terkirim!",
      backToHome: "Kembali ke Beranda",
      general: "Umum"
    },
    hero: {
      title: "AureLab",
      tagline: "\"Ignite The Unseen\"",
      subtitle: "Laboratorium eksplorasi untuk menciptakan teknologi yang tidak hanya berfungsi, tapi juga memahami.",
      cta: "Jelajahi Filosofi Kami",
    },
    nav: {
      solutions: "Solusi",
      company: "Perusahaan",
      innovation: "Inovasi",
      resources: "Sumber Daya",
      
      appscript: "AppScript Series", 
      games: "Platform Game",
      
      about: "Tentang Kami",
      philosophy: "Filosofi",
      vision: "Visi & Misi",
      team: "Tim Kami",
      testimonials: "Testimoni",
      
      roadmap: "Peta Jalan (R&D)",
      
      blog: "Blog & Berita",
      faq: "Info & FAQ",
      contact: "Hubungi Kami",
    },
    pages: {
      appscript: {
        badge: "The AppScript Series",
        investment: "Investasi Mulai Dari",
        upgrade: "Upgrade Sekarang"
      },
      games: {
        heroSubtitle: "Infrastruktur teknologi untuk gamer kompetitif, komunitas, dan pemimpin kerajaan.",
        universalProfiles: "Profil Universal",
        kvkDashboard: "Dashboard KvK",
        oneTimePayment: "Sekali Bayar",
        selectTier: "Pilih Tier Kerajaan",
        communityTitle: "Gabung Komunitas Kami",
        testimonialsTitle: "Testimoni Pemain",
        testimonialsSubtitle: "Dengar pendapat dari kerajaan dan pemain yang telah kami bantu."
      },
      blog: {
        subtitle: "Wawasan, pembaruan, dan pemikiran dari tim riset kami.",
        category: "Kategori"
      },
      faq: {
        subtitle: "Temukan jawaban tentang perusahaan, produk, dan layanan kami."
      }
    },
    sections: {
      aboutTitle: "Latar Belakang",
      aboutStory: "AureLab dibangun dari pengalaman langsung Founder yang menyadari bahwa banyak sistem digital saat ini dibentuk hanya demi kecepatan dan efisiensi, tetapi melupakan sisi kemanusiaan.",
      aboutStory2: "Contoh nyata: Founder bekerja dengan rekan buta warna yang kesulitan menginput data karena antarmuka bergantung pada warna. Ia beradaptasi diam-diam tanpa mengeluh. Ini memicu kesadaran: banyak orang harus beradaptasi dengan sistem yang tidak dirancang untuk mereka.",
      aboutConclusion: "AureLab lahir dari refleksi ini.",
      philosophyTitle: "Filosofi & Makna",
      philosophySubtitle: "Menggabungkan Filsafat, Teknologi, dan Psikologi.",
      foundationTitle: "Fondasi Keilmuwan",
      meaningTitle: "Makna Nama AureLab",
      logoTitle: "Makna Logo",
      leavesTitle: "Filosofi 3 Daun",
      visionTitle: "Visi",
      visionQuote: "\"AureLab adalah tempat di mana teknologi tidak hanya bekerja dengan logika, tetapi juga berbicara dengan hati. Di mana sistem tidak hanya efisien, namun juga inklusif dan penuh makna, hingga akhirnya melahirkan produk yang memiliki jiwa.\"",
      missionTitle: "Misi Kami",
      productsTitle: "Arah Pengembangan",
      productsSubtitle: "Fokus strategis jangka panjang.",
      contactTitle: "Hubungi Kami",
      infoTitle: "Informasi Umum",
      faqTitle: "Pertanyaan Umum (FAQ)",
      hoursTitle: "Jam Operasional",
      locationTitle: "Lokasi Kami",
      locationSubtitle: "Berbasis di Indonesia, Bekerja Secara Remote (Global).",
      testimonialTitle: "Apa Kata Mereka",
      testimonialSubtitle: "Dampak teknologi inklusif kami.",
    },
    accessibility: {
      title: "Aksesibilitas",
      panelTitle: "Pengaturan Aksesibilitas",
      reset: "Reset Pengaturan",
      categories: {
        vision: "Penglihatan",
        cognitive: "Kognitif",
        interaction: "Interaksi"
      },
      features: {
        textSize: "Ukuran Teks",
        spacing: "Jarak Huruf",
        dyslexia: "Font Disleksia",
        cursor: "Kursor Besar",
        saturation: "Saturasi Warna",
        contrast: "Filter Warna",
        animation: "Hentikan Animasi",
        readingGuide: "Panduan Baca"
      },
      modes: {
        none: "Normal",
        contrast: "Kontras Tinggi",
        grayscale: "Skala Abu",
        protanopia: "Protanopia (Merah)",
        deuteranopia: "Deuteranopia (Hijau)",
        tritanopia: "Tritanopia (Biru)"
      }
    }
  },
  [Language.EN]: {
    common: {
      orderNow: "Order Now",
      readMore: "Read More",
      readArticle: "Read Article",
      close: "Close",
      writtenBy: "Written by",
      bestValue: "Best Value",
      choose: "Choose",
      learnMore: "Learn More",
      openCollaboration: "Open for Collaboration",
      sendMessage: "Send Message",
      sending: "Sending...",
      messageSent: "Message Sent!",
      backToHome: "Back to Home",
      general: "General"
    },
    hero: {
      title: "AureLab",
      tagline: "\"Ignite The Unseen\"",
      subtitle: "An exploration laboratory creating technology that doesn't just function, but understands.",
      cta: "Explore Our Philosophy",
    },
    nav: {
      solutions: "Solutions",
      company: "Company",
      innovation: "Innovation",
      resources: "Resources",

      appscript: "AppScript Series", 
      games: "Game Platform",
      
      about: "About Us",
      philosophy: "Philosophy",
      vision: "Vision & Mission",
      team: "Our Team",
      testimonials: "Testimonials",
      
      roadmap: "Roadmap (R&D)",
      
      blog: "Blog & News",
      faq: "Info & FAQ",
      contact: "Contact Us",
    },
    pages: {
      appscript: {
        badge: "The AppScript Series",
        investment: "Investment Starts From",
        upgrade: "Upgrade Now"
      },
      games: {
        heroSubtitle: "Tech infrastructure for competitive gamers, communities, and kingdom leadership.",
        universalProfiles: "Universal Profiles",
        kvkDashboard: "KvK Dashboard",
        oneTimePayment: "One-Time Payment",
        selectTier: "Select Kingdom Tier",
        communityTitle: "Join Our Communities",
        testimonialsTitle: "Player Testimonials",
        testimonialsSubtitle: "Hear from kingdoms and players we've helped."
      },
      blog: {
        subtitle: "Insights, updates, and thoughts from our research team.",
        category: "Category"
      },
      faq: {
        subtitle: "Find answers about our company, products, and services."
      }
    },
    sections: {
      aboutTitle: "Background",
      aboutStory: "AureLab was built from the Founder's direct experience realizing that many digital systems today are shaped solely for speed and efficiency, forgetting the human side.",
      aboutStory2: "A concrete example: The Founder worked with a color-blind colleague who struggled with data entry due to color-dependent interfaces. He adapted silently without complaint. This sparked a realization: many people are forced to adapt to systems never designed for them.",
      aboutConclusion: "AureLab was born from this reflection.",
      philosophyTitle: "Philosophy & Meaning",
      philosophySubtitle: "Synthesizing Philosophy, Technology, and Psychology.",
      foundationTitle: "Scientific Foundations",
      meaningTitle: "Meaning of AureLab",
      logoTitle: "Logo Meaning",
      leavesTitle: "Philosophy of 3 Leaves",
      visionTitle: "Vision",
      visionQuote: "\"AureLab is a place where technology works not just with logic, but speaks with heart. Where systems are not only efficient, but inclusive and meaningful, birthing products with soul.\"",
      missionTitle: "Our Mission",
      productsTitle: "Development Direction",
      productsSubtitle: "Long-term strategic focus.",
      contactTitle: "Get in Touch",
      infoTitle: "General Information",
      faqTitle: "Frequently Asked Questions",
      hoursTitle: "Operational Hours",
      locationTitle: "Our Location",
      locationSubtitle: "Based in Indonesia, Operating Remotely (Global).",
      testimonialTitle: "What People Say",
      testimonialSubtitle: "The impact of our inclusive technology.",
    },
    accessibility: {
      title: "Accessibility",
      panelTitle: "Accessibility Tools",
      reset: "Reset Settings",
      categories: {
        vision: "Vision",
        cognitive: "Cognitive",
        interaction: "Interaction"
      },
      features: {
        textSize: "Text Size",
        spacing: "Letter Spacing",
        dyslexia: "Dyslexia Font",
        cursor: "Big Cursor",
        saturation: "Color Saturation",
        contrast: "Color Blindness",
        animation: "Stop Animation",
        readingGuide: "Reading Guide"
      },
      modes: {
        none: "Normal",
        contrast: "High Contrast",
        grayscale: "Grayscale",
        protanopia: "Protanopia (Red)",
        deuteranopia: "Deuteranopia (Green)",
        tritanopia: "Tritanopia (Blue)"
      }
    }
  },
  // ... (Simplified fallbacks for other languages to prevent errors, using EN)
  [Language.DE]: {
     common: { orderNow: "Jetzt Bestellen", readMore: "Mehr lesen", readArticle: "Artikel lesen", close: "Schließen", writtenBy: "Geschrieben von", bestValue: "Bester Wert", choose: "Wählen", learnMore: "Mehr", openCollaboration: "Offen für Zusammenarbeit", sendMessage: "Senden", sending: "Senden...", messageSent: "Gesendet!", backToHome: "Zurück", general: "Allgemein" },
    hero: { title: "AureLab", tagline: "\"Ignite The Unseen\"", subtitle: "Ein Forschungslabor für Technologie.", cta: "Unsere Philosophie" },
    nav: { solutions: "Lösungen", company: "Unternehmen", innovation: "Innovation", resources: "Ressourcen", appscript: "AppScript Series", games: "Spieleplattform", about: "Über Uns", philosophy: "Philosophie", vision: "Vision", roadmap: "Roadmap", team: "Team", faq: "FAQ", contact: "Kontakt", blog: "Blog", testimonials: "Referenzen" },
    pages: { appscript: { badge: "Die AppScript Serie", investment: "Investition ab", upgrade: "Jetzt Upgraden" }, games: { heroSubtitle: "Tech-Infrastruktur für Gamer.", universalProfiles: "Profile", kvkDashboard: "KvK Dashboard", oneTimePayment: "Einmalzahlung", selectTier: "Wähle Stufe", communityTitle: "Community", testimonialsTitle: "Referenzen", testimonialsSubtitle: "Feedback" }, blog: { subtitle: "Einblicke.", category: "Kategorie" }, faq: { subtitle: "Antworten finden." } },
    sections: { aboutTitle: "Hintergrund", aboutStory: "AureLab entstand...", aboutStory2: "Beispiel...", aboutConclusion: "Reflexion.", philosophyTitle: "Philosophie", philosophySubtitle: "Synthese.", foundationTitle: "Fundamente", meaningTitle: "Bedeutung", logoTitle: "Logo", leavesTitle: "Blätter", visionTitle: "Vision", visionQuote: "Zitat", missionTitle: "Mission", productsTitle: "Entwicklung", productsSubtitle: "Fokus", contactTitle: "Kontakt", infoTitle: "Info", faqTitle: "FAQ", hoursTitle: "Zeiten", locationTitle: "Ort", locationSubtitle: "Global", testimonialTitle: "Referenzen", testimonialSubtitle: "Feedback" },
    accessibility: { title: "Barrierefreiheit", panelTitle: "Barrierefreiheit", reset: "Reset", categories: { vision: "Sehen", cognitive: "Kognitiv", interaction: "Interaktion" }, features: { textSize: "Textgröße", spacing: "Abstand", dyslexia: "Schrift", cursor: "Cursor", saturation: "Sättigung", contrast: "Kontrast", animation: "Animation", readingGuide: "Lesehilfe" }, modes: { none: "Normal", contrast: "Kontrast", grayscale: "Grau", protanopia: "Protan", deuteranopia: "Deuter", tritanopia: "Tritan" } }
  },
  [Language.ES]: {
     common: { orderNow: "Ordenar Ahora", readMore: "Leer Más", readArticle: "Leer Artículo", close: "Cerrar", writtenBy: "Escrito por", bestValue: "Mejor Valor", choose: "Elegir", learnMore: "Aprender", openCollaboration: "Colaboración", sendMessage: "Enviar", sending: "Enviando...", messageSent: "¡Enviado!", backToHome: "Inicio", general: "General" },
      hero: { title: "AureLab", tagline: "\"Ignite The Unseen\"", subtitle: "Tecnología que entiende.", cta: "Filosofía" },
      nav: { solutions: "Soluciones", company: "Empresa", innovation: "Innovación", resources: "Recursos", appscript: "AppScript Series", games: "Juegos", about: "Sobre Nosotros", philosophy: "Filosofía", vision: "Visión", roadmap: "Mapa", team: "Equipo", faq: "FAQ", contact: "Contacto", blog: "Blog", testimonials: "Testimonios" },
      pages: { appscript: { badge: "Serie AppScript", investment: "Inversión desde", upgrade: "Mejorar" }, games: { heroSubtitle: "Infraestructura gamer.", universalProfiles: "Perfiles", kvkDashboard: "Panel KvK", oneTimePayment: "Pago Único", selectTier: "Seleccionar Nivel", communityTitle: "Comunidad", testimonialsTitle: "Testimonios", testimonialsSubtitle: "Opiniones" }, blog: { subtitle: "Perspectivas.", category: "Categoría" }, faq: { subtitle: "Respuestas." } },
      sections: { aboutTitle: "Fondo", aboutStory: "Historia...", aboutStory2: "Ejemplo...", aboutConclusion: "Reflexión.", philosophyTitle: "Filosofía", philosophySubtitle: "Síntesis.", foundationTitle: "Cimientos", meaningTitle: "Significado", logoTitle: "Logo", leavesTitle: "Hojas", visionTitle: "Visión", visionQuote: "Cita", missionTitle: "Misión", productsTitle: "Desarrollo", productsSubtitle: "Foco", contactTitle: "Contacto", infoTitle: "Info", faqTitle: "FAQ", hoursTitle: "Horas", locationTitle: "Ubicación", locationSubtitle: "Global", testimonialTitle: "Testimonios", testimonialSubtitle: "Opiniones" },
      accessibility: { title: "Accesibilidad", panelTitle: "Accesibilidad", reset: "Reset", categories: { vision: "Visión", cognitive: "Cognitivo", interaction: "Interacción" }, features: { textSize: "Tamaño Texto", spacing: "Espaciado", dyslexia: "Fuente", cursor: "Cursor", saturation: "Saturación", contrast: "Contraste", animation: "Animación", readingGuide: "Guía" }, modes: { none: "Normal", contrast: "Contraste", grayscale: "Gris", protanopia: "Protan", deuteranopia: "Deuter", tritanopia: "Tritan" } }
  },
  [Language.NL]: {
     common: { orderNow: "Bestel Nu", readMore: "Lees Meer", readArticle: "Lees Artikel", close: "Sluiten", writtenBy: "Geschreven door", bestValue: "Beste Waarde", choose: "Kies", learnMore: "Meer", openCollaboration: "Samenwerking", sendMessage: "Verstuur", sending: "Verzenden...", messageSent: "Verzonden!", backToHome: "Home", general: "Algemeen" },
      hero: { title: "AureLab", tagline: "\"Ignite The Unseen\"", subtitle: "Technologie die begrijpt.", cta: "Filosofie" },
      nav: { solutions: "Oplossingen", company: "Bedrijf", innovation: "Innovatie", resources: "Bronnen", appscript: "AppScript Series", games: "Games", about: "Over Ons", philosophy: "Filosofie", vision: "Visie", roadmap: "Roadmap", team: "Team", faq: "FAQ", contact: "Contact", blog: "Blog", testimonials: "Getuigenissen" },
      pages: { appscript: { badge: "AppScript Serie", investment: "Investering vanaf", upgrade: "Upgrade Nu" }, games: { heroSubtitle: "Tech infrastructuur.", universalProfiles: "Profielen", kvkDashboard: "KvK Dashboard", oneTimePayment: "Eenmalig", selectTier: "Kies Niveau", communityTitle: "Gemeenschap", testimonialsTitle: "Getuigenissen", testimonialsSubtitle: "Feedback" }, blog: { subtitle: "Inzichten.", category: "Categorie" }, faq: { subtitle: "Antwoorden." } },
      sections: { aboutTitle: "Achtergrond", aboutStory: "Verhaal...", aboutStory2: "Voorbeeld...", aboutConclusion: "Reflectie.", philosophyTitle: "Filosofie", philosophySubtitle: "Synthese.", foundationTitle: "Fundamenten", meaningTitle: "Betekenis", logoTitle: "Logo", leavesTitle: "Bladeren", visionTitle: "Visie", visionQuote: "Citaat", missionTitle: "Missie", productsTitle: "Ontwikkeling", productsSubtitle: "Focus", contactTitle: "Contact", infoTitle: "Info", faqTitle: "FAQ", hoursTitle: "Uren", locationTitle: "Locatie", locationSubtitle: "Wereldwijd", testimonialTitle: "Getuigenissen", testimonialSubtitle: "Feedback" },
      accessibility: { title: "Toegankelijkheid", panelTitle: "Toegankelijkheid", reset: "Reset", categories: { vision: "Visie", cognitive: "Cognitief", interaction: "Interactie" }, features: { textSize: "Tekstgrootte", spacing: "Afstand", dyslexia: "Lettertype", cursor: "Cursor", saturation: "Verzadiging", contrast: "Contrast", animation: "Animatie", readingGuide: "Gids" }, modes: { none: "Normaal", contrast: "Contrast", grayscale: "Grijs", protanopia: "Protan", deuteranopia: "Deuter", tritanopia: "Tritan" } }
  },
  [Language.JA]: {
     common: { orderNow: "今すぐ注文", readMore: "続きを読む", readArticle: "記事を読む", close: "閉じる", writtenBy: "著者", bestValue: "ベストバリュー", choose: "選択", learnMore: "詳細", openCollaboration: "コラボレーション募集", sendMessage: "送信", sending: "送信中...", messageSent: "送信完了！", backToHome: "ホームへ", general: "一般" },
      hero: { title: "AureLab", tagline: "\"Ignite The Unseen\"", subtitle: "理解するテクノロジー。", cta: "哲学" },
      nav: { solutions: "ソリューション", company: "会社情報", innovation: "イノベーション", resources: "リソース", appscript: "AppScript", games: "ゲーム", about: "私達について", philosophy: "哲学", vision: "ビジョン", roadmap: "ロードマップ", team: "チーム", faq: "FAQ", contact: "連絡", blog: "ブログ", testimonials: "声" },
      pages: { appscript: { badge: "AppScriptシリーズ", investment: "投資額", upgrade: "アップグレード" }, games: { heroSubtitle: "ゲーマー向けインフラ。", universalProfiles: "プロフィール", kvkDashboard: "KvKダッシュボード", oneTimePayment: "一括払い", selectTier: "ティア選択", communityTitle: "コミュニティ", testimonialsTitle: "お客様の声", testimonialsSubtitle: "フィードバック" }, blog: { subtitle: "洞察。", category: "カテゴリー" }, faq: { subtitle: "よくある質問。" } },
      sections: { aboutTitle: "背景", aboutStory: "物語...", aboutStory2: "例...", aboutConclusion: "反映。", philosophyTitle: "哲学", philosophySubtitle: "統合。", foundationTitle: "基礎", meaningTitle: "意味", logoTitle: "ロゴ", leavesTitle: "葉", visionTitle: "ビジョン", visionQuote: "引用", missionTitle: "使命", productsTitle: "開発", productsSubtitle: "焦点", contactTitle: "連絡", infoTitle: "情報", faqTitle: "FAQ", hoursTitle: "時間", locationTitle: "場所", locationSubtitle: "グローバル", testimonialTitle: "声", testimonialSubtitle: "フィードバック" },
      accessibility: { title: "アクセシビリティ", panelTitle: "アクセシビリティ", reset: "リセット", categories: { vision: "視覚", cognitive: "認知", interaction: "相互作用" }, features: { textSize: "文字サイズ", spacing: "間隔", dyslexia: "フォント", cursor: "カーソル", saturation: "彩度", contrast: "コントラスト", animation: "アニメ停止", readingGuide: "読書ガイド" }, modes: { none: "通常", contrast: "コントラスト", grayscale: "グレー", protanopia: "1型", deuteranopia: "2型", tritanopia: "3型" } }
  },
  [Language.ZH]: {
      common: { orderNow: "立即订购", readMore: "阅读更多", readArticle: "阅读文章", close: "关闭", writtenBy: "作者", bestValue: "超值", choose: "选择", learnMore: "了解更多", openCollaboration: "开放合作", sendMessage: "发送", sending: "发送中...", messageSent: "已发送！", backToHome: "返回首页", general: "常规" },
      hero: { title: "AureLab", tagline: "\"Ignite The Unseen\"", subtitle: "理解技术。", cta: "哲学" },
      nav: { solutions: "解决方案", company: "公司", innovation: "创新", resources: "资源", appscript: "AppScript", games: "游戏", about: "关于我们", philosophy: "哲学", vision: "愿景", roadmap: "路线图", team: "团队", faq: "常见问题", contact: "联系", blog: "博客", testimonials: "评价" },
      pages: { appscript: { badge: "AppScript 系列", investment: "起投资金", upgrade: "立即升级" }, games: { heroSubtitle: "游戏基础设施。", universalProfiles: "通用档案", kvkDashboard: "KvK 仪表盘", oneTimePayment: "一次性付款", selectTier: "选择等级", communityTitle: "加入社区", testimonialsTitle: "玩家评价", testimonialsSubtitle: "反馈" }, blog: { subtitle: "见解。", category: "类别" }, faq: { subtitle: "寻找答案。" } },
      sections: { aboutTitle: "背景", aboutStory: "故事...", aboutStory2: "例子...", aboutConclusion: "反思。", philosophyTitle: "哲学", philosophySubtitle: "综合。", foundationTitle: "基础", meaningTitle: "含义", logoTitle: "标志", leavesTitle: "叶子", visionTitle: "愿景", visionQuote: "引言", missionTitle: "使命", productsTitle: "方向", productsSubtitle: "重点", contactTitle: "联系", infoTitle: "信息", faqTitle: "常见问题", hoursTitle: "时间", locationTitle: "位置", locationSubtitle: "全球", testimonialTitle: "评价", testimonialSubtitle: "反馈" },
      accessibility: { title: "无障碍", panelTitle: "无障碍", reset: "重置", categories: { vision: "视觉", cognitive: "认知", interaction: "互动" }, features: { textSize: "文字大小", spacing: "间距", dyslexia: "字体", cursor: "光标", saturation: "饱和度", contrast: "对比度", animation: "停止动画", readingGuide: "阅读指南" }, modes: { none: "正常", contrast: "对比度", grayscale: "灰度", protanopia: "红色盲", deuteranopia: "绿色盲", tritanopia: "蓝色盲" } }
  },
  [Language.KO]: {
      common: { orderNow: "지금 주문", readMore: "더 읽기", readArticle: "기사 읽기", close: "닫기", writtenBy: "작성자", bestValue: "최고 가치", choose: "선택", learnMore: "더 알아보기", openCollaboration: "협업 환영", sendMessage: "보내기", sending: "전송 중...", messageSent: "전송됨!", backToHome: "홈으로", general: "일반" },
      hero: { title: "AureLab", tagline: "\"Ignite The Unseen\"", subtitle: "이해하는 기술.", cta: "철학" },
      nav: { solutions: "솔루션", company: "회사 소개", innovation: "혁신", resources: "자료", appscript: "AppScript", games: "게임", about: "소개", philosophy: "철학", vision: "비전", roadmap: "로드맵", team: "팀", faq: "FAQ", contact: "문의", blog: "블로그", testimonials: "추천사" },
      pages: { appscript: { badge: "AppScript 시리즈", investment: "투자 시작", upgrade: "업그레이드" }, games: { heroSubtitle: "게이머 인프라.", universalProfiles: "유니버설 프로필", kvkDashboard: "KvK 대시보드", oneTimePayment: "일회성 결제", selectTier: "티어 선택", communityTitle: "커뮤니티", testimonialsTitle: "추천사", testimonialsSubtitle: "피드백" }, blog: { subtitle: "인사이트.", category: "카테고리" }, faq: { subtitle: "답변 찾기." } },
      sections: { aboutTitle: "배경", aboutStory: "이야기...", aboutStory2: "예시...", aboutConclusion: "성찰.", philosophyTitle: "철학", philosophySubtitle: "통합.", foundationTitle: "기초", meaningTitle: "의미", logoTitle: "로고", leavesTitle: "잎", visionTitle: "비전", visionQuote: "인용", missionTitle: "미션", productsTitle: "개발", productsSubtitle: "초점", contactTitle: "문의", infoTitle: "정보", faqTitle: "FAQ", hoursTitle: "시간", locationTitle: "위치", locationSubtitle: "글로벌", testimonialTitle: "추천사", testimonialSubtitle: "피드백" },
      accessibility: { title: "접근성", panelTitle: "접근성", reset: "초기화", categories: { vision: "시각", cognitive: "인지", interaction: "상호작용" }, features: { textSize: "텍스트 크기", spacing: "간격", dyslexia: "폰트", cursor: "커서", saturation: "채도", contrast: "대비", animation: "애니메이션", readingGuide: "읽기 가이드" }, modes: { none: "일반", contrast: "대비", grayscale: "흑백", protanopia: "적색", deuteranopia: "녹색", tritanopia: "청색" } }
  },
};

// Data for AppScript Series
export const APPSCRIPT_SERIES_DATA = {
  [Language.ID]: {
    hero: {
      headline: "Esensi Digital, Tanpa Distraksi Teknis.",
      subheadline: "Sebuah pendekatan kontemplatif dalam membangun eksistensi digital. AppScript Series menghapus batasan antara ide dan eksekusi, membiarkan Google Sheets menjadi satu-satunya jembatan yang Anda butuhkan.",
      cta: "Mulai Perjalanan"
    },
    philosophy: {
      title: "Filosofi Kesederhanaan",
      description: "Di era yang memuja kompleksitas, kami memilih jalan sunyi: fungsionalitas murni. Kami percaya bahwa teknologi terbaik adalah yang tidak terlihat, membiarkan karya Anda menjadi satu-satunya fokus.",
      points: [
        { title: "Esensi di atas Teknis", desc: "Lupakan server dan kode. Fokus pada substansi dan nilai yang ingin Anda sampaikan." },
        { title: "Data sebagai Jiwa", desc: "Google Sheet bukan sekadar alat, tapi jantung yang menghidupkan tampilan digital Anda secara real-time." },
        { title: "Estetika yang Hening", desc: "Desain yang tidak berteriak, namun memberikan ruang bagi konten untuk bernapas dan berbicara." }
      ]
    },
    products: {
      portfolio: {
        title: "Portfolio Series",
        tag: "Eksistensi Personal",
        headline: "Refleksi Diri dalam Wujud Digital",
        description: "Lebih dari sekadar daftar karya. Ini adalah kanvas yang bernapas, mengikuti ritme data Anda. Biarkan karya Anda berbicara tanpa teriakkan kerumitan teknis.",
        features: ["Sinkronisasi Real-time", "Layout Adaptif", "Fokus Visual", "Tanpa Hosting"],
        price: "Rp149.000"
      },
      catalog: {
        title: "Catalog Series",
        tag: "Etalase Bisnis",
        headline: "Harmoni Data dan Estetika",
        description: "Ketika produk Anda membutuhkan panggung yang tenang. Mengubah baris-baris data inventaris menjadi galeri visual yang elegan, mengundang interaksi tanpa hambatan.",
        features: ["Manajemen Inventaris Live", "Integrasi WhatsApp", "Mode Katalog/Promo", "SEO Friendly"],
        price: "Rp149.000"
      },
      campaign: {
        title: "Campaign Series",
        tag: "Narasi Momen",
        headline: "Gema Suara yang Terdengar",
        description: "Untuk setiap ide yang mendesak untuk didengar. Halaman kampanye yang siap dalam sekejap, secepat impuls inspirasi Anda. Fokus pada pesan, bukan medium.",
        features: ["Deployment Instan", "Analitik Sederhana", "Form Terintegrasi", "Aksesibilitas Tinggi"],
        price: "Rp149.000"
      }
    },
    upsell: {
      title: "Evolusi: Next.js Series",
      desc: "Ketika Anda siap melampaui batas. Sebuah arsitektur premium untuk mereka yang membutuhkan performa absolut dan kustomisasi tanpa kompromi.",
      price: "Mulai Rp599.000",
      features: ["Arsitektur Modern", "Optimasi Mesin Pencari", "Skalabilitas Tak Terbatas"]
    },
    testimonial: {
      highlight: "Sebuah Ketenangan Baru.",
      content: "Awalnya saya skeptis, bagaimana mungkin Google Sheet bisa menjadi backend? Namun AureLab membuktikannya. Hasilnya bukan hanya website, tapi sebuah ketenangan pikiran. Saya bisa fokus berkarya, sementara sistem bekerja dalam hening.",
      author: "Ernih Adhitia",
      role: "Mitsubishi Motors"
    },
    faq: [
      { q: "Apakah ini membutuhkan keahlian teknis?", a: "Sama sekali tidak. Jika Anda bisa mengetik di spreadsheet, Anda sudah menjadi developer situs ini." },
      { q: "Apakah ada biaya tersembunyi?", a: "Tidak. Filosofi kami adalah transparansi. Satu kali pembayaran untuk hak milik selamanya." },
      { q: "Bagaimana dengan dukungan?", a: "Kami hadir sebagai mitra, bukan sekadar penjual. Tim kami siap mendampingi setiap langkah adaptasi Anda." }
    ]
  },
  [Language.EN]: {
    hero: {
      headline: "Digital Essence, No Technical Distractions.",
      subheadline: "A contemplative approach to building digital existence. AppScript Series removes the barrier between idea and execution, letting Google Sheets be the only bridge you need.",
      cta: "Start the Journey"
    },
    philosophy: {
      title: "The Philosophy of Simplicity",
      description: "In an era worshiping complexity, we choose the quiet path: pure functionality. We believe the best technology is invisible, letting your work be the sole focus.",
      points: [
        { title: "Essence over Technicality", desc: "Forget servers and code. Focus on the substance and value you wish to convey." },
        { title: "Data as Soul", desc: "Google Sheets is not just a tool, but the heart bringing your digital display to life in real-time." },
        { title: "Silent Aesthetics", desc: "Design that doesn't shout, but gives space for content to breathe and speak." }
      ]
    },
    products: {
      portfolio: {
        title: "Portfolio Series",
        tag: "Personal Existence",
        headline: "Self-Reflection in Digital Form",
        description: "More than a list of works. This is a breathing canvas following your data's rhythm. Let your work speak without the noise of technical complexity.",
        features: ["Real-time Sync", "Adaptive Layout", "Visual Focus", "No Hosting"],
        price: "$15.00"
      },
      catalog: {
        title: "Catalog Series",
        tag: "Business Showcase",
        headline: "Harmony of Data and Aesthetics",
        description: "When your products need a quiet stage. Transforming rows of inventory data into an elegant visual gallery, inviting seamless interaction.",
        features: ["Live Inventory Mgmt", "WhatsApp Integration", "Promo/Catalog Mode", "SEO Friendly"],
        price: "$15.00"
      },
      campaign: {
        title: "Campaign Series",
        tag: "Moment Narrative",
        headline: "An Echo That Is Heard",
        description: "For every idea urgent to be heard. Campaign pages ready in an instant, as fast as your inspiration impulse. Focus on the message, not the medium.",
        features: ["Instant Deployment", "Simple Analytics", "Integrated Forms", "High Accessibility"],
        price: "$15.00"
      }
    },
    upsell: {
      title: "Evolution: Next.js Series",
      desc: "When you are ready to transcend limits. A premium architecture for those needing absolute performance and uncompromising customization.",
      price: "From $49.00",
      features: ["Modern Architecture", "Search Engine Optimization", "Limitless Scalability"]
    },
    testimonial: {
      highlight: "A New Serenity.",
      content: "I was skeptical at first, how could Google Sheets be a backend? But AureLab proved it. The result is not just a website, but peace of mind. I can focus on creating, while the system works in silence.",
      author: "Ernih Adhitia",
      role: "Mitsubishi Motors"
    },
    faq: [
      { q: "Does this require technical skills?", a: "None at all. If you can type in a spreadsheet, you are already the developer of this site." },
      { q: "Are there hidden costs?", a: "No. Our philosophy is transparency. One-time payment for lifetime ownership." },
      { q: "What about support?", a: "We are here as partners, not just sellers. Our team is ready to accompany every step of your adaptation." }
    ]
  }
};


// Data for the Game Profile Platform Project
export const GAME_PROJECT_DATA = {
  [Language.EN]: {
    title: "AureLab Gaming Solutions",
    subtitle: "Tech infrastructure for competitive gamers, communities, and kingdom leadership.",
    stats: [
      { value: "1-2 Hours", label: "Setup Time" },
      { value: "100+", label: "Games Supported" },
      { value: "100x", label: "Faster than Custom Dev" }
    ],
    products: {
        profiles: {
            title: "Universal Game Profiles",
            description: "Professional portfolio websites for players and guilds in any strategy or MMO game (Rise of Kingdoms, Evony, Clash of Clans, etc).",
            individual: {
                title: "Individual Player Profile",
                price: "$29.00",
                target: "Streamers & Competitive Players",
                reasonTitle: "Why do you need this?",
                reasons: [
                    "Professional Personal Branding",
                    "Portfolio for Tournament/Esports Entry",
                    "Central Hub for Socials & Streaming"
                ],
                features: ["Responsive Design", "Achievement Showcase", "Video Integration", "Free Hosting"]
            },
            guild: {
                title: "Guild / Alliance Profile",
                price: "$69.00",
                target: "Guild Leaders & Community Managers",
                reasonTitle: "Why does your Guild need this?",
                reasons: [
                    "Attract High-Quality Recruits",
                    "Centralized Info & Rules Hub",
                    "Build Community Prestige & Trust"
                ],
                features: ["Recruitment System", "Member Hierarchy", "War History", "Hall of Fame"]
            }
        },
        dashboard: {
            title: "KvK Management Dashboard",
            subtitle: "Advanced Kingdom vs Kingdom management system specifically designed for Rise of Kingdoms.",
            whyTitle: "Why Order Our KvK Dashboard?",
            reasons: [
                { title: "Total Fairness", desc: "Transparent DKP system ensures rewards go to the right contributors." },
                { title: "Save Time", desc: "Automated tracking reduces council workload by up to 80%." },
                { title: "Data Driven", desc: "Analyze kingdom performance with accurate charts and statistics." }
            ],
            tiers: [
                { name: "Basic", price: "$19.00", target: "Startups", features: ["Manual DKP Template", "Resource Calculator", "Email Support", "Basic Guide"] },
                { name: "Premium", price: "$49.00", target: "Growing Kingdoms", features: ["Visual Web Dashboard", "Data Input Forms", "Statistical Charts", "Monthly Updates"] },
                { name: "Pro", price: "$99.00", target: "Competitive", features: ["OCR Scanner (Image to Data)", "Live Leaderboards", "DKP Management", "Multi-Admin Support"] },
                { name: "Diamond", price: "$199.00", target: "Imperium", features: ["All Pro Features", "Full Audit Logs", "Automated Rewards", "Priority 24/7 Support", "Zoom Training Session"] },
                { name: "Custom", price: "Contact Us", target: "Enterprise", features: ["White Label (Your Logo)", "Custom Domain (.com)", "Dedicated Server", "Custom Feature Request", "NDA Contract"] }
            ]
        }
    },
    testimonials: [
        { name: "King Ragnar", role: "K1093 Leadership", company: "Rise of Kingdoms", content: "The KvK Dashboard saved our council 20+ hours a week. DKP tracking is finally transparent.", image: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?auto=format&fit=crop&q=80&w=150" },
        { name: "LadyJinx", role: "Streamer", company: "Twitch Partner", content: "My individual profile looks stunning. It's the best way to show my stats to potential sponsors.", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" },
        { name: "Alliance Vang", role: "R5 Leader", company: "State 882", content: "Recruitment became so much easier once we had a professional guild landing page.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" }
    ],
    community: {
        title: "Join Our Communities",
        links: [
            { name: "AureLab Community Discord", type: "discord", url: "https://discord.gg/aurelab" },
            { name: "Indonesian Gamer Community (WA)", type: "whatsapp", url: "https://chat.whatsapp.com/indo-gamers" },
            { name: "Global Gamer Community (WA)", type: "whatsapp", url: "https://chat.whatsapp.com/global-gamers" }
        ]
    },
    comparison: [
      { q: "Why not just use Discord?", a: "Discord is private and cluttered. Our profiles are public, clean, professional, and act as an external recruitment tool to funnel people INTO Discord." },
      { q: "Why not a custom website?", a: "Custom sites cost $500-$1000 and take months. We offer an 80/20 solution: 80% of the result for 20% of the cost and effort, ready in 1 day." },
      { q: "What if the game updates?", a: "Our platform is game-agnostic. It doesn't hook into APIs, so game updates don't break your profile. You maintain your own stats via Google Sheets." }
    ]
  },
  [Language.ID]: {
    title: "AureLab Gaming Solutions",
    subtitle: "Infrastruktur teknologi untuk gamer kompetitif, komunitas, dan pemimpin kerajaan.",
    stats: [
      { value: "1-2 Jam", label: "Waktu Setup" },
      { value: "100+", label: "Game Didukung" },
      { value: "100x", label: "Lebih Cepat dari Custom" }
    ],
    products: {
        profiles: {
            title: "Profil Game Universal",
            description: "Website portofolio profesional untuk pemain dan guild di game strategi atau MMO apapun (Rise of Kingdoms, Evony, Clash of Clans, dll).",
            individual: {
                title: "Profil Individual Player",
                price: "$29.00",
                target: "Streamer & Pemain Kompetitif",
                reasonTitle: "Kenapa Anda butuh ini?",
                reasons: [
                    "Personal Branding yang Profesional",
                    "Portofolio untuk Masuk Guild Top",
                    "Hub Terpusat untuk Medsos & Streaming"
                ],
                features: ["Desain Responsif", "Showcase Prestasi", "Integrasi Video", "Hosting Gratis"]
            },
            guild: {
                title: "Profil Guild / Alliance",
                price: "$69.00",
                target: "Ketua Guild & Manajer Komunitas",
                reasonTitle: "Kenapa Guild butuh ini?",
                reasons: [
                    "Menarik Member Berkualitas Tinggi",
                    "Pusat Informasi & Aturan Guild",
                    "Membangun Prestise & Kepercayaan Komunitas"
                ],
                features: ["Sistem Rekrutmen", "Hirarki Member", "Sejarah Perang", "Hall of Fame"]
            }
        },
        dashboard: {
            title: "KvK Management Dashboard",
            subtitle: "Sistem manajemen kerajaan (Kingdom vs Kingdom) tingkat lanjut khusus untuk Rise of Kingdoms.",
            whyTitle: "Kenapa Harus Pesan Dashboard Kami?",
            reasons: [
                { title: "Keadilan Total", desc: "Sistem DKP transparan memastikan hadiah jatuh ke kontributor yang tepat." },
                { title: "Hemat Waktu", desc: "Pelacakan otomatis mengurangi beban kerja dewan hingga 80%." },
                { title: "Berbasis Data", desc: "Analisa performa kerajaan dengan grafik dan statistik yang akurat." }
            ],
            tiers: [
                { name: "Basic", price: "$19.00", target: "Pemula", features: ["Template DKP Manual", "Kalkulator Sumber Daya", "Support Email", "Panduan Dasar"] },
                { name: "Premium", price: "$49.00", target: "Kingdom Berkembang", features: ["Dashboard Web Visual", "Form Input Data", "Grafik Statistik", "Update Bulanan"] },
                { name: "Pro", price: "$99.00", target: "Kompetitif", features: ["Scanner OCR (Gambar ke Data)", "Leaderboard Live", "Manajemen DKP", "Support Multi-Admin"] },
                { name: "Diamond", price: "$199.00", target: "Imperium", features: ["Semua Fitur Pro", "Log Audit Lengkap", "Sistem Reward Otomatis", "Prioritas Support 24/7", "Sesi Training Zoom"] },
                { name: "Custom", price: "Hubungi Kami", target: "Enterprise", features: ["White Label (Logo Anda)", "Domain Kustom (.com)", "Server Dedikasi", "Request Fitur Khusus", "Kontrak NDA"] }
            ]
        }
    },
    testimonials: [
        { name: "King Ragnar", role: "K1093 Leadership", company: "Rise of Kingdoms", content: "Dashboard KvK ini menghemat waktu dewan lebih dari 20 jam seminggu. Pembagian hadiah DKP akhirnya transparan.", image: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?auto=format&fit=crop&q=80&w=150" },
        { name: "LadyJinx", role: "Streamer", company: "Twitch Partner", content: "Profil individu saya terlihat sangat keren. Cara terbaik untuk menunjukkan statistik saya ke sponsor potensial.", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" },
        { name: "Alliance Vang", role: "R5 Leader", company: "State 882", content: "Rekrutmen menjadi jauh lebih mudah setelah kami memiliki landing page guild yang profesional.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" }
    ],
    community: {
        title: "Gabung Komunitas Kami",
        links: [
            { name: "Server Discord AureLab Komunitas", type: "discord", url: "https://discord.gg/aurelab" },
            { name: "Komunitas Gamer Indonesia (WA)", type: "whatsapp", url: "https://chat.whatsapp.com/indo-gamers" },
            { name: "Global Gamer Community (WA)", type: "whatsapp", url: "https://chat.whatsapp.com/global-gamers" }
        ]
    },
    comparison: [
      { q: "Kenapa tidak pakai Discord saja?", a: "Discord itu privat dan berantakan (chat-based). Profil kami bersifat publik, bersih, profesional, dan berfungsi sebagai alat rekrutmen eksternal untuk menarik orang MASUK ke Discord." },
      { q: "Kenapa tidak bikin website custom?", a: "Website custom mahal ($500+) dan lama (2-3 bulan). Kami menawarkan solusi 80/20: 80% hasil dengan 20% biaya dan usaha, siap dalam 1 hari." },
      { q: "Bagaimana jika game update?", a: "Platform kami agnostik terhadap game. Tidak terikat API game, jadi update game tidak merusak profil. Anda mengelola statistik sendiri via Google Sheets." }
    ]
  }
};

export const ROADMAP: Record<Language, RoadmapItem[]> = {
  [Language.ID]: [
    { year: "Now (2025)", title: "AppScript Development", description: "Pengembangan Appscript untuk pasar menengah ke bawah. Fokus pada solusi praktis, cepat, dan terjangkau untuk UMKM dan individu.", status: "current" },
    { year: "2026", title: "Web & Mobile Apps", description: "Pengembangan website/aplikasi mobile untuk pasar menengah ke atas. Menghadirkan pengalaman pengguna premium dengan desain inklusif.", status: "upcoming" },
    { year: "2027-2028", title: "Professional Software", description: "Pengembangan software aplikasi untuk sektor profesional. Solusi enterprise yang mengutamakan efisiensi tanpa mengorbankan aspek manusiawi.", status: "upcoming" },
    { year: "2029", title: "IoT & Robotics", description: "Eksplorasi IoT dan robotik untuk masa depan digital. Menciptakan jembatan fisik-digital yang membantu, bukan menggantikan, peran manusia.", status: "upcoming" },
  ],
  [Language.EN]: [
    { year: "Now (2025)", title: "AppScript Development", description: "Appscript development for the mid-to-low market. Focusing on practical, fast, and affordable solutions for MSMEs and individuals.", status: "current" },
    { year: "2026", title: "Web & Mobile Apps", description: "Web/mobile app development for the upper-mid market. Delivering premium user experiences with inclusive design.", status: "upcoming" },
    { year: "2027-2028", title: "Professional Software", description: "Application software development for the professional sector. Enterprise solutions prioritizing efficiency without sacrificing humanity.", status: "upcoming" },
    { year: "2029", title: "IoT & Robotics", description: "IoT and robotics exploration for the digital future. Creating physical-digital bridges that assist, not replace, human roles.", status: "upcoming" },
  ],
  [Language.DE]: [
    { year: "Jetzt (2025)", title: "AppScript Entwicklung", description: "Entwicklung für den mittleren bis unteren Markt. Praktische, schnelle Lösungen für KMU.", status: "current" },
    { year: "2026", title: "Web & Mobile Apps", description: "Premium-Nutzererlebnisse mit inklusivem Design für den gehobenen Markt.", status: "upcoming" },
    { year: "2027-2028", title: "Professionelle Software", description: "Unternehmenslösungen, die Effizienz priorisieren, ohne die Menschlichkeit zu opfern.", status: "upcoming" },
    { year: "2029", title: "IoT & Robotik", description: "Physisch-digitale Brücken, die menschliche Rollen unterstützen, nicht ersetzen.", status: "upcoming" },
  ],
  [Language.ES]: [
    { year: "Ahora (2025)", title: "Desarrollo AppScript", description: "Soluciones prácticas y asequibles para PYMES e individuos.", status: "current" },
    { year: "2026", title: "Apps Web y Móviles", description: "Experiencias de usuario premium con diseño inclusivo.", status: "upcoming" },
    { year: "2027-2028", title: "Software Profesional", description: "Soluciones empresariales que priorizan la eficiencia sin sacrificar la humanidad.", status: "upcoming" },
    { year: "2029", title: "IoT y Robótica", description: "Puentes físico-digitales que asisten, no reemplazan, a los humanos.", status: "upcoming" },
  ],
  [Language.NL]: [
    { year: "Nu (2025)", title: "AppScript Ontwikkeling", description: "Praktische oplossingen voor het MKB.", status: "current" },
    { year: "2026", title: "Web & Mobiele Apps", description: "Premium gebruikerservaringen met inclusief ontwerp.", status: "upcoming" },
    { year: "2027-2028", title: "Professionele Software", description: "Bedrijfsoplossingen met een menselijke maat.", status: "upcoming" },
    { year: "2029", title: "IoT & Robotica", description: "Technologie die de mens ondersteunt, niet vervangt.", status: "upcoming" },
  ],
  [Language.JA]: [
    { year: "現在 (2025)", title: "AppScript開発", description: "中小企業向けの実用的で手頃なソリューション。", status: "current" },
    { year: "2026", title: "Web & モバイルアプリ", description: "インクルーシブデザインによるプレミアムなユーザー体験。", status: "upcoming" },
    { year: "2027-2028", title: "プロフェッショナルソフトウェア", description: "人間性を犠牲にせず効率を優先するエンタープライズソリューション。", status: "upcoming" },
    { year: "2029", title: "IoT & ロボティクス", description: "人間を代替するのではなく、支援する物理とデジタルの架け橋。", status: "upcoming" },
  ],
  [Language.ZH]: [
    { year: "现在 (2025)", title: "AppScript 开发", description: "面向中小企业的实用、快速且经济的解决方案。", status: "current" },
    { year: "2026", title: "Web & 移动应用", description: "具有包容性设计的优质用户体验。", status: "upcoming" },
    { year: "2027-2028", title: "专业软件", description: "在不牺牲人性的前提下优先考虑效率的企业解决方案。", status: "upcoming" },
    { year: "2029", title: "物联网 & 机器人", description: "协助而非取代人类角色的物理-数字桥梁。", status: "upcoming" },
  ],
  [Language.KO]: [
    { year: "현재 (2025)", title: "AppScript 개발", description: "중소기업을 위한 실용적이고 저렴한 솔루션.", status: "current" },
    { year: "2026", title: "웹 & 모바일 앱", description: "포용적 디자인을 갖춘 프리미엄 사용자 경험.", status: "upcoming" },
    { year: "2027-2028", title: "전문 소프트웨어", description: "인간성을 희생하지 않고 효율성을 우선시하는 기업용 솔루션.", status: "upcoming" },
    { year: "2029", title: "IoT & 로보틱스", description: "인간을 대체하는 것이 아니라 돕는 물리적-디지털 가교.", status: "upcoming" },
  ],
};

export const FAQs: Record<Language, FAQItem[]> = {
  [Language.ID]: [
    { question: "Apakah AureLab menerima proyek dari luar negeri?", answer: "Ya, AureLab adalah tim remote-first yang bekerja secara global." },
    { question: "Bagaimana cara bergabung?", answer: "Pantau halaman LinkedIn atau Instagram kami untuk lowongan terbaru." },
    { question: "Teknologi apa yang digunakan?", answer: "React, Next.js, Three.js, Python, dan teknologi AI modern." },
    { question: "Layanan konsultasi aksesibilitas?", answer: "Ya, kami membantu perusahaan membuat produk digital inklusif." }
  ],
  [Language.EN]: [
    { question: "Does AureLab accept international projects?", answer: "Yes, we are a remote-first team working globally." },
    { question: "How to join?", answer: "Check our LinkedIn/Instagram for openings." },
    { question: "Tech stack?", answer: "React, Next.js, Three.js, Python, AI." },
    { question: "Accessibility consulting?", answer: "Yes, we help build inclusive products." }
  ],
  [Language.DE]: [{ question: "Internationale Projekte?", answer: "Ja, wir arbeiten global remote." }, { question: "Wie bewerbe ich mich?", answer: "Prüfen Sie LinkedIn/Instagram." }, { question: "Technologien?", answer: "React, Three.js, Python, AI." }, { question: "Barrierefreiheits-Beratung?", answer: "Ja." }],
  [Language.ES]: [{ question: "¿Proyectos internacionales?", answer: "Sí, trabajamos globalmente." }, { question: "¿Cómo unirse?", answer: "Revisa nuestro LinkedIn/Instagram." }, { question: "¿Tecnologías?", answer: "React, Three.js, Python, IA." }, { question: "¿Consultoría?", answer: "Sí." }],
  [Language.NL]: [{ question: "Internationale projecten?", answer: "Ja." }, { question: "Hoe solliciteren?", answer: "LinkedIn/Instagram." }, { question: "Technologieën?", answer: "React, Three.js." }, { question: "Toegankelijkheid?", answer: "Ja." }],
  [Language.JA]: [{ question: "国際プロジェクト？", answer: "はい。" }, { question: "参加方法？", answer: "LinkedIn/Instagram。" }, { question: "技術？", answer: "React, Three.js。" }, { question: "アクセシビリティ？", answer: "はい。" }],
  [Language.ZH]: [{ question: "国际项目？", answer: "是。" }, { question: "加入？", answer: "LinkedIn/Instagram。" }, { question: "技术？", answer: "React, Three.js。" }, { question: "无障碍？", answer: "是。" }],
  [Language.KO]: [{ question: "해외 프로젝트?", answer: "네." }, { question: "채용?", answer: "LinkedIn/Instagram." }, { question: "기술?", answer: "React, Three.js." }, { question: "접근성?", answer: "네." }],
};

const createLocalizedContent = (idContent: any, enContent: any) => {
  return {
    [Language.ID]: idContent,
    [Language.EN]: enContent,
    [Language.DE]: enContent,
    [Language.ES]: enContent,
    [Language.NL]: enContent,
    [Language.JA]: enContent,
    [Language.ZH]: enContent,
    [Language.KO]: enContent
  };
}

export const FOUNDATIONS = createLocalizedContent(
  [
    { title: "Filsafat", desc: "Dasar berpikir dan nilai." },
    { title: "Teknologi", desc: "Alat solusi." },
    { title: "Psikologi", desc: "Memahami manusia." }
  ],
  [
    { title: "Philosophy", desc: "Foundation of thought and value." },
    { title: "Technology", desc: "Tool for solutions." },
    { title: "Psychology", desc: "Understanding humans." }
  ]
);

export const NAME_MEANING = createLocalizedContent(
    [
        { term: "Au", meaning: "Aulia Safitri" },
        { term: "Aure", meaning: "Marcus Aurelius" },
        { term: "Aureum", meaning: "Emas (Latin)" },
        { term: "re", meaning: "Rebirth (Kebangkitan)" },
        { term: "Lab", meaning: "Laboratorium" }
    ],
    [
        { term: "Au", meaning: "Aulia Safitri" },
        { term: "Aure", meaning: "Marcus Aurelius" },
        { term: "Aureum", meaning: "Gold (Latin)" },
        { term: "re", meaning: "Rebirth" },
        { term: "Lab", meaning: "Laboratory" }
    ]
);

export const LOGO_MEANING = createLocalizedContent(
    [
        { symbol: "A", meaning: "Awal & Awareness", description: "\"Awal\" melambangkan keberanian memulai dari ketidakpastian. \"Awareness\" mencerminkan kesadaran diri hasil refleksi hidup." },
        { symbol: "Pohon", meaning: "Pertumbuhan", description: "Melambangkan pertumbuhan sejati yang lahir dari dalam, bukan akibat tekanan dari luar." },
        { symbol: "Sirkuit", meaning: "Digital", description: "Menunjukkan bahwa produk ini adalah hasil dari teknologi digital yang terintegrasi." }
    ],
    [
        { symbol: "A", meaning: "Start & Awareness", description: "\"Start\" symbolizes the courage to begin from uncertainty. \"Awareness\" reflects self-consciousness resulting from life reflection." },
        { symbol: "Tree", meaning: "Growth", description: "Symbolizes true growth born from within, not from external pressure." },
        { symbol: "Circuit", meaning: "Digital", description: "Indicates that this product is the result of integrated digital technology." }
    ]
);

export const PRODUCT_DIRECTIONS = createLocalizedContent(
    [
        { title: "AppScript Development", desc: "Solusi praktis pasar menengah ke bawah.", details: "Pengembangan Appscript untuk pasar menengah ke bawah (fokus saat ini). Solusi automasi sederhana untuk UMKM dan individu." },
        { title: "Web & Mobile Apps", desc: "Ekosistem digital premium.", details: "Pengembangan website/aplikasi mobile untuk pasar menengah ke atas. Fokus pada UI/UX inklusif dan performa tinggi." },
        { title: "Professional Software", desc: "Solusi sektor profesional.", details: "Pengembangan software aplikasi untuk sektor profesional. Sistem Enterprise Resource Planning (ERP) dan manajemen data kompleks." },
        { title: "IoT & Robotics", desc: "Masa depan digital.", details: "Eksplorasi IoT dan robotik untuk masa depan digital. Mengintegrasikan hardware dan software untuk solusi fisik-digital." }
    ],
    [
        { title: "AppScript Development", desc: "Practical solutions for mid-low market.", details: "Appscript development for the mid-to-lower market (current focus). Simple automation solutions for MSMEs and individuals." },
        { title: "Web & Mobile Apps", desc: "Premium digital ecosystems.", details: "Website/mobile application development for the mid-to-upper market. Focusing on inclusive UI/UX and high performance." },
        { title: "Professional Software", desc: "Professional sector solutions.", details: "Application software development for the professional sector. Enterprise Resource Planning (ERP) systems and complex data management." },
        { title: "IoT & Robotics", desc: "Digital future.", details: "IoT and robotics exploration for the digital future. Integrating hardware and software for physical-digital solutions." }
    ]
);

export const LEAVES_MEANING = createLocalizedContent(
    [{ title: "Refleksi", desc: "Berpikir ulang." }, { title: "Relasi", desc: "Hubungan dua arah." }, { title: "Aspirasi", desc: "Masa depan." }],
    [{ title: "Reflection", desc: "Rethinking context." }, { title: "Relation", desc: "Two-way connection." }, { title: "Aspiration", desc: "Future oriented." }]
);

export const MISSIONS = createLocalizedContent(
    ["Sistem inklusif.", "Filsafat & teknologi.", "Empati & relasi.", "Nilai & produk.", "Memberdayakan talenta."],
    ["Inclusive systems.", "Philosophy & tech.", "Empathy & relations.", "Value & product.", "Empowering talent."]
);

export const OPERATING_HOURS = {
  weekdays: "09:00 - 17:00 (WIB / UTC+7)",
  weekend: "Closed",
  note: {
    [Language.ID]: "Keseimbangan kerja-hidup.",
    [Language.EN]: "Work-life balance.",
    [Language.DE]: "Work-Life-Balance.",
    [Language.ES]: "Equilibrio trabajo-vida.",
    [Language.NL]: "Werk-privébalans.",
    [Language.JA]: "ワークライフバランス。",
    [Language.ZH]: "工作与生活的平衡。",
    [Language.KO]: "일과 삶의 균형."
  }
};

export const TEAM_GROUPS: TeamGroup[] = [
  {
    id: 'founder',
    name: 'Founder',
    members: [
      { 
        name: "Aulia Safitri", 
        role: "Founder", 
        origin: "Indonesia",
        reason: "Ingin menciptakan teknologi yang lebih manusiawi dan inklusif.",
        skills: ["Strategic Vision", "Philosophy", "Leadership", "Product Design"],
        instagram: "https://instagram.com",
        linkedin: "https://linkedin.com",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1000&auto=format&fit=crop"
      }
    ]
  },
  {
    id: 'core',
    name: 'AureCore',
    members: [
      { name: "Aditya Firmansyah", role: "Core Member", origin: "Indonesia", reason: "Visi inklusivitas.", skills: ["System Arch"], instagram: "#", linkedin: "#" },
      { name: "Arizka Rahmadina", role: "Core Member", origin: "Indonesia", reason: "Potensi diri.", skills: ["Management"], instagram: "#", linkedin: "#" },
      { name: "Izza Nazatul Liqo' Irzazana", role: "Core Member", origin: "Indonesia", reason: "Tantangan tech.", skills: ["Data"], instagram: "#", linkedin: "#" },
      { name: "Khurrotul Uyun", role: "Core Member", origin: "Indonesia", reason: "Kolaborasi.", skills: ["Community"], instagram: "#", linkedin: "#" }
    ]
  },
  {
    id: 'creative',
    name: 'Creative',
    members: [
      { name: "Arizka Rahmadina", role: "Team Leader", origin: "Indonesia", reason: "Inovasi desain.", skills: ["UI/UX"], instagram: "#", linkedin: "#" },
      { name: "Indah Indriani", role: "Anggota", origin: "Indonesia", reason: "Visual art.", skills: ["Graphic"], instagram: "#", linkedin: "#" },
      { name: "Arlita Kusuma Dewi", role: "Anggota", origin: "Indonesia", reason: "Storytelling.", skills: ["Content"], instagram: "#", linkedin: "#" }
    ]
  },
  {
    id: 'data-cs',
    name: 'Data & CS',
    members: [
      { name: "Izza Nazatul Liqo' Irzazana", role: "Team Leader", origin: "Indonesia", reason: "User success.", skills: ["Analytics"], instagram: "#", linkedin: "#" },
      { name: "Aditya Firmansyah", role: "Anggota", origin: "Indonesia", reason: "Big Data.", skills: ["Statistics"], instagram: "#", linkedin: "#" },
      { name: "Khurrotul Uyun", role: "Anggota", origin: "Indonesia", reason: "User interaction.", skills: ["Support"], instagram: "#", linkedin: "#" },
      { name: "Nindya Venesia Sitanggang", role: "Anggota", origin: "Indonesia", reason: "Support system.", skills: ["CRM"], instagram: "#", linkedin: "#" },
      { name: "Juniarti Fajariatu", role: "Anggota", origin: "Indonesia", reason: "Customer dynamics.", skills: ["Service"], instagram: "#", linkedin: "#" },
      { name: "Yolanda Yosevia", role: "Anggota", origin: "Indonesia", reason: "Startup exp.", skills: ["Adaptability"], instagram: "#", linkedin: "#" }
    ]
  },
  {
    id: 'rnd',
    name: 'R&D',
    members: [
      { name: "Muhammad Hasan Arofid", role: "Team Leader", origin: "Indonesia", reason: "Inovasi.", skills: ["R&D"], instagram: "#", linkedin: "#" },
      { name: "Dimas Albert", role: "Anggota", origin: "Indonesia", reason: "Tech exploration.", skills: ["Coding"], instagram: "#", linkedin: "#" },
      { name: "Iqbal Hambali", role: "Anggota", origin: "Indonesia", reason: "Deep research.", skills: ["Analysis"], instagram: "#", linkedin: "#" },
      { name: "Muhammad Nasruddin", role: "Anggota", origin: "Indonesia", reason: "Product dev.", skills: ["Engineering"], instagram: "#", linkedin: "#" }
    ]
  }
];

export const LEGAL_CONTENT = {
  privacy: { title: "Privacy Policy", content: "<p>Privacy policy content...</p>" },
  terms: { title: "Terms of Service", content: "<p>Terms content...</p>" },
  accessibility: { title: "Accessibility Statement", content: "<p>Accessibility content...</p>" }
};

export const TESTIMONIALS: Testimonial[] = [
  { name: "Sarah Jenkins", role: "CTO", company: "TechFlow", content: "AureLab's inclusive design approach completely transformed how our users interact with our platform. Truly visionary.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" },
  { name: "Budi Santoso", role: "Founder", company: "UMKM Maju", content: "Solusi AppScript yang praktis sangat membantu efisiensi bisnis kami. Timnya sangat suportif.", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150" },
  { name: "Elena Rodriguez", role: "Product Manager", company: "Global Systems", content: "Their understanding of color blindness accessibility is unmatched. A partner that cares.", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150" }
];

const BLOG_POSTS_EN: BlogPost[] = [
  { 
    id: '1', 
    title: "The Ethics of Inclusive AI", 
    excerpt: "Exploring how we can build AI agents that understand human limitations and diversity.",
    content: "Artificial Intelligence often reflects the bias of its creators. At AureLab, we believe that building truly inclusive AI starts with the data we feed it and the constraints we design. <br/><br/>When we talk about 'Human Limitations', we don't mean weaknesses. We mean the beautiful diversity of the human condition—different cognitive processing speeds, visual perceptions, and linguistic capabilities. <br/><br/>This article explores our methodology in training models to recognize and adapt to these variations not as edge cases, but as primary user personas.",
    date: "Oct 12, 2024", 
    author: "Aulia Safitri", 
    category: "Philosophy", 
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=500" 
  },
  { 
    id: '2', 
    title: "Designing for Color Blindness", 
    excerpt: "Practical tips for creating UI systems that don't rely solely on color for information.", 
    content: "Approximately 1 in 12 men and 1 in 200 women have some form of color vision deficiency. Yet, we still see error messages that are only red, or success states that are only green.<br/><br/>In this post, we share our 'Pattern & Position' framework. Instead of just red, use a specific icon and a texture pattern. Instead of just changing color on hover, change position or size.<br/><br/>We'll also share a case study of how we redesigned a dashboard for a logistics client that reduced error rates by 40% simply by stopping the reliance on traffic-light color coding.",
    date: "Sep 28, 2024", 
    author: "Arizka Rahmadina", 
    category: "Design", 
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=500" 
  },
  { 
    id: '3', 
    title: "Future of Remote Work in Indonesia", 
    excerpt: "How AureLab manages a distributed team across the archipelago effectively.",
    content: "Indonesia is an archipelago of over 17,000 islands. Talent is everywhere, but opportunity has historically been centralized in Jakarta. AureLab challenges this.<br/><br/>We operate as a remote-first company, not just to save on office rent, but to tap into diverse perspectives from different cultures within Indonesia. <br/><br/>However, remote work in a developing nation comes with infrastructure challenges. This post details our asynchronous communication protocols and how we maintain a strong company culture without a physical water cooler.",
    date: "Aug 15, 2024", 
    author: "Aditya Firmansyah", 
    category: "Culture", 
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=500" 
  }
];

const BLOG_POSTS_ID: BlogPost[] = [
    {
        id: '1',
        title: "Etika AI yang Inklusif",
        excerpt: "Mengeksplorasi bagaimana kita dapat membangun agen AI yang memahami keterbatasan dan keberagaman manusia.",
        content: "Kecerdasan Buatan seringkali mencerminkan bias penciptanya. Di AureLab, kami percaya bahwa membangun AI yang benar-benar inklusif dimulai dari data yang kami berikan dan batasan yang kami rancang. <br/><br/>Ketika kita berbicara tentang 'Keterbatasan Manusia', kita tidak bermaksud kelemahan. Kami bermaksud pada keindahan keberagaman kondisi manusia—kecepatan pemrosesan kognitif yang berbeda, persepsi visual, dan kemampuan linguistik. <br/><br/>Artikel ini mengeksplorasi metodologi kami dalam melatih model untuk mengenali dan beradaptasi dengan variasi ini bukan sebagai edge cases, tetapi sebagai persona pengguna utama.",
        date: "12 Okt 2024",
        author: "Aulia Safitri",
        category: "Filosofi",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=500"
    },
    {
        id: '2',
        title: "Mendesain untuk Buta Warna",
        excerpt: "Tips praktis untuk membuat sistem UI yang tidak hanya mengandalkan warna untuk informasi.",
        content: "Sekitar 1 dari 12 pria dan 1 dari 200 wanita memiliki kekurangan penglihatan warna. Namun, kita masih melihat pesan error yang hanya berwarna merah, atau status sukses yang hanya berwarna hijau.<br/><br/>Dalam posting ini, kami membagikan kerangka kerja 'Pola & Posisi' kami. Alih-alih hanya merah, gunakan ikon spesifik dan pola tekstur. Alih-alih hanya mengubah warna saat hover, ubah posisi atau ukuran.<br/><br/>Kami juga akan membagikan studi kasus bagaimana kami mendesain ulang dashboard untuk klien logistik yang mengurangi tingkat kesalahan sebesar 40% hanya dengan menghentikan ketergantungan pada kode warna lampu lalu lintas.",
        date: "28 Sep 2024",
        author: "Arizka Rahmadina",
        category: "Desain",
        image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=500"
    },
    {
        id: '3',
        title: "Masa Depan Kerja Remote di Indonesia",
        excerpt: "Bagaimana AureLab mengelola tim yang tersebar di seluruh nusantara secara efektif.",
        content: "Indonesia adalah negara kepulauan dengan lebih dari 17.000 pulau. Talenta ada di mana-mana, tetapi peluang secara historis terpusat di Jakarta. AureLab menantang ini.<br/><br/>Kami beroperasi sebagai perusahaan remote-first, bukan hanya untuk menghemat sewa kantor, tetapi untuk memanfaatkan perspektif beragam dari berbagai budaya di Indonesia. <br/><br/>Namun, kerja remote di negara berkembang hadir dengan tantangan infrastruktur. Postingan ini merinci protokol komunikasi asinkron kami dan bagaimana kami menjaga budaya perusahaan yang kuat tanpa water cooler fisik.",
        date: "15 Agu 2024",
        author: "Aditya Firmansyah",
        category: "Budaya",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=500"
    }
];

export const BLOG_POSTS: Record<Language, BlogPost[]> = {
    [Language.EN]: BLOG_POSTS_EN,
    [Language.ID]: BLOG_POSTS_ID,
    [Language.DE]: BLOG_POSTS_EN,
    [Language.ES]: BLOG_POSTS_EN,
    [Language.NL]: BLOG_POSTS_EN,
    [Language.JA]: BLOG_POSTS_EN,
    [Language.ZH]: BLOG_POSTS_EN,
    [Language.KO]: BLOG_POSTS_EN,
};

export const ALL_PRODUCTS: ProductItem[] = [
  ...PRODUCT_DIRECTIONS[Language.EN], // Include base products
  { title: "AureAudit", desc: "Accessibility Checker", details: "Automated and manual audit tool to ensure your digital product meets WCAG 2.1 AA standards." },
  { title: "Synapse ERP", desc: "Enterprise Management", details: "Modular ERP system designed for manufacturing and logistics with a focus on human-centric UI." },
];
