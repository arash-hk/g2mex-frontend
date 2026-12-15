import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { hero, nav } from "@/content/site";

/**
 * The home page's share image (LinkedIn, WhatsApp, X…), drawn from the design system at build time:
 * night panel with the dot grid, the lockup, the headline, and the thread turning from dots to a solid line.
 * Work pages set their own image (the project's hero).
 */
export const alt = `G2MEX, ${nav.fullName}: ${hero.headline.strong} ${hero.headline.soft}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const C = { night: "#0A0B0D", bone: "#F2F3F5", dim: "#9A9EA8", blue: "#5A6EFF", line: "#5B5F6A" };

export default async function Image() {
  const [semibold, regular, mark] = await Promise.all([
    readFile(join(process.cwd(), "src/app/og/MonaSans-600.ttf")),
    readFile(join(process.cwd(), "src/app/og/MonaSans-400.ttf")),
    readFile(join(process.cwd(), "brand/g2mex-mark-night.svg")),
  ]);
  const markSrc = `data:image/svg+xml;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: C.night,
          backgroundImage: "radial-gradient(circle, rgba(242,243,245,0.14) 1.2px, transparent 1.4px)",
          backgroundSize: "22px 22px",
          fontFamily: "Mona",
          color: C.bone,
        }}
      >
        {/* lockup */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img src={markSrc} width={44} height={44} alt="" />
          <div style={{ display: "flex", fontSize: 34, fontWeight: 600, letterSpacing: -0.5 }}>G2MEX</div>
          <div style={{ display: "flex", marginLeft: 8, fontSize: 16, fontWeight: 400, letterSpacing: 3, color: C.dim, textTransform: "uppercase" }}>
            {nav.fullName}
          </div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 600, lineHeight: 1, letterSpacing: -3.2 }}>
          <div style={{ display: "flex" }}>{hero.headline.strong}</div>
          <div style={{ display: "flex", color: C.dim }}>{hero.headline.soft}</div>
        </div>

        {/* the thread: the idea as dots, built into a solid line, ending on a node; then the promise */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {Array.from({ length: 22 }, (_, i) => (
              <div key={i} style={{ width: 4, height: 4, borderRadius: 4, background: C.line, marginRight: 8 }} />
            ))}
            <div style={{ width: 220, height: 3, borderRadius: 3, background: C.blue }} />
            <div style={{ width: 18, height: 18, borderRadius: 18, background: C.blue, marginLeft: -2, boxShadow: "0 0 0 8px rgba(90,110,255,0.2)" }} />
          </div>
          <div style={{ display: "flex", fontSize: 22, fontWeight: 400, color: C.dim }}>{hero.reassurance}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Mona", data: semibold, weight: 600, style: "normal" },
        { name: "Mona", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
