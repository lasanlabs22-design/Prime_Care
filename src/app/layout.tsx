import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Geist, Inter, Nunito_Sans, Poppins, Space_Grotesk } from "next/font/google";
import { ContactTransition } from "@/components/intro/ContactTransition";
import { IntroLoader } from "@/components/intro/IntroLoader";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { QuickDock } from "@/components/layout/QuickDock";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { site } from "@/content/site";
import "./globals.css";

// Poppins is kept for the hospital's own name lockup (logo and intro) only.
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], display: "swap" });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const nunito = Nunito_Sans({ variable: "--font-nunito", subsets: ["latin"], weight: ["800"], display: "swap" });
const dmSerif = DM_Serif_Display({ variable: "--font-dm-serif", subsets: ["latin"], weight: "400", display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
// Only for the "Powered by Lasan Labs" signature in the footer.
const grotesk = Space_Grotesk({ variable: "--font-space-grotesk", weight: "600", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, Tirupati | ${site.descriptor}`,
    template: `%s | ${site.name}, Tirupati`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  // Share card image comes from app/opengraph-image.jpg and app/twitter-image.jpg.
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}, Tirupati | ${site.tagline}`,
    description: site.shareDescription,
    url: "/",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}, Tirupati | ${site.tagline}`,
    description: site.shareDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#36103b",
};

// Runs before paint: flags JS, and decides whether the intro plays
// (first visit this session, motion allowed) so the page never flashes.
// Also strips attributes some extensions inject (e.g. bis_skin_checked),
// which otherwise break hydration.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');var seen=false;try{seen=!!sessionStorage.getItem('pc-intro')}catch(e){}
var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;d.setAttribute('data-intro',(seen||r)?'done':'play');
var F=/^(bis_|__processed_)/;function clean(el){if(!el.attributes)return;for(var i=el.attributes.length-1;i>=0;i--){var n=el.attributes[i].name;if(F.test(n))el.removeAttribute(n);}}
function deep(el){clean(el);if(el.querySelectorAll){var all=el.querySelectorAll('*');for(var j=0;j<all.length;j++)clean(all[j]);}}
var mo=new MutationObserver(function(ms){for(var k=0;k<ms.length;k++){var m=ms[k];if(m.type==='attributes'){if(F.test(m.attributeName))m.target.removeAttribute(m.attributeName);}else{for(var a=0;a<m.addedNodes.length;a++){if(m.addedNodes[a].nodeType===1)deep(m.addedNodes[a]);}}}});
mo.observe(d,{childList:true,subtree:true,attributes:true});deep(d);
window.addEventListener('load',function(){setTimeout(function(){mo.disconnect();},4000);});})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: [site.phone, site.phone2],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: "Tirupati",
    addressRegion: "Andhra Pradesh",
    postalCode: site.address.postalCode,
    addressCountry: "IN",
  },
  medicalSpecialty: ["Obstetric", "Gynecologic", "Surgical", "Musculoskeletal", "Urologic"],
  sameAs: [site.social.instagram, site.social.youtube, site.social.facebook],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={[poppins, inter, geist, nunito, dmSerif, grotesk].map((f) => f.variable).join(" ")} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-dvh bg-bg text-ink">
        <a href="#main" className="fixed top-4 left-4 z-[110] -translate-y-24 rounded-lg bg-brand px-5 py-3 text-sm font-bold text-white transition-transform focus:translate-y-0">
          Skip to content
        </a>
        <IntroLoader />
        <ContactTransition />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <QuickDock />
        <MobileActionBar />
        <RevealObserver />
      </body>
    </html>
  );
}
