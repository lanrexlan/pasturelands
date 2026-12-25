import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/LogoMark";
import { photos } from "@/lib/site-photos";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

async function font(file: string) {
  return readFile(join(process.cwd(), "assets/fonts", file));
}

/** Shared Open Graph card: headline on sand beside a photo. */
export async function renderOg({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  const [serif, sansBold, photo] = await Promise.all([
    font("dm-serif-display-latin-400-normal.woff"),
    font("dm-sans-latin-700-normal.woff"),
    // Satori cannot read WebP, so the card has its own JPEG crop.
    readFile(join(process.cwd(), "assets/og-photo.jpg"), "base64"),
  ]);

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#F3EDE2" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 640,
            padding: "56px 56px 56px 64px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: "DM Serif Display", fontSize: 44, color: "#16302A" }}>
            {LogoMark({ height: 62 })}
            pasturelands
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontFamily: "DM Sans",
                fontSize: 22,
                letterSpacing: 3.5,
                textTransform: "uppercase",
                color: "#A7481F",
              }}
            >
              {eyebrow}
            </div>
            <div
              style={{
                marginTop: 18,
                fontFamily: "DM Serif Display",
                fontSize: 70,
                lineHeight: 1.04,
                color: "#16302A",
              }}
            >
              {title}
            </div>
          </div>
          <div style={{ display: "flex", height: 6, width: 120, background: "#16302A" }} />
        </div>
        <div style={{ display: "flex", position: "relative", width: 560, height: 630 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/jpeg;base64,${photo}`} alt="" width={560} height={630} />
          <div
            style={{
              display: "flex",
              position: "absolute",
              left: 0,
              bottom: 0,
              padding: "8px 14px",
              background: "#16302A",
              color: "#F3EDE2",
              fontFamily: "DM Sans",
              fontSize: 16,
            }}
          >
            {`${photos.hero.place}. Photo: ${photos.hero.author}, ${photos.hero.licence}`}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "DM Serif Display", data: serif, weight: 400, style: "normal" },
        { name: "DM Sans", data: sansBold, weight: 700, style: "normal" },
      ],
    },
  );
}
