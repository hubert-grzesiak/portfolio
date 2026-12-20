import Link from "next/link";
import { ArrowUpRight, Globe, Layers, Link2 } from "lucide-react";
import { catalog, slugs, groups } from "./catalog";
import { ToolHeader, toolMetadata } from "./ToolPage";
import styles from "./tools.module.css";

export const metadata = toolMetadata();

const previews = {
  "agents-md-generator": (
    <div className={styles.code}>
      <span># AGENTS.md</span>
      <br />
      ## Commands
      <br />
      <b>$ npm run test</b>
    </div>
  ),
  "ai-token-counter": (
    <div className={styles.tokens}>
      <b>How</b>
      <b> many</b>
      <b> tokens</b>
      <b>?</b>
    </div>
  ),
  "ai-prompt-builder": (
    <div className={styles.code}>
      <span>›</span> Fix the bug
      <br />
      <b>+ Add a test</b>
    </div>
  ),
  "seo-audit": (
    <div className={styles.checks}>
      <span>✓ &nbsp; Page title</span>
      <br />✓ &nbsp; Meta description
      <br />△ &nbsp; Missing H1
    </div>
  ),
  "open-graph-image-generator": (
    <div className={styles.poster}>
      <small>DESIGN NOTES</small>
      <br />
      The open web.
    </div>
  ),
  "css-gradient-generator": (
    <div className={styles.swatches}>
      <i />
      <i />
      <i />
    </div>
  ),
  "json-to-typescript": (
    <div className={styles.code}>
      <span>type</span> User = {"{"}
      <br />
      &nbsp; name: <b>string</b>
      <br />
      {"}"}
    </div>
  ),
  "github-readme-generator": (
    <div className={styles.code}>
      <span># Hi, I’m Alex</span>
      <br />
      Building for the web
      <br />
      <b>[My projects]</b>
    </div>
  ),
  "meta-tag-generator": (
    <div className={styles.snippet}>
      <span>
        <Globe size={14} /> example.com
      </span>
      <strong>Designing for the web</strong>
      <i />
      <i />
    </div>
  ),
  "glassmorphism-generator": (
    <div className={styles.glass}>
      <Layers size={26} />
      <span>Frosted glass</span>
    </div>
  ),
  "slug-generator": (
    <div className={styles.slug}>
      A Guide to Łódź <span>/a-guide-to-lodz</span>
    </div>
  ),
  "utm-builder": (
    <div className={styles.utm}>
      <Link2 size={20} />{" "}
      <div>
        example.com/
        <br />
        <span>?utm_source=blog</span>
      </div>
    </div>
  ),
  "code-beautifier": (
    <div className={styles.code}>
      <span>const</span> site = {"{"}
      <br />
      &nbsp;&nbsp;title: <b>&quot;Hello&quot;</b>
      <br />
      {"}"}
    </div>
  ),
};
export default function Tools() {
  return (
    <main className={styles.page}>
      <ToolHeader />
      <nav className={styles.categories} aria-label="Tool categories">
        {Object.entries(groups).map(([id, label]) => (
          <a href={"#" + id} key={id}>
            {label}
          </a>
        ))}
      </nav>
      {Object.entries(groups).map(([group, label]) => (
        <section key={group} id={group} className={styles.group}>
          <h2>{label}</h2>
          <ul className={styles.cards}>
            {slugs
              .filter((id) => catalog[id].category === group)
              .map((id) => {
                const tool = catalog[id];
                return (
                  <li key={id}>
                    <Link
                      href={"/tools/" + id}
                      prefetch={false}
                      className={styles.card}
                    >
                      <div className={styles.art} data-tool={id} aria-hidden>
                        {previews[id]}
                      </div>
                      <div className={styles.caption}>
                        <span className={styles.tag}>{tool.category}</span>
                        <h3>
                          {tool.name} <ArrowUpRight size={20} aria-hidden />
                        </h3>
                        <p>{tool.description}</p>
                      </div>
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </main>
  );
}
