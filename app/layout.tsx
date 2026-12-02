import type { Metadata } from "next";
import { Libre_Caslon_Text, Hanken_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import { PrivacyModalProvider } from "@/components/PrivacyModalContext";
import { siteUrl } from "@/lib/site";
// Google Analytics kullanılmadığı için şu an devre dışı - tekrar
// etkinleştirmek için bu importu ve aşağıdaki <CookieConsentBanner />
// kullanımını geri açın. Banner tercihi localStorage'a yazar; açılırsa
// Gizlilik ve Çerez Politikası'ndaki "çerez kullanılmamaktadır" ifadesi de
// güncellenmelidir (components/legal/PrivacyPolicyContent.tsx).
// import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import "./globals.css";

const libreCaslonText = Libre_Caslon_Text({
  weight: ["400"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-libre-caslon-text",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});

// Material Symbols, KVKK gereği Google Fonts CDN yerine yerelden sunulur.
// Dosya yalnızca kullanılan ikonları içeren bir alt kümedir (icon_names):
// auto_awesome, auto_stories, call, close, location_on, piano, schedule,
// tune, workspace_premium. Yeni bir ikon eklenirse alt küme bu listeye
// eklenerek yeniden indirilmelidir, aksi hâlde ikon yerine metin görünür.
const materialSymbols = localFont({
  src: "./fonts/material-symbols-outlined.woff2",
  variable: "--font-material-symbols",
  weight: "400",
  style: "normal",
  display: "block",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Merkür Müzik ve Sanat Akademisi | Çekmeköy Müzik ve Sanat Kursları",
    template: "%s | Merkür Müzik ve Sanat Akademisi",
  },
  description:
    "Merkür Müzik ve Sanat Akademisi — klasik disiplini modern vizyonla birleştirerek yeteneklerinizi sanata dönüştürüyor.",
  // Renders <meta name="google-site-verification"> in <head> for Search Console.
  verification: {
    google: "geOQBdv-R8UFD0EX82oVx1OwIbH0eovwaooPKy77OAw",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`scroll-smooth snap-y snap-proximity ${libreCaslonText.variable} ${hankenGrotesk.variable} ${materialSymbols.variable}`}
    >
      <body className="font-body">
        <PrivacyModalProvider>
          {children}
          {/* <CookieConsentBanner /> */}
        </PrivacyModalProvider>
      </body>
    </html>
  );
}
