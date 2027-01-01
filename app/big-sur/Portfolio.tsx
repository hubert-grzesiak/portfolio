import { projects } from "@config/projects";
import GlassSurface from "@components/reactbits/GlassSurface";
import { IconArrowDown, IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import ContactBanner from "./ContactBanner";
import Footer from "./Footer";
import Landscape from "./Landscape";
import Navigation, { Link as SectionLink } from "./Navigation";
import Services from "./Services";
import { Journey, Tourist } from "./Journey";
import styles from "./coast.module.css";

const featured = projects.find(
  (project) => project.slug === "pallets-service",
)!;

const selected = [
  {
    project: projects.find((project) => project.slug === "parafia-latowice")!,
    result:
      "Parish staff can now publish weekly notices and Mass intentions on their own.",
  },
  {
    project: featured,
    result:
      "The main content loaded in 1.4 seconds, down from 3.9 in mobile lab tests.",
  },
];

export default function Portfolio({ bay = false }: { bay?: boolean }) {
  return (
    <Journey bay={bay}>
      <Navigation bay={bay} />
      <section id="bay" className={styles.hero} aria-labelledby="name">
        <Landscape bay={bay} />
        <div className={styles.content}>
          <div className={styles.intro}>
            <p className={styles.label}>Software Engineer</p>
            <h1 id="name">Hubert Grzesiak</h1>
            <p className={styles.tagline}>
              Fast websites your team can update.
            </p>
            <SectionLink className={styles.action} href="#work">
              View my work <IconArrowDown aria-hidden="true" />
            </SectionLink>
          </div>
          <Link
            className={styles.featured}
            href={`/case-studies/${featured.slug}`}
          >
            <GlassSurface
              className={styles.lens}
              width="100%"
              height="100%"
              borderRadius={24}
              borderWidth={0.1}
              distortionScale={-138}
              redOffset={0}
              greenOffset={4}
              blueOffset={8}
              blur={8}
              displace={1.5}
              saturation={1.15}
              backgroundOpacity={0.025}
            />
            <span className={styles.label}>Featured project</span>
            <Image
              src={featured.image}
              sizes="(max-width: 700px) 25vw, 23vw"
              alt=""
            />
            <span>
              {featured.name} <IconArrowUpRight aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
      <section
        id="work"
        className={styles.work}
        data-bay={bay}
        aria-labelledby="projects"
      >
        <div className={styles.heading}>
          <div>
            <p className={styles.label}>Selected work</p>
            <h2 id="projects">Featured projects</h2>
          </div>
          <Link className={styles.action} href="/case-studies">
            View all <IconArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.grid}>
          {selected.map(({ project, result }) => (
            <Link
              key={project.slug}
              className={`liquid-glass ${styles.project}`}
              href={`/case-studies/${project.slug}`}
            >
              <div className={styles.screens}>
                <Image
                  src={project.image}
                  sizes="(max-width: 700px) 75vw, 34vw"
                  alt=""
                />
                <Image
                  src={project.mobileImage}
                  sizes="(max-width: 700px) 20vw, 10vw"
                  alt=""
                />
              </div>
              <h3>
                {project.name} <IconArrowUpRight aria-hidden="true" />
              </h3>
              <p>{result}</p>
            </Link>
          ))}
        </div>
        {bay && <Tourist />}
      </section>
      <Services />
      <ContactBanner />
      <Footer passport={bay} />
    </Journey>
  );
}
