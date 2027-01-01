export const paths = { en: "/resume", pl: "/resume/pl" };
export type Language = keyof typeof paths;

export function resumeContent(lang: Language) {
  const pl = lang === "pl";
  return {
    title: pl
      ? "Hubert Grzesiak | CV - Software Engineer"
      : "Hubert Grzesiak | Software Engineer Resume",
    description: pl
      ? "Hubert Grzesiak, Software Engineer. Doświadczenie w Certifier i Helpfind, projekty w React i Next.js oraz wyniki optymalizacji stron. Pobierz CV w PDF."
      : "Hubert Grzesiak, Software Engineer based in Poland. Explore my work at Certifier and Helpfind, React and Next.js projects and web performance results. Download my CV.",
    pdf: `/RESUME_${lang.toUpperCase()}_Hubert_Grzesiak.pdf`,
    summary: pl
      ? "W Certifier tworzę dostępne interfejsy. Po przebudowie strony Pallets Service czas wyświetlenia głównej treści (LCP) w teście mobilnym spadł"
      : "I build accessible interfaces at Certifier and help clients speed up their websites. After I rebuilt the Pallets Service site, mobile LCP in lab tests dropped",
    result: pl ? "z 3,9 do 1,4 s." : "from 3.9 to 1.4 seconds.",
    experience: [
      {
        title: pl
          ? "Software Engineer w Certifier"
          : "Software Engineer at Certifier",
        period: pl ? "sie 2025 – obecnie" : "Aug 2025 – Present",
        details: pl
          ? [
              "Dbam o dostępność komponentów używanych w różnych częściach aplikacji.",
              "Optymalizuję renderowanie interfejsu i rozwijam architekturę frontendu.",
            ]
          : [
              "Build accessible UI components for the shared design system.",
              "Optimize rendering and maintain the frontend architecture across product modules.",
            ],
      },
      {
        title: pl
          ? "Software Engineer, freelance"
          : "Freelance Software Engineer",
        period: pl ? "sty 2025 – lip 2025" : "Jan 2025 – Jul 2025",
        details: pl
          ? [
              "Współtworzyłem bnp.global, platformę w Next.js z płatnościami, mapami i obsługą e-booków. Korzystało z niej ponad 500 osób dziennie.",
              "Zbudowałem stronę dla salonu spa z panelem CMS i zoptymalizowałem ją pod kątem SEO.",
            ]
          : [
              "Co-built bnp.global, a Next.js platform serving 500+ daily users. The platform handles payments, interactive maps and e-book management.",
              "Built a responsive Next.js website for a spa with a CMS and handled technical SEO.",
            ],
      },
      {
        title: pl
          ? "Junior Software Engineer w Helpfind"
          : "Junior Software Engineer at Helpfind",
        period: pl ? "sty 2024 – sty 2025" : "Jan 2024 – Jan 2025",
        details: pl
          ? [
              "Wraz z zespołem przeniosłem ponad połowę systemu CRM z PHP do React i TypeScript, korzystając z REST API.",
              "Stworzyłem ponad 30 komponentów React, co skróciło pracę nad nowymi funkcjami o ok. 10–15%.",
              "Z projektantami i zespołem SEO wdrożyłem co najmniej 5 stron kampanii w Next.js.",
            ]
          : [
              "Helped migrate over half of a PHP CRM to React and TypeScript using REST APIs.",
              "Built 30+ reusable React components, cutting feature development time by an estimated 10–15%.",
              "Launched 5+ Next.js landing pages with designers and SEO specialists.",
            ],
      },
      {
        title: pl
          ? "Staż programistyczny w Helpfind"
          : "Software Engineering Intern at Helpfind",
        period: pl ? "sty 2023 – sty 2024" : "Jan 2023 – Jan 2024",
        details: pl
          ? [
              "Naprawiałem błędy interfejsu, tworzyłem komponenty React i uczestniczyłem w przeglądach kodu. Po stażu awansowałem na stanowisko Junior Software Engineer.",
            ]
          : [
              "Earned a promotion to Junior Software Engineer after building React components, fixing UI bugs and reviewing code with senior engineers.",
            ],
      },
    ],
    projects: [
      {
        name: "parafialatowice.pl",
        slug: "parafia-latowice",
        stack: "Next.js, Supabase, Cloudinary",
        detail: pl
          ? "W dwuosobowym zespole przeprojektowałem cały serwis i przebudowałem jego architekturę. Stworzyliśmy panel CMS, w którym parafia samodzielnie publikuje ogłoszenia i intencje mszalne. Dane z Google Search Console potwierdzają duży ruch organiczny."
          : "A teammate and I redesigned the site and rebuilt its architecture. Our custom CMS lets parish staff publish weekly notices and Mass intentions on their own. Google Search Console shows high organic traffic.",
      },
      {
        name: "Pallets Service",
        slug: "pallets-service",
        stack: "Astro, React, Tailwind CSS",
        detail: pl
          ? "Wdrożyłem trzy wersje językowe i formularz zapytania o wycenę. W teście na komputerze strona główna przy pierwszej wizycie pobrała o 86% mniej danych (419 KB zamiast 3022 KB)."
          : "Added a quote request form and support for three languages. In desktop lab tests, the homepage transferred 86% less data on the first visit, down from 3,022 KB to 419 KB.",
      },
    ],
    skills: [
      [pl ? "Języki" : "Languages", "TypeScript, JavaScript, SQL, HTML, CSS"],
      ["Frontend", "React, Next.js, Astro, Tailwind CSS, Storybook"],
      [
        pl ? "Backend i narzędzia" : "Backend & tools",
        "Node.js, REST API, Prisma, PostgreSQL, MongoDB, Git, Cypress, Vercel",
      ],
      [
        pl ? "Jakość stron" : "Web quality",
        pl
          ? "Dostępność cyfrowa, Core Web Vitals, techniczne SEO"
          : "Accessibility, Core Web Vitals, Technical SEO",
      ],
    ],
    education: pl
      ? "Inżynier informatyki, Uniwersytet Kaliski"
      : "Engineer’s degree in Computer Science (inż.), University of Kalisz",
    studies: pl ? "paź 2021 – mar 2025" : "Oct 2021 – Mar 2025",
  };
}
