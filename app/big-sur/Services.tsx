import GithubContributionCalendar from "@components/github/GithubContributionCalendar";
import { PORTRAIT_SRC } from "@lib/portrait";
import {
  IconArrowUpRight,
  IconBrowser,
  IconChartInfographic,
  IconMailOpened,
  IconWriting,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { Link as SectionLink } from "./Navigation";
import styles from "./roadtrip.module.css";
import coast from "./coast.module.css";

const services = [
  {
    icon: IconBrowser,
    title: "Websites & web apps",
    description:
      "I turn your designer’s layouts into fast, accessible pages. A custom editor lets your team update prices, add products and publish news.",
  },
  {
    icon: IconChartInfographic,
    title: "SEO & performance audits",
    description:
      "I find slow pages and gaps in search indexing. After the fixes, I compare load times and track how much traffic comes from search.",
  },
  {
    icon: IconMailOpened,
    title: "Marketing & email campaigns",
    description:
      "I build landing pages and email campaigns with your marketing team. I set up tracking so you can see which campaigns bring in inquiries.",
  },
  {
    icon: IconWriting,
    title: "Blog automation",
    description:
      "I connect AI drafting tools to your CMS. Your editors can review and schedule more posts without copying drafts between tools.",
  },
];

const roles = [
  {
    company: "Certifier",
    period: "Aug 2025 – Present",
    title: "Software Engineer",
    detail:
      "I build accessible components for the shared design system and improve how quickly the interface responds across the product.",
  },
  {
    company: "Freelance",
    period: "Jan – Jul 2025",
    title: "Software Engineer",
    detail:
      "I helped build bnp.global, a platform serving over 500 people a day. I also built a website that lets a spa manage its own content.",
  },
  {
    company: "Helpfind",
    period: "Jan 2023 – Jan 2025",
    title: "Intern → Junior Software Engineer",
    detail:
      "I launched at least five landing pages with designers and SEO specialists. I built 30+ reusable components as we moved the CRM from PHP to React.",
  },
];

export default function Services() {
  return (
    <>
      <section
        id="services"
        aria-labelledby="services-title"
        className={styles.services}
      >
        <div className={styles.columns}>
          <div className={styles.lead}>
            <p className={coast.label}>Services</p>
            <h2 id="services-title">What I do</h2>
            <p className={styles.summary}>
              I help businesses reach new customers online and give their teams
              the tools to keep the site up to date.
            </p>
            <SectionLink className={coast.action} href="#contact">
              Discuss a project <IconArrowUpRight aria-hidden="true" />
            </SectionLink>
          </div>
          <div className={styles.offer}>
            {services.map(({ title, description, icon: Icon }) => (
              <article key={title}>
                <Icon aria-hidden="true" stroke={1.5} />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div className={styles.valley} aria-hidden="true">
        <Image
          src="/big-sur/yosemite.webp"
          width={2172}
          height={724}
          unoptimized
          alt=""
        />
      </div>
      <section
        id="experience"
        className={styles.experience}
        aria-labelledby="experience-title"
      >
        <div className={styles.columns}>
          <div className={styles.lead}>
            <p className={coast.label}>Career</p>
            <h2 id="experience-title">Work experience</h2>
            <div className={styles.bio}>
              <Image
                src={PORTRAIT_SRC}
                width={90}
                height={90}
                alt="Hubert Grzesiak"
              />
              <div>
                <p>Software engineer based in Poland</p>
                <Link href="/resume" className={coast.action}>
                  View resume <IconArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
          <ol className={styles.timeline}>
            {roles.map(({ company, period, title, detail }) => (
              <li key={company}>
                <header>
                  <h3>{company}</h3>
                  <span>{period}</span>
                </header>
                <p className={styles.role}>{title}</p>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <section id="github" aria-label="GitHub activity">
          <GithubContributionCalendar
            className={styles.calendar}
            colorScheme="light"
          />
        </section>
      </section>
    </>
  );
}
