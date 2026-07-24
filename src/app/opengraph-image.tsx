import { ImageResponse } from "next/og";

export const alt = "Gitora.md — GitHub Profile README Builder";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#0d1117",
          padding: "60px 80px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          color: "#f0f6fc",
        }}
      >
        {/* Top Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                backgroundColor: "#2f81f7",
                color: "#ffffff",
                fontSize: "26px",
                fontWeight: "bold",
              }}
            >
              G
            </div>
            <span
              style={{
                fontSize: "36px",
                fontWeight: "bold",
                letterSpacing: "-0.5px",
                color: "#f0f6fc",
              }}
            >
              Gitora<span style={{ color: "#2f81f7" }}>.md</span>
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              borderRadius: "20px",
              backgroundColor: "#161b22",
              border: "1px solid #30363d",
              fontSize: "14px",
              fontWeight: 600,
              color: "#3fb950",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#3fb950",
              }}
            />
            Open Source & Local-First
          </div>
        </div>

        {/* Main Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          <h1
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-1.5px",
              margin: 0,
              color: "#ffffff",
            }}
          >
            Build a professional <br />
            <span
              style={{
                backgroundImage: "linear-gradient(90deg, #58a6ff, #3fb950)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              GitHub Profile README
            </span>
          </h1>

          <p
            style={{
              fontSize: "22px",
              lineHeight: 1.5,
              color: "#8b949e",
              margin: 0,
              maxWidth: "880px",
            }}
          >
            Choose a curated template, customize your developer profile, preview it in GitHub style, and export a ready-to-use README.md.
          </p>
        </div>

        {/* Feature Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            width: "100%",
          }}
        >
          {[
            "10 Templates",
            "Live Preview",
            "Technology Icons",
            "Local-first",
            "Open Source",
          ].map((feature) => (
            <div
              key={feature}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 18px",
                borderRadius: "8px",
                backgroundColor: "#161b22",
                border: "1px solid #30363d",
                fontSize: "15px",
                fontWeight: 600,
                color: "#c9d1d9",
              }}
            >
              {feature}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
