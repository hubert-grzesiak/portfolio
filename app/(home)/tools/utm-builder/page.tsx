import ToolPage, { toolMetadata } from "../ToolPage";
import Editor from "./Editor";
export const metadata = toolMetadata("utm-builder");
export default function Page() {
  return (
    <ToolPage
      slug="utm-builder"
      guide={
        <>
          <div>
            <h2>Which campaign tags should I use?</h2>
            <p>
              Imagine two links in the same newsletter. Give both the source{" "}
              <code>newsletter</code>, medium <code>email</code> and campaign{" "}
              <code>summer-guide</code>. Set content to <code>header</code> on
              one and <code>footer</code> on the other to tell the placements
              apart.
            </p>
          </div>
          <div>
            <h2>What happens to existing tags?</h2>
            <p>
              The five fields replace their matching UTM parameters. Leaving
              term or content empty removes that tag. Other parameters, such as
              a product color, stay with the link. Keep personal details out of
              the tags because anyone with the URL can read them.
            </p>
          </div>
        </>
      }
    >
      <Editor />
    </ToolPage>
  );
}
