import { siFacebook, siInstagram, siYoutube } from "simple-icons";
import { site } from "@/content/site";

/**
 * Official brand marks (Simple Icons, CC0) in their real colours,
 * set on white tiles so they read clearly on the dark footer.
 */
const links = [
  { label: "Instagram", href: site.social.instagram, path: siInstagram.path, fill: "url(#pc-ig-gradient)" },
  { label: "YouTube", href: site.social.youtube, path: siYoutube.path, fill: `#${siYoutube.hex}` },
  { label: "Facebook", href: site.social.facebook, path: siFacebook.path, fill: `#${siFacebook.hex}` },
];

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener"
            aria-label={`Prime Care Hospital on ${l.label}`}
            title={l.label}
            className="group grid h-12 w-12 place-items-center rounded-xl bg-white shadow-sm ring-1 ring-white/20 transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105"
          >
            <span className="grid place-items-center">
              <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
                {l.label === "Instagram" ? (
                  <defs>
                    <radialGradient id="pc-ig-gradient" cx="0.3" cy="1.07" r="1.3">
                      <stop offset="0" stopColor="#FDD86A" />
                      <stop offset="0.1" stopColor="#FDC151" />
                      <stop offset="0.5" stopColor="#E23B70" />
                      <stop offset="1" stopColor="#5B51D8" />
                    </radialGradient>
                  </defs>
                ) : null}
                <path d={l.path} fill={l.fill} />
              </svg>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
