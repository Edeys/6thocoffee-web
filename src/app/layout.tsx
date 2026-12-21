import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, IBM_Plex_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1f5210",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://6thocoffee.com"),
  title: {
    default: "6 Thọ Coffee · Nông trại & Xưởng chế biến cà phê Di Linh, Lâm Đồng",
    template: "%s · 6 Thọ Coffee",
  },
  description:
    "Công ty TNHH 6 Thọ Coffee — Nông trại cà phê 2 thế hệ (9 ha, hơn 30 năm canh tác) tại triền núi Blah Yằng, Di Linh, Lâm Đồng. OCOP 3 sao, chế biến Natural, Honey, lên men yếm khí (Anaerobic) và rang mộc Hot Air 5 Không theo đơn.",
  keywords: [
    "6 Thọ Coffee",
    "Cà phê Sáu Thọ",
    "cà phê Di Linh",
    "cà phê nguyên chất Lâm Đồng",
    "Robusta Blah Yằng",
    "cà phê OCOP 3 sao",
    "Cold Brew Hoa Đất",
    "Cold Brew Hương Rừng",
    "rang mộc Hot Air",
    "cung ứng sỉ cà phê nguyên chất",
  ],
  authors: [{ name: "Công ty TNHH 6 Thọ Coffee", url: "https://6thocoffee.com/" }],
  creator: "Công ty TNHH 6 Thọ Coffee",
  publisher: "Công ty TNHH 6 Thọ Coffee",
  category: "Food & Beverage",
  alternates: {
    canonical: "https://6thocoffee.com/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    alternateLocale: ["en_US"],
    url: "https://6thocoffee.com/",
    siteName: "6 Thọ Coffee",
    title: "6 Thọ Coffee · Mỗi hạt cà phê mang theo hương vị nhà",
    description:
      "Từ triền núi Blah Yằng, Di Linh đến ly cà phê tử tế — 9 ha nông trại, 2 thế hệ nông phu, OCOP 3 sao, chế biến Natural · Honey · Anaerobic & rang mộc Hot Air 5 Không.",
    images: [
      {
        url: "/images/og-6thocoffee.jpg",
        width: 1200,
        height: 630,
        alt: "6 Thọ Coffee — Nông trại 9 ha và giàn phơi cà phê triền núi Blah Yằng, Di Linh, Lâm Đồng",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "6 Thọ Coffee · From Farm to Cup · Di Linh, Lâm Đồng",
    description:
      "Nông trại & xưởng chế biến cà phê 2 thế hệ tại Di Linh, Lâm Đồng. OCOP 3 sao, hái chín >95%, rang mộc Hot Air theo đơn.",
    images: ["/images/og-6thocoffee.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://6thocoffee.com/#organization",
      name: "Công ty TNHH 6 Thọ Coffee",
      alternateName: ["6 Thọ Coffee", "Sáu Thọ Coffee", "6Tho Coffee & Farm"],
      url: "https://6thocoffee.com/",
      logo: {
        "@type": "ImageObject",
        url: "https://6thocoffee.com/images/logo.png",
      },
      image: "https://6thocoffee.com/images/og-6thocoffee.jpg",
      taxID: "5801526869",
      foundingDate: "2024-12-10",
      founder: {
        "@type": "Person",
        name: "Trần Văn Thọ",
        alternateName: "Chú Sáu Thọ",
        jobTitle: "Nhà sáng lập · Nghệ nhân canh tác & rang mộc",
      },
      employee: [
        {
          "@type": "Person",
          name: "Trần Thị Lệ Bích",
          jobTitle: "Giám đốc điều hành",
        },
      ],
      telephone: "+84388033262",
      email: "6thocoffee@gmail.com",
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+84388033262",
          contactType: "customer service",
          areaServed: "VN",
          availableLanguage: ["Vietnamese", "English"],
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Số 230, Thôn Hiệp Thành 2, Xã Gia Hiệp",
        addressLocality: "Di Linh",
        addressRegion: "Lâm Đồng",
        addressCountry: "VN",
      },
      sameAs: [
        "https://www.facebook.com/6ThoCoffee",
        "https://www.tiktok.com/@6thocoffee",
        "https://shopee.vn/6thocoffee",
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://6thocoffee.com/#farm",
      name: "Nông trại & Xưởng rang 6 Thọ Coffee",
      url: "https://6thocoffee.com/",
      image: "https://6thocoffee.com/images/og-6thocoffee.jpg",
      telephone: "+84388033262",
      email: "6thocoffee@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Số 230, Thôn Hiệp Thành 2, Xã Gia Hiệp",
        addressLocality: "Di Linh",
        addressRegion: "Lâm Đồng",
        addressCountry: "VN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 11.57,
        longitude: 108.07,
      },
      parentOrganization: { "@id": "https://6thocoffee.com/#organization" },
    },
    {
      "@type": "WebSite",
      "@id": "https://6thocoffee.com/#website",
      name: "6 Thọ Coffee",
      url: "https://6thocoffee.com/",
      inLanguage: ["vi", "en"],
      publisher: { "@id": "https://6thocoffee.com/#organization" },
    },
    {
      "@type": "ItemList",
      "@id": "https://6thocoffee.com/#portfolio-list",
      name: "Danh mục cà phê rang mộc & Cold Brew 6 Thọ Coffee",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Product",
            name: "Gu Nguyên Bản — 100% Robusta Núi Blah Yằng Di Linh",
            description:
              "100% Robusta Núi Blah Yằng hái chín >95%, sơ chế Natural phơi nắng tự nhiên, rang mộc Hot Air 5 Không. Đạt chứng nhận OCOP 3 sao huyện Di Linh.",
            image: "https://6thocoffee.com/images/real/prod-nguyen-ban.webp",
            brand: { "@id": "https://6thocoffee.com/#organization" },
            countryOfOrigin: "VN",
            hasCertification: {
              "@type": "Certification",
              name: "Sản phẩm OCOP 3 Sao Huyện Di Linh",
              certificationIdentification: "QĐ 02/QĐ-UBND",
              issuedBy: {
                "@type": "Organization",
                name: "UBND Huyện Di Linh, Tỉnh Lâm Đồng",
              },
            },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Product",
            name: "Gu Sành Điệu — 70% Robusta Blah Yằng & 30% Arabica Cầu Đất",
            description:
              "Cân bằng, êm mượt, ít đắng, chua nhẹ hậu ngọt. Hương chocolate, caramel, trái cây, hoa trắng và gỗ ấm.",
            image: "https://6thocoffee.com/images/real/prod-sanh-dieu.webp",
            brand: { "@id": "https://6thocoffee.com/#organization" },
            countryOfOrigin: "VN",
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Product",
            name: "Gu Phê Mạnh — 80% Robusta Blah Yằng & 20% Culi",
            description:
              "Đậm đà, mạnh mẽ, hậu ngọt, không chua, hàm lượng caffeine > 4%. Phù hợp pha phin đen đá, sữa đá và cà phê muối.",
            image: "https://6thocoffee.com/images/real/prod-phe-manh.webp",
            brand: { "@id": "https://6thocoffee.com/#organization" },
            countryOfOrigin: "VN",
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "Product",
            name: "Gu Hoàn Hảo — 100% Arabica Cầu Đất Sơ Chế Honey",
            description:
              "Thơm, chua thanh, hậu ngọt tinh tế với nốt trái cây, hoa rừng, gỗ ấm, mật ong và trà trắng.",
            image: "https://6thocoffee.com/images/real/prod-hoan-hao.webp",
            brand: { "@id": "https://6thocoffee.com/#organization" },
            countryOfOrigin: "VN",
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "Product",
            name: "Cold Brew Hoa Đất — Hộp 10 túi lọc × 20g",
            description:
              "60% Robusta Anaerobic · 20% Liberica Anaerobic · 20% Arabica Cầu Đất. Ủ lạnh đậm đà, thơm trái cây, êm mượt ít acid.",
            image: "https://6thocoffee.com/images/coldbrew-1.webp",
            brand: { "@id": "https://6thocoffee.com/#organization" },
            countryOfOrigin: "VN",
          },
        },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "Product",
            name: "Cold Brew Hương Rừng — Hộp 10 túi lọc × 20g",
            description:
              "80% Arabica Cầu Đất · 20% Liberica Anaerobic. Ủ lạnh chua nhẹ thanh mát, hương hoa rừng và trái cây chín.",
            image: "https://6thocoffee.com/images/coldbrew-3.webp",
            brand: { "@id": "https://6thocoffee.com/#organization" },
            countryOfOrigin: "VN",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cfToken = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} ${newsreader.variable} ${ibmMono.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/real/hero-drying.webp?v=2"
          imageSrcSet="/images/real/hero-drying-800.webp 800w, /images/real/hero-drying.webp?v=2 1440w"
          imageSizes="100vw"
          fetchPriority="high"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {cfToken && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: cfToken })}
          />
        )}
      </body>
    </html>
  );
}
