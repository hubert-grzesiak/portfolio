import ToolPage, { toolMetadata } from "../ToolPage";
import Editor from "./Editor";
export const metadata = toolMetadata("meta-tag-generator");
export default function Page() {
  return (
    <ToolPage
      slug="meta-tag-generator"
      guide={
        <>
          <div>
            <h2>Which URL should I use?</h2>
            <p>
              Use the address you want people to find in search. If your
              newsletter links to <code>/summer?utm_source=email</code>, enter
              the full address of <code>/summer</code> here. Keep the tracking
              link for the email itself.
            </p>
          </div>
          <div>
            <h2>Where do the tags go?</h2>
            <p>
              Paste the HTML inside the page’s <code>&lt;head&gt;</code>.
              Replace any existing tags for the same fields. If your CMS has an
              SEO panel, copy the individual values into it instead.
            </p>
            <p>
              The preview is approximate. Search engines can choose different
              wording and each app lays out its own cards.
            </p>
          </div>
        </>
      }
    >
      <Editor />
    </ToolPage>
  );
}
