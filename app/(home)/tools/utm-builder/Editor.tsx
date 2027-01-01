"use client";
import { useState } from "react";
import Output from "../Output";
import s from "../tools.module.css";
import { campaignUrl, webUrl } from "../generate";

export default function Editor() {
  const [page, setPage] = useState("https://example.com/guide?lang=en#map");
  const [tags, setTags] = useState({
    source: "newsletter",
    medium: "email",
    campaign: "summer-guide",
    term: "",
    content: "",
  });
  const url = webUrl(page);
  const error = !url
    ? "Enter a full URL starting with http:// or https://."
    : !tags.source.trim() || !tags.medium.trim() || !tags.campaign.trim()
      ? "Add a source, medium and campaign name."
      : undefined;
  return (
    <>
      <div className={s.fields}>
        <label>
          Destination URL
          <input
            type="url"
            value={page}
            onChange={(e) => setPage(e.target.value)}
          />
        </label>
        <div className={s.row}>
          <label>
            Source
            <input
              value={tags.source}
              onChange={(e) => setTags({ ...tags, source: e.target.value })}
            />
          </label>
          <label>
            Medium
            <input
              value={tags.medium}
              onChange={(e) => setTags({ ...tags, medium: e.target.value })}
            />
          </label>
        </div>
        <label>
          Campaign name
          <input
            value={tags.campaign}
            onChange={(e) => setTags({ ...tags, campaign: e.target.value })}
          />
        </label>
        <div className={s.row}>
          <label>
            Term (optional)
            <input
              placeholder="Keyword"
              value={tags.term}
              onChange={(e) => setTags({ ...tags, term: e.target.value })}
            />
          </label>
          <label>
            Content (optional)
            <input
              placeholder="Button or placement"
              value={tags.content}
              onChange={(e) => setTags({ ...tags, content: e.target.value })}
            />
          </label>
        </div>
      </div>
      <div className={s.result}>
        <Output
          title="Campaign URL"
          value={url ? campaignUrl(url, tags) : ""}
          error={error}
        />
        {!error && (
          <dl className={s.summary}>
            {Object.entries(tags)
              .filter(([, value]) => value.trim())
              .map(([key, value]) => (
                <div key={key}>
                  <dt>utm_{key}</dt>
                  <dd>{value.trim()}</dd>
                </div>
              ))}
          </dl>
        )}
      </div>
    </>
  );
}
