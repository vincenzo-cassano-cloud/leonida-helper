import { ImageResponse } from "next/og";

// Original Neon Vice HQ icon, drawn with plain shapes (sunset disc,
// skyline stripes, palm) to match public/favicon.svg. Generated
// as PNG because installability/apple-touch/publisher-logo
// consumers do not accept SVG.
export const dynamic = "force-static";

export function GET() {
  const SIZE = 512;
  const pad = 64;
  const inner = SIZE - pad * 2;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#070a1c",
        }}
      >
        <div
          style={{
            width: inner,
            height: inner,
            borderRadius: inner * 0.22,
            background: "#0a0620",
            border: `${Math.max(2, inner * 0.04)}px solid #ff2e7e`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: inner * 0.56,
              height: inner * 0.56,
              borderRadius: "50%",
              background:
                "linear-gradient(180deg, #ffc53d 0%, #ff7a3d 52%, #ff2e7e 100%)",
              display: "flex",
            }}
          />
          {[0.58, 0.68, 0.79].map((top) => (
            <div
              key={top}
              style={{
                position: "absolute",
                left: inner * 0.14,
                right: inner * 0.14,
                top: inner * top,
                height: inner * 0.055,
                background: "#0a0620",
                display: "flex",
              }}
            />
          ))}
          <div
            style={{
              position: "absolute",
              left: inner * 0.14,
              right: inner * 0.3,
              bottom: inner * 0.1,
              height: inner * 0.045,
              background: "#19e3ff",
              display: "flex",
            }}
          />
        </div>
      </div>
    ),
    { width: SIZE, height: SIZE }
  );
}
