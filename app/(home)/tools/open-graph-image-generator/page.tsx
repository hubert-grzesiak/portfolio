import Link from "next/link";
import ToolPage, { toolMetadata } from "../ToolPage";
import Editor from "./Editor";
export const metadata = toolMetadata("open-graph-image-generator");
export default function Page() {
  return (
    <ToolPage
      slug="open-graph-image-generator"
      guide={
        <>
          <div>
            <h2>How do I add the PNG to my page?</h2>
            <p>
              Upload the PNG to your site and copy its public HTTPS address.
              Enter it as the social image URL in the meta tag generator. Place
              the resulting tags in the page head.
            </p>
            <Link href="/tools/meta-tag-generator" prefetch={false}>
              Generate Open Graph tags ↗
            </Link>
          </div>
          <div>
            <h2>Why does the preview look different in another app?</h2>
            <p>
              The download is 1200 × 630 pixels. Apps can crop or scale the
              image to fit a card. Keep key words near the center and choose a
              text color that contrasts with the background.
            </p>
          </div>
        </>
      }
    >
      <Editor />
    </ToolPage>
  );
}
