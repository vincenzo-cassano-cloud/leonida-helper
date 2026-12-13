import { ImageResponse } from "next/og";

// Original social-share image, drawn with plain shapes and text.
// No game artwork, logos or screenshots: a sunset disc, skyline
// silhouette and the Leonida HQ wordmark only.
export const ogSize = { width: 1200, height: 630 };
export const ogAlt =
  "Leonida HQ — unofficial GTA 6 guides and tools, original sunset skyline illustration";

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(180deg, #1b2540 0%, #0b0f17 78%)",
          color: "#e9edf5",
          fontFamily: "Georgia, serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* sunset disc */}
        <div
          style={{
            position: "absolute",
            right: 110,
            top: 90,
            width: 330,
            height: 330,
            borderRadius: "50%",
            background:
              "linear-gradient(180deg, #ffc53d 0%, #ff7a3d 52%, #ff2e7e 100%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 110,
            top: 330,
            width: 330,
            height: 10,
            background: "#141c30",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 110,
            top: 362,
            width: 330,
            height: 14,
            background: "#141c30",
            display: "flex",
          }}
        />
        {/* skyline silhouette */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 120,
            display: "flex",
            alignItems: "flex-end",
            gap: 14,
            paddingLeft: 40,
            paddingRight: 40,
          }}
        >
          {[70, 110, 58, 92, 120, 66, 100, 80, 116, 60, 96, 74, 108, 64].map(
            (h, i) => (
              <div
                key={i}
                style={{
                  width: 62,
                  height: h,
                  background: "#0d1422",
                  display: "flex",
                }}
              />
            )
          )}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "64px 72px 0 72px",
            maxWidth: 820,
          }}
        >
          <div
            style={{
              fontFamily: "Arial, sans-serif",
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 5,
              color: "#e8b34b",
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            Unofficial fan guide
          </div>
          <div
            style={{
              fontSize: 118,
              fontWeight: 700,
              lineHeight: 1.02,
              marginTop: 18,
              display: "flex",
            }}
          >
            Leonida HQ
          </div>
          <div
            style={{
              fontFamily: "Arial, sans-serif",
              fontSize: 36,
              lineHeight: 1.35,
              color: "#d6dce9",
              marginTop: 22,
              display: "flex",
            }}
          >
            GTA 6 guides and free browser tools, written clearly.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            padding: "0 72px 150px 72px",
            fontFamily: "Arial, sans-serif",
            fontSize: 24,
            color: "#a9b4c8",
          }}
        >
          Original content · No downloads · No invented cheat codes
        </div>
      </div>
    ),
    { ...ogSize }
  );
}
