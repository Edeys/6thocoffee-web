import type { Metadata } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://6thocoffee.com"),
  title: "6 Thọ Coffee · Nông trại & Xưởng chế biến cà phê Di Linh, Lâm Đồng",
  description:
    "Công ty TNHH 6 Thọ Coffee — Nông trại cà phê 2 thế hệ (9 ha, hơn 30 năm canh tác) tại triền núi Blah Yằng, Di Linh, Lâm Đồng. OCOP 3 sao, chế biến Natural, Honey, lên men yếm khí và rang mộc theo đơn.",
  alternates: {
    canonical: "https://6thocoffee.com/",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://6thocoffee.com/",
    siteName: "6 Thọ Coffee",
    title: "6 Thọ Coffee · Mang theo hương vị nhà",
    description:
      "Từ triền núi Blah Yằng, Di Linh đến ly cà phê tử tế — 9 ha nông trại, 2 thế hệ nông phu, OCOP 3 sao, rang mộc 5 Không theo ngày đặt.",
    images: [
      {
        url: "/images/farmer.webp",
        width: 1200,
        height: 675,
        alt: "Thu hái quả cà phê chín đỏ tại nông trại 6 Thọ Coffee, Di Linh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "6 Thọ Coffee · From Farm to Cup",
    description:
      "Nông trại & xưởng chế biến cà phê 2 thế hệ tại Di Linh, Lâm Đồng. OCOP 3 sao, hái chín >95%, rang mộc theo đơn.",
    images: ["/images/farmer.webp"],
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
      logo: "https://6thocoffee.com/images/logo.png",
      taxID: "5801526869",
      telephone: "+84388033262",
      email: "6thocoffee@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Số 230, Thôn Hiệp Thành 2, Xã Gia Hiệp",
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
      "@type": "WebSite",
      name: "6 Thọ Coffee",
      url: "https://6thocoffee.com/",
      inLanguage: ["vi", "en"],
      publisher: { "@id": "https://6thocoffee.com/#organization" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} ${newsreader.variable} ${ibmMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
