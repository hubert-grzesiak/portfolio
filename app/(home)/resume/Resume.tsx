import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { GlassOrb, OrbitRings } from "@components/v3/shared/Decor";
import ResumePortrait from "@components/v3/resume/ResumePortrait";
import { siteConfig } from "@/config/site";
import styles from "./resume.module.css";

import { paths, resumeContent, type Language } from "./content";

export function resumeMetadata(lang: Language): Metadata {
  const { title, description, pdf } = resumeContent(lang);
  return {
    title,
    description,
    alternates: {
      canonical: paths[lang],
      languages: { ...paths, "x-default": paths.en },
      types: { "application/pdf": pdf },
    },
    openGraph: {
      title,
      description,
      url: paths[lang],
      type: "profile",
      locale: lang === "pl" ? "pl_PL" : "en_US",
      firstName: "Hubert",
      lastName: "Grzesiak",
      images: ["/api/og?title=" + encodeURIComponent(title)],
    },
  };
}

const card = "liquid-glass rounded-[30px] p-6 sm:p-9";
const sectionTitle = "font-display text-[42px] leading-none sm:text-[52px]";
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function Resume({ lang }: { lang: Language }) {
  const pl = lang === "pl";
  const {
    title,
    pdf,
    summary,
    result,
    experience,
    projects,
    skills,
    education,
    studies,
  } = resumeContent(lang);
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: siteConfig.url + paths[lang],
    inLanguage: lang,
    name: title,
    mainEntity: {
      "@type": "Person",
      "@id": siteConfig.url + "/#person",
      name: siteConfig.author,
      jobTitle: siteConfig.role,
      url: siteConfig.url,
      sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
      worksFor: { "@type": "Organization", name: "Certifier" },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Kalisz",
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: education,
      },
      knowsAbout: skills.flatMap(([, list]) => list.split(", ")),
    },
  };

  return (
    <main
      lang={lang}
      className={`${styles.resume} relative mx-auto max-w-[1160px] px-5 pt-32 pb-16 text-white sm:px-6 sm:pt-40`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 overflow-clip print:hidden"
        aria-hidden="true"
      >
        <GlassOrb
          hue="blue"
          className="absolute top-20 -left-36 h-[480px] w-[480px] opacity-70"
        />
        <OrbitRings className="absolute top-[360px] -right-56 h-[480px] w-[480px] opacity-60" />
      </div>
      <article className="relative grid items-start gap-6 lg:grid-cols-[350px_minmax(0,1fr)]">
        <header
          className={`${card} min-w-0 lg:top-28 lg:[@media(min-height:800px)]:sticky`}
        >
          <div className="mb-6 flex items-start justify-between gap-3 print:hidden">
            <div className="max-w-[148px] min-w-0">
              <ResumePortrait />
            </div>
            <nav
              aria-label={pl ? "Język CV" : "Resume language"}
              className="inline-flex shrink-0 rounded-full border border-white/15 bg-black/20 p-1 text-xs font-semibold"
            >
              {(["en", "pl"] as const).map((code) => (
                <Link
                  key={code}
                  href={paths[code]}
                  hrefLang={code}
                  lang={code}
                  aria-label={code === "pl" ? "Polski" : "English"}
                  aria-current={lang === code ? "page" : undefined}
                  className={`rounded-full px-3 py-2 text-white/80 uppercase hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-black ${focus}`}
                >
                  {code}
                </Link>
              ))}
            </nav>
          </div>
          <h1 className="font-display text-[clamp(38px,12vw,48px)] leading-none text-balance">
            {siteConfig.author}
          </h1>
          <a className={styles.portfolio} href={siteConfig.url}>
            hubertgrzesiak.com
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <p className="mt-3 text-lg font-semibold text-blue-200">
            {siteConfig.role}{" "}
            <span className={styles.stack}>React · Next.js · TypeScript</span>
          </p>
          <div className="mt-1 text-[15px] text-white/70">
            {pl ? "Polska" : "Poland"}
          </div>
          <address className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/15 pt-5 text-sm not-italic">
            <a
              href={`mailto:${siteConfig.email}`}
              className={`flex w-full items-center gap-2 break-all hover:underline ${focus}`}
            >
              <Mail
                size={16}
                aria-hidden="true"
                className="shrink-0 print:hidden"
              />
              {siteConfig.email}
            </a>
            {[
              ["LinkedIn", siteConfig.links.linkedin],
              ["GitHub", siteConfig.links.github],
            ].map(([label, url]) => (
              <a
                key={url}
                href={url}
                className={`inline-flex items-center gap-1 hover:underline ${focus}`}
              >
                <span className="print:hidden">{label}</span>
                <span className="hidden print:inline">
                  {url.replace(/^https:\/\/(www\.)?|\/$/g, "")}
                </span>
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="print:hidden"
                />
              </a>
            ))}
          </address>
          <a
            href={pdf}
            download
            className={`mt-6 flex h-12 items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-black hover:bg-white/90 print:hidden ${focus}`}
          >
            <Download size={17} aria-hidden="true" />{" "}
            {pl ? "Pobierz CV (PDF)" : "Download resume (PDF)"}
          </a>
        </header>
        <div className="min-w-0 space-y-6">
          <section className={card}>
            <p className="mb-8 text-lg leading-relaxed text-white/85">
              {summary}{" "}
              <strong className="font-semibold text-white">{result}</strong>
            </p>
            <h2 className={sectionTitle}>
              {pl ? "Doświadczenie" : "Experience"}
            </h2>
            <div className="mt-7 space-y-7">
              {experience.map(({ title, period, details }) => (
                <div key={period} className="border-t border-white/15 pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="text-[18px] font-semibold tracking-tight">
                      {title}
                    </h3>
                    <span className="text-[13px] text-white/65">{period}</span>
                  </div>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-white/75 marker:text-blue-300">
                    {details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          <section className={card}>
            <h2 className={sectionTitle}>
              {pl ? "Wybrane projekty" : "Selected projects"}
            </h2>
            {projects.map(({ name, slug, stack, detail }) => (
              <div key={slug} className="mt-7">
                <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <a
                    href={`${siteConfig.url}/case-studies/${slug}`}
                    className={`inline-flex items-center gap-1 text-lg font-semibold text-blue-200 hover:underline ${focus}`}
                  >
                    {name}
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="print:hidden"
                    />
                  </a>
                  <span className="text-[13px] text-white/65">{stack}</span>
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">
                  {detail}
                </p>
              </div>
            ))}
          </section>
          <section className={card}>
            <h2 className={sectionTitle}>
              {pl ? "Umiejętności techniczne" : "Technical skills"}
            </h2>
            <dl className="mt-7 space-y-4">
              {skills.map(([label, list]) => (
                <div key={label} className="text-[15px] leading-relaxed">
                  <dt className="font-semibold">{label}</dt>
                  <dd className="text-white/75">{list}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className={card}>
            <h2 className={sectionTitle}>
              {pl ? "Wykształcenie" : "Education"}
            </h2>
            <div className="mt-7 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold">{education}</h3>
              <span className="text-[13px] text-white/65">{studies}</span>
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
