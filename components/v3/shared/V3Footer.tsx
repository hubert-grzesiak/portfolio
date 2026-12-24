import { Github, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";
import { DevilFruit } from "@components/v3/shared/Decor";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "News", href: "/news" },
  { label: "Developers", href: "/developers" },
  { label: "Tools", href: "/tools" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hubertgrzesiakjs/", icon: Linkedin },
  { label: "GitHub", href: "https://github.com/hubert-grzesiak", icon: Github },
  { label: "Instagram", href: "https://www.instagram.com/habincjusz/", icon: Instagram },
];

const V3Footer = () => (
  <footer className="px-5 pt-8 pb-8 sm:px-6">
    <div className="liquid-glass mx-auto flex max-w-[1120px] flex-col gap-6 rounded-[28px] px-6 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
      <div className="shrink-0">
        <p className="text-[15px] font-semibold text-white">Hubert Grzesiak</p>
        {/* year is fixed at build time; the site is rebuilt on every deploy */}
        <p className="mt-1 flex items-center gap-1.5 text-[13px] whitespace-nowrap text-white/60">
          © {new Date().getFullYear()} · Software Engineer
          <span title="Ope Ope no Mi" className="inline-flex">
            <DevilFruit detail={false} className="h-4 w-4" />
          </span>
        </p>
      </div>

      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-white/70">
          {links.map((link) => (
            <li key={link.href}>
              <Link className="transition-colors hover:text-white" prefetch={link.href === "/news" || link.href === "/tools" ? false : null} href={link.href}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex gap-2">
        {socials.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            className="liquid-glass grid h-10 w-10 place-items-center rounded-full text-white/75 transition-colors hover:text-white"
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
          >
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default V3Footer;
