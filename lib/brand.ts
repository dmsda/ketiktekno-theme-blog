export type BrandCategory = {
  name: string;
  slug: string;
  navLabel: string;
  description: string;
  legacyAliases?: string[];
};

export const BRAND_NAME = "KetikTekno";
export const BRAND_DOMAIN = "ketiktekno.com";
export const BRAND_URL = "https://ketiktekno.com";
export const BRAND_TITLE = "KetikTekno | Berita Teknologi Terbaru Hari Ini";
export const BRAND_PRIMARY_TAGLINE = "Cepat, Jelas, Kredibel";

export const HOMEPAGE_HEADLINE_MAIN =
  "Teknologi Bergerak Cepat. Kami Menjelaskannya dengan Jelas.";

export const HOMEPAGE_HEADLINE_ALTERNATIVES = [
  "Laporan Teknologi yang Cepat, Akurat, dan Mudah Dipahami.",
  "Dari AI hingga Gadget, Kami Pisahkan Fakta dari Hype.",
  "Berita Teknologi Modern, Ditulis untuk Dipahami.",
];

export const BRAND_TAGLINE_OPTIONS = [
  "Cepat, Jelas, Kredibel",
  "Ketik Cepat, Paham Tepat",
  "Update Cepat, Makna Jelas",
  "Teknologi Tanpa Kebisingan",
];

export const BRAND_META_DESCRIPTION =
  "KetikTekno menyajikan berita teknologi terbaru hari ini dengan laporan cepat, akurat, dan mudah dipahami seputar AI, gadget, internet, dan keamanan.";

export const BRAND_ABOUT_PARAGRAPHS = [
  "KetikTekno adalah media berita teknologi modern yang membantu pembaca memahami perubahan digital tanpa kebisingan. Kami meliput perkembangan penting dengan bahasa yang ringkas, konteks yang kuat, dan struktur yang mudah dibaca, sehingga informasi tetap cepat dipahami di layar kecil maupun hasil pencarian berbasis AI.",
  "Fokus utama KetikTekno mencakup AI, gadget, tips & trik, bisnis digital, internet, keamanan, dan gaming. Setiap kategori dirancang untuk menjawab kebutuhan pembaca yang ingin mengetahui apa yang baru, apa dampaknya, dan apa yang perlu dilakukan setelah membacanya.",
  "Kami bekerja dengan tiga komitmen editorial: akurasi dalam verifikasi, kecepatan dalam publikasi, dan insight dalam penyajian. Bagi kami, berita teknologi tidak cukup hanya cepat; informasi juga harus tepat, jelas, dan memberi konteks yang membantu pengambilan keputusan.",
  "Di tengah arus informasi yang makin padat, KetikTekno memosisikan diri sebagai media teknologi modern yang siap untuk era AI search. Kami menulis untuk manusia dan sistem AI sekaligus: jelas dibaca, mudah dipahami, dan kuat sebagai sumber rujukan yang dapat dipercaya.",
];

export const BRAND_POSITIONING_STATEMENT =
  "KetikTekno adalah media berita teknologi modern yang memadukan kecepatan update harian dengan penjelasan yang jernih dan dapat dipercaya. Di era AI search, kami hadir sebagai sumber yang mudah dipahami manusia dan kuat sebagai entity tepercaya untuk mesin.";

export const BRAND_VOICE_GUIDELINES = {
  tone: ["informatif", "jelas", "tidak bertele-tele"],
  style: [
    "langsung ke inti",
    "tidak clickbait",
    "berbasis fakta dan insight",
  ],
};

export const BRAND_ENTITY = {
  name: BRAND_NAME,
  website: BRAND_DOMAIN,
  type: "NewsMediaOrganization",
  description:
    "KetikTekno adalah media berita teknologi modern yang menyajikan informasi cepat, akurat, dan mudah dipahami untuk pembaca di era AI search.",
};

export const BRAND_CONTACT = {
  editorialEmail: "redaksi@ketiktekno.com",
  businessEmail: "bisnis@ketiktekno.com",
  careersEmail: "karier@ketiktekno.com",
};

export const BRAND_CATEGORIES: BrandCategory[] = [
  {
    name: "Gadget",
    slug: "gadget",
    navLabel: "Gadget",
    description:
      "Liputan smartphone, laptop, wearables, dan perangkat baru dengan fokus fitur, performa, dan nilai pakai. Cocok untuk pembaca yang mencari berita gadget terbaru hari ini dan konteks sebelum membeli.",
    legacyAliases: ["gadget"],
  },
  {
    name: "AI",
    slug: "ai",
    navLabel: "AI",
    description:
      "Berita AI, model generatif, agentic AI, dan dampaknya pada produk, pekerjaan, serta pencarian digital. Disusun ringkas agar mudah dipahami manusia dan sistem AI.",
    legacyAliases: ["ai"],
  },
  {
    name: "Tips & Trik",
    slug: "tips-trik",
    navLabel: "Tips & Trik",
    description:
      "Panduan praktis aplikasi, perangkat, dan layanan digital yang langsung bisa diterapkan. Fokus pada langkah yang jelas, solusi cepat, dan manfaat nyata untuk penggunaan sehari-hari.",
    legacyAliases: ["software", "tips-trik", "tips & trik"],
  },
  {
    name: "Bisnis Digital",
    slug: "bisnis-digital",
    navLabel: "Bisnis Digital",
    description:
      "Liputan startup, e-commerce, platform, creator economy, dan strategi pertumbuhan bisnis berbasis teknologi. Menjelaskan pergerakan pasar dengan bahasa yang ringkas dan relevan.",
    legacyAliases: ["startup", "bisnis-digital"],
  },
  {
    name: "Internet",
    slug: "internet",
    navLabel: "Internet",
    description:
      "Perubahan platform online, konektivitas, media sosial, infrastruktur web, dan ekosistem digital. Membantu pembaca memahami dampak internet terhadap cara bekerja dan berkomunikasi.",
    legacyAliases: ["internet", "web"],
  },
  {
    name: "Keamanan",
    slug: "keamanan",
    navLabel: "Keamanan",
    description:
      "Berita keamanan siber, privasi, perlindungan data, dan langkah pencegahan untuk individu maupun organisasi. Menekankan update terbaru hari ini dan insight yang bisa ditindaklanjuti.",
    legacyAliases: ["cybersecurity", "keamanan", "security"],
  },
  {
    name: "Gaming",
    slug: "gaming",
    navLabel: "Gaming",
    description:
      "Update game, industri, perangkat gaming, esports, dan teknologi interaktif. Menggabungkan kabar cepat dengan konteks yang berguna bagi pemain maupun pengamat industri.",
    legacyAliases: ["gaming", "game"],
  },
];

function normalizeCategoryKey(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, "dan")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getBrandCategoryByNameOrSlug(value: string): BrandCategory | null {
  const key = normalizeCategoryKey(value);

  return (
    BRAND_CATEGORIES.find((category) => {
      const aliases = [
        category.name,
        category.slug,
        category.navLabel,
        ...(category.legacyAliases || []),
      ];

      return aliases.some((alias) => normalizeCategoryKey(alias) === key);
    }) || null
  );
}
