import Link from "next/link";
import ToolPage, { toolMetadata } from "../ToolPage";
import Editor from "./Editor";
export const metadata = toolMetadata("seo-audit");
export default function Page() {
  return (
    <ToolPage
      slug="seo-audit"
      guide={
        <>
          <div>
            <h2>How do I check a live website?</h2>
            <p>
              Open the page in a desktop browser, select View Page Source and
              copy the HTML here. You can also save an HTML file and load it
              with the file picker. For a JavaScript app, compare the original
              source with the rendered HTML from the Elements panel.
            </p>
            <Link href="/tools/meta-tag-generator" prefetch={false}>
              Prepare missing meta tags ↗
            </Link>
          </div>
          <div>
            <h2>Does a clear report mean my page is indexed?</h2>
            <p>
              This checks the supplied markup only. It cannot see HTTP headers,
              robots.txt, crawl status or page speed. Confirm indexing in Search
              Console. Review each suggestion in context, especially intentional
              noindex tags and pages that need no structured data.
            </p>
          </div>
        </>
      }
    >
      <Editor />
    </ToolPage>
  );
}
