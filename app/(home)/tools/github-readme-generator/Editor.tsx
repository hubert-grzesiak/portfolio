"use client";
import { useState } from "react";
import Output from "../Output";
import s from "../tools.module.css";
import { Field } from "../Fields";
import { webUrl } from "../generate";
function escape(text: string) {
  return text.trim().replace(/[\\`*_{}[\]()<>#+.!|~-]/g, "\\$&");
}
function link(name: string, url: URL) {
  return "[" + escape(name) + "](<" + url.href + ">)";
}
export default function Editor() {
  const [name, setName] = useState("Alex");
  const [bio, setBio] = useState(
    "I build accessible web apps and write about performance.",
  );
  const [skills, setSkills] = useState("TypeScript, React, Node.js");
  const [projects, setProjects] = useState(
    "alex/notes | A keyboard-first notes app\nalex/colors | A palette editor",
  );
  const [website, setWebsite] = useState("https://example.com");
  const url = webUrl(website);
  const items = projects
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => {
      const [repo, ...rest] = line.split("|");
      return { id: repo.trim(), text: rest.join("|").trim() };
    });
  const error = !name.trim()
    ? "Add your name."
    : website.trim() && !url
      ? "Use an HTTP or HTTPS website URL."
      : items.some(
            ({ id }) => !/^[-\w]+\/[\w.-]+$/.test(id) || /\/\.{1,2}$/.test(id),
          )
        ? "Enter each GitHub project as owner/repository | description."
        : undefined;
  const tools = skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean)
    .join(" · ");
  const markdown = error
    ? ""
    : [
        "# Hi, I’m " + escape(name),
        escape(bio),
        tools && "## Skills\n\n" + escape(tools),
        items.length > 0 &&
          "## Featured projects\n\n" +
            items
              .map(
                ({ id, text }) =>
                  "- " +
                  link(id, new URL("https://github.com/" + id)) +
                  (text ? " — " + escape(text) : ""),
              )
              .join("\n"),
        url && link("My website", url),
      ]
        .filter(Boolean)
        .join("\n\n") + "\n";
  return (
    <>
      <div className={s.fields}>
        <Field label="Display name" value={name} onChange={setName} />
        <Field label="Bio" value={bio} rows={3} onChange={setBio} />
        <Field
          label="Skills (comma separated)"
          value={skills}
          onChange={setSkills}
        />
        <Field
          label="Projects (owner/repo | description per line)"
          value={projects}
          rows={4}
          onChange={setProjects}
        />
        <Field
          label="Website (optional)"
          value={website}
          onChange={setWebsite}
        />
      </div>
      <div className={s.result}>
        {!error && (
          <div className={s.readme}>
            <h2>Hi, I’m {name}</h2>
            <p>{bio}</p>
            {tools && (
              <>
                <h3>Skills</h3>
                <p>{tools}</p>
              </>
            )}
            {items.length > 0 && <h3>Featured projects</h3>}
            {items.map(({ id, text }, i) => (
              <p key={i}>
                <span>{id}</span>
                {text && " — " + text}
              </p>
            ))}
            {url && <span>My website</span>}
          </div>
        )}
        <Output
          title="README.md"
          value={markdown}
          filename="README.md"
          error={error}
        />
      </div>
    </>
  );
}
