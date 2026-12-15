import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/src/config/site";

export const alt = `${siteConfig.name} logo`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Satori (the OG renderer) can't read CSS variables, so the theme.md values
// are repeated here: Background Dark, Background Light and Moonstone.
const BG_DARK = "#090141";
const BG_LIGHT = "#F0F0F0";
const MOONSTONE = "#43BDCC";

/** Site-wide Open Graph image built from the logo. */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/ciya-c-mark.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 56,
          background: BG_DARK,
          color: BG_LIGHT,
          fontFamily: "sans-serif",
        }}
      >
        <img src={logoSrc} width={205} height={236} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 36, color: MOONSTONE, marginTop: 12 }}>Web · Mobile · SEO · AI</div>
        </div>
      </div>
    ),
    size,
  );
}
