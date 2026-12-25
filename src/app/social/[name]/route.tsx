import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { breezeBands } from "@/components/sections/breeze-band-paths";
import { business } from "@/content/business";
import { areaNames } from "@/lib/area-names";
import { socialImageSize } from "@/lib/page-metadata";
import { sitePages, socialImageName } from "@/lib/site-pages";

/** Drawn once, during the build. */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return sitePages.map(({ path }) => ({ name: socialImageName(path) }));
}

/** This drawing tool cannot read the CSS tokens, so these repeat Mist, Ink and the palest breeze band. */
const colours = { mist: "#eaf3f5", ink: "#0f2e3a", band: "#b5dae0" };

const bands = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 140 430 226" fill="none">${breezeBands
  .map((d) => `<path d="${d}" stroke="${colours.band}" stroke-width="29"/>`)
  .join("")}</svg>`;

const asDataUrl = (type: string, data: Buffer) => `data:${type};base64,${data.toString("base64")}`;

export async function GET(_: Request, { params }: RouteContext<"/social/[name]">) {
  const { name } = await params;
  const page = sitePages.find(({ path }) => socialImageName(path) === name);
  if (!page) return new Response(null, { status: 404 });

  const [headingFont, textFont, logo] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/BarlowSemiCondensed-SemiBold.ttf")),
    readFile(join(process.cwd(), "src/assets/SourceSans3-Regular.ttf")),
    readFile(join(process.cwd(), "public/brand/logo-full.png")),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        background: colours.mist,
        color: colours.ink,
        fontFamily: "Source Sans 3",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        src={asDataUrl("image/svg+xml", Buffer.from(bands))}
        {...socialImageSize}
        style={{ position: "absolute", top: 0, left: 0 }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={asDataUrl("image/png", logo)} width={362} height={120} />
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            display: "flex",
            maxWidth: 1000,
            fontFamily: "Barlow Semi Condensed",
            fontSize: 92,
            lineHeight: 1.02,
          }}
        >
          {page.heading}
        </div>
        <div style={{ display: "flex", fontSize: 36 }}>{`${areaNames}, ${business.city}`}</div>
      </div>
    </div>,
    {
      ...socialImageSize,
      fonts: [
        { name: "Barlow Semi Condensed", data: headingFont, weight: 600 },
        { name: "Source Sans 3", data: textFont, weight: 400 },
      ],
    },
  );
}
