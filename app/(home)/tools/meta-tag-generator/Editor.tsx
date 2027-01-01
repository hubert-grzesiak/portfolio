"use client";
import { useState } from "react";
import Output from "../Output";
import s from "../tools.module.css";
import { metaTags, webUrl } from "../generate";
export default function Editor() {
  const [title, setTitle] = useState("A weekend in Lisbon | City Notes");
  const [description, setDescription] = useState(
    "Walk from Alfama to the river, find a quiet spot for lunch and catch the last ferry back. A two-day itinerary with a map and opening hours.",
  );
  const [page, setPage] = useState("https://example.com/lisbon");
  const [image, setImage] = useState("");
  const url = webUrl(page),
    picture = webUrl(image);
  const error =
    !title.trim() || !description.trim()
      ? "Add a title and description."
      : !url || url.hash
        ? "Enter a full HTTP or HTTPS page URL without an anchor."
        : image.trim() && !picture
          ? "Enter a full HTTP or HTTPS image URL."
          : undefined;
  return (
    <>
      <div className={s.fields}>
        <label>
          Page URL
          <input
            type="url"
            value={page}
            onChange={(e) => setPage(e.target.value)}
          />
        </label>
        <label>
          Page title <small>{Array.from(title).length} characters</small>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label>
          Description <small>{Array.from(description).length} characters</small>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <label>
          Social image URL (optional)
          <input
            type="url"
            value={image}
            placeholder="https://example.com/cover.jpg"
            onChange={(e) => setImage(e.target.value)}
          />
        </label>
        <p className={s.hint}>
          Image URLs go into the tags. The preview uses a placeholder so your
          browser never requests the image.
        </p>
      </div>
      <div className={s.result}>
        <div aria-label="Search preview" className={s.preview}>
          <span>
            {url?.hostname}{" "}
            {url && url.pathname !== "/" && url.pathname.replaceAll("/", " › ")}
          </span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div aria-label="Social preview" className={s.social}>
          {picture && <span>Cover image</span>}
          <small>{url?.hostname}</small>
          <strong>{title}</strong>
          <p>{description}</p>
        </div>
        <Output
          title="HTML meta tags"
          error={error}
          value={url ? metaTags(title, description, url, picture) : ""}
        />
      </div>
    </>
  );
}
