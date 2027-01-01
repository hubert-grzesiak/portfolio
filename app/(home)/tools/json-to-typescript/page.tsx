import ToolPage, { toolMetadata } from "../ToolPage";
import Editor from "./Editor";
export const metadata = toolMetadata("json-to-typescript");
export default function Page() {
  return (
    <ToolPage
      slug="json-to-typescript"
      guide={
        <>
          <div>
            <h2>Why are some properties optional?</h2>
            <p>
              If a field appears in only some objects in an array, its key gets
              a question mark. A field that is always present but sometimes null
              gets a union with <code>null</code>. Paste multiple examples to
              cover more cases.
            </p>
          </div>
          <div>
            <h2>Will the type validate an API response?</h2>
            <p>
              TypeScript checks code at compile time. Validate external data
              separately at runtime. An empty array becomes{" "}
              <code>Array&lt;unknown&gt;</code> until you provide an example
              element.
            </p>
          </div>
        </>
      }
    >
      <Editor />
    </ToolPage>
  );
}
