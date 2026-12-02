import React from "react";
import Typography from "../Typography";
import { socials } from "@components/icons/socials";
import { cn } from "@lib/utils";

const Footer = ({ className }: { className?: string }) => {
  const currentYear = new Date().getFullYear();
  return (
    <footer
      className={cn(
        "bg-white-900 px-6 py-[48px] dark:bg-black-200 md:px-[30px] md:py-[52px]",
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-[1270px] flex-col justify-between border-white-800 dark:border-black-300 md:flex-row md:border-t md:pt-8">
        <div className="flex flex-col items-center gap-2 pb-4 md:items-start md:pb-0">
          <div className="flex flex-wrap items-center justify-center gap-5 text-[14px] text-black-400 dark:text-white/60 md:justify-start">
            <a href="/" className="transition-colors hover:text-black dark:hover:text-white">
              Home
            </a>
            <a href="/about" className="transition-colors hover:text-black dark:hover:text-white">
              About
            </a>
            <a href="/case-studies" className="transition-colors hover:text-black dark:hover:text-white">
              Case Studies
            </a>
            <a href="/blog" className="transition-colors hover:text-black dark:hover:text-white">
              Blog
            </a>
            <a href="/developers" className="transition-colors hover:text-black dark:hover:text-white">
              Developers
            </a>
            <a href="/resume" className="transition-colors hover:text-black dark:hover:text-white">
              Resume
            </a>
            <a href="/contact" className="transition-colors hover:text-black dark:hover:text-white">
              Contact
            </a>
            <a href="/privacy" className="transition-colors hover:text-black dark:hover:text-white">
              Privacy
            </a>
          </div>
          <Typography
            variant={"body-regular"}
            className="text-center text-[14px] leading-[24px] text-black-400 dark:text-white/40 md:text-left"
          >
            © {currentYear} Hubert Grzesiak. All rights reserved.
          </Typography>
        </div>
        <div className="flex w-full justify-center gap-6 md:w-auto md:justify-normal">
          {socials.map((item) => {
            const Icon = item.icon;
            return (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.name} link`}
                key={item.name}
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
