import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

let cachedFont: ArrayBuffer | null = null;

async function getFontData() {
  if (!cachedFont) {
    const filePath = path.join(
      process.cwd(),
      "public/fonts/kaisei-tokumin-bold.ttf",
    );
    const buffer = await fs.readFile(filePath);
    cachedFont = buffer.buffer.slice(
      buffer.byteOffset,
      buffer.byteOffset + buffer.byteLength,
    );
  }
  return cachedFont;
}

export async function GET(req: NextRequest) {
  try {
    const fontData = await getFontData();
    const { searchParams } = req.nextUrl;
    const postTitle =
      searchParams.get("title") || "Hubert Grzesiak - Frontend Developer";

    const heading =
      postTitle.length > 140 ? `${postTitle.substring(0, 140)}...` : postTitle;

    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            backgroundImage: "url(https://hubertgrzesiak.com/og-bg.png)",
          }}
        >
          <div
            style={{
              marginLeft: 190,
              marginRight: 190,
              display: "flex",
              fontSize: 130,
              fontFamily: "Kaisei Tokumin",
              letterSpacing: "-0.05em",
              fontStyle: "normal",
              color: "black",
              lineHeight: "120px",
              whiteSpace: "pre-wrap",
            }}
          >
            {heading}
          </div>
        </div>
      ),
      {
        width: 1920,
        height: 1080,
        fonts: [
          {
            name: "Kaisei Tokumin",
            data: fontData,
            style: "normal",
          },
        ],
      },
    );
  } catch (error) {
    return new Response("Failed to generate image", { status: 500 });
  }
}
