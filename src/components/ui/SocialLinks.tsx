import { siFacebook, siInstagram, siWhatsapp, siYoutube } from "simple-icons";
import { site } from "@/content/site";

/**
 * Official brand marks (Simple Icons, CC0) in their real colours,
 * set on white tiles so they read clearly on dark backgrounds.
 */
const links = [
  { label: "Instagram", href: site.social.instagram, path: siInstagram.path, fill: null },
  { label: "YouTube", href: site.social.youtube, path: siYoutube.path, fill: `#${siYoutube.hex}` },
  { label: "Facebook", href: site.social.facebook, path: siFacebook.path, fill: `#${siFacebook.hex}` },
];

const sizes = {
  sm: { list: "gap-1.5", tile: "h-6 w-6 rounded-md", icon: "h-4 w-4" },
  md: { list: "gap-3", tile: "h-12 w-12 rounded-xl ring-1 ring-white/20", icon: "h-6 w-6" },
};

export function SocialLinks({ size = "md" }: { size?: keyof typeof sizes }) {
  const s = sizes[size];
  const gradId = `pc-ig-gradient-${size}`;
  return (
    <ul className={`flex flex-wrap items-center ${s.list}`}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener"
            aria-label={`Prime Care Hospital on ${l.label}`}
            title={l.label}
            className={`grid place-items-center bg-white shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105 ${s.tile}`}
          >
            <svg viewBox="0 0 24 24" className={s.icon} aria-hidden>
              {l.fill === null ? (
                <defs>
                  <radialGradient id={gradId} cx="0.3" cy="1.07" r="1.3">
                    <stop offset="0" stopColor="#FDD86A" />
                    <stop offset="0.1" stopColor="#FDC151" />
                    <stop offset="0.5" stopColor="#E23B70" />
                    <stop offset="1" stopColor="#5B51D8" />
                  </radialGradient>
                </defs>
              ) : null}
              <path d={l.path} fill={l.fill ?? `url(#${gradId})`} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Official WhatsApp glyph, in the current text colour. */
export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d={siWhatsapp.path} />
    </svg>
  );
}
