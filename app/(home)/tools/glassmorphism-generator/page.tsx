import Link from "next/link";
import ToolPage, { toolMetadata } from "../ToolPage";
import Editor from "./Editor";
export const metadata = toolMetadata("glassmorphism-generator");
export default function Page() {
  return (
    <ToolPage
      slug="glassmorphism-generator"
      guide={
        <>
          <div>
            <h2>How to create an Apple Liquid Glass effect in CSS</h2>
            <p>
              Start with the Sunset background. Set blur to 14px, dark tint to
              23%, border opacity to 42% and corner radius to 20px. These are
              the settings you see when the generator opens.
            </p>
            <p>
              Copy the CSS into your stylesheet and add the <code>glass</code>{" "}
              class to a card or navigation bar. Try it over a photo or
              gradient. For a brighter rim, raise the border opacity before
              increasing the blur.
            </p>
            <Link href="/blog/liquid-glass-css-dark-ui" prefetch={false}>
              How I built the Liquid Glass navbar on this site ↗
            </Link>
          </div>
          <div>
            <h2>Glassmorphism FAQ</h2>
            <div className="mt-3 divide-y divide-white/15 [&_details]:py-4 [&_summary]:cursor-pointer [&_summary]:font-medium [&_summary]:marker:text-blue-200 [&_summary:hover]:text-blue-200">
              <details>
                <summary>
                  Is Apple Liquid Glass the same as glassmorphism?
                </summary>
                <p>
                  Both let you see content behind a translucent surface. Apple’s
                  Liquid Glass also bends the view near the edges and changes
                  its highlights as you interact with it. This generator
                  recreates the frosted surface and rim with CSS.
                </p>
                <a href="https://developer.apple.com/videos/play/wwdc2025/219/">
                  Watch Apple’s introduction to Liquid Glass ↗
                </a>
              </details>
              <details>
                <summary>Can I make a glass effect without JavaScript?</summary>
                <p>
                  Yes. The preview controls use JavaScript, but the CSS you copy
                  works on its own. A translucent background lets colors show
                  through, and <code>backdrop-filter</code> softens the details
                  behind the card.
                </p>
              </details>
              <details>
                <summary>Why is backdrop-filter blur not working?</summary>
                <p>
                  Set dark tint below 100% and switch to Slate. If the stripes
                  soften under the card, the blur works. On your page, check for
                  an opaque background covering the effect or a solid color
                  behind the card with nothing to blur.
                </p>
                <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter">
                  Read the MDN guide to backdrop-filter ↗
                </a>
              </details>
              <details>
                <summary>
                  How do I blur the background without blurring the text?
                </summary>
                <p>
                  Apply <code>backdrop-filter: blur(14px)</code> to the card.
                  Using <code>filter: blur(14px)</code> on the same element
                  blurs its text and icons too.
                </p>
              </details>
              <details>
                <summary>How do I keep white text readable on glass?</summary>
                <p>
                  Test the card over the brightest part of your image. Raise the
                  dark tint until the text stands out. For a fixed navbar,
                  scroll through the whole page to check it against every
                  section.
                </p>
              </details>
            </div>
          </div>
        </>
      }
    >
      <Editor />
    </ToolPage>
  );
}
