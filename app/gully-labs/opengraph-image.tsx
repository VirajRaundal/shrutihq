import { ImageResponse } from "next/og";

export const alt =
  "Gully Labs × Shruti Shinde — Private Communications Briefing";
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
              alignItems: "center",
              gap: "14px",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 16,
              letterSpacing: "0.2em",
              color: "#A63D2F",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                backgroundColor: "#A63D2F",
              }}
            />
            <span>PRIVATE BRIEFING · ISSUE 01 · FOR ARJUN &amp; ANIMESH</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <div
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: 78,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                lineHeight: 1.04,
                color: "#141414",
              }}
            >
              Gully Labs × Shruti Shinde
            </div>
            <div
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: 32,
                fontStyle: "italic",
                lineHeight: 1.3,
                color: "#5C5852",
              }}
            >
              From Indian Sneaker Breakout to Global Cultural Export.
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
              color: "#5C5852",
            }}
          >
            <span>90-DAY EARNED MEDIA BLUEPRINT</span>
            <span style={{ color: "#141414" }}>DECEMBER 2026</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
