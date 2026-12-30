import { ImageResponse } from "next/og";

export const alt =
  "Shruti Shinde — PR Strategy, Earned Media & Cultural Positioning";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F5F0",
          color: "#141414",
          padding: "44px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid #DDD8CE",
            padding: "56px 64px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 16,
              letterSpacing: "0.22em",
              color: "#5C5852",
            }}
          >
            <span>SHRUTISHINDE.COM</span>
            <span>MUMBAI, INDIA</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: 96,
                fontWeight: 400,
                letterSpacing: "-0.02em",
                lineHeight: 1.0,
                color: "#141414",
              }}
            >
              Shruti Shinde
            </div>
            <div
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: 19,
                letterSpacing: "0.2em",
                color: "#5C5852",
              }}
            >
              PR STRATEGY · EARNED MEDIA · CULTURAL POSITIONING
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid #DDD8CE",
              paddingTop: "24px",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 15,
              letterSpacing: "0.18em",
              color: "#141414",
            }}
          >
            <span>200+ NATIONAL FEATURES · INSIDE LVMH CERTIFIED</span>
            <span style={{ color: "#A63D2F" }}>MONOGRAPH</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
