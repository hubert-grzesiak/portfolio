import Link from "next/link";
import ToolPage, { toolMetadata } from "../ToolPage";
import Editor from "./Editor";
export const metadata = toolMetadata("css-gradient-generator");
export default function Page() {
  return (
    <ToolPage
      slug="css-gradient-generator"
      guide={
        <>
          <div>
            <h2>How does a mesh gradient work in CSS?</h2>
            <p>
              Each soft spot is a radial gradient that fades into transparency
              over a base color. Change the spread to control how far the colors
              overlap. Reverse the palette to swap the base and top colors.
            </p>
          </div>
          <div>
            <h2>Where can I use this background?</h2>
            <p>
              Paste the class into your stylesheet and apply it to a section
              with some height or padding. Try a glass card on top and check
              contrast where your text sits.
            </p>
            <Link prefetch={false} href="/tools/glassmorphism-generator">
              Make a frosted glass card ↗
            </Link>
          </div>
        </>
      }
    >
      <Editor />
    </ToolPage>
  );
}
