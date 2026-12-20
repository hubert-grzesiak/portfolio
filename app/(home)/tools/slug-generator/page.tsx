import ToolPage, { toolMetadata } from "../ToolPage";
import Editor from "./Editor";
export const metadata = toolMetadata("slug-generator");
export default function Page() {
  return (
    <ToolPage
      slug="slug-generator"
      guide={
        <>
          <div>
            <h2>How do I convert a list of titles?</h2>
            <p>
              Paste a column of headlines, one per line. The generator
              lowercases words, removes apostrophes and turns punctuation into a
              single separator. Blank lines are ignored. Add your blog’s base
              URL to get full links in the same order.
            </p>
          </div>
          <div>
            <h2>What if two slugs match?</h2>
            <p>
              “A guide to Łódź” and “A guide to Lodz” both become{" "}
              <code>a-guide-to-lodz</code>. Add a useful distinction to one
              title, such as “by bike”, then check the result against your
              existing pages. The tool only checks duplicates within this batch.
            </p>
          </div>
        </>
      }
    >
      <Editor />
    </ToolPage>
  );
}
