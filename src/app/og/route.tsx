import { ImageResponse } from "next/og";

// Link-preview image. Plain /og is the logo (the home page preview);
// /og?title=... is a text card for pages without a picture of their own (writings).
export async function GET(request: Request) {
  const title = new URL(request.url).searchParams.get("title")?.slice(0, 120);
  const size = { width: 1200, height: 630 };

  if (!title) {
    const logo = await fetch(new URL("/logo.png", request.url)).then((res) => res.arrayBuffer());
    return new ImageResponse(
      (
        <div tw="flex w-full h-full items-center justify-center bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo as unknown as string} alt="avan" tw="w-full h-full object-contain" />
        </div>
      ),
      { ...size, headers: { "Cache-Control": "public, max-age=31536000, immutable" } },
    );
  }

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#111111", color: "#f0b7e4", padding: 80, flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", fontSize: 32, fontWeight: 600 }}>avansear</div>
        <div style={{ display: "flex", fontSize: title.length > 40 ? 64 : 84, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 28, opacity: 0.75 }}>writing by avan</div>
      </div>
    ),
    { ...size, headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000" } },
  );
}
