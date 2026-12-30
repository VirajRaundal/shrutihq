import { ImageResponse } from "next/og";

export const alt = "DRIP Club — Private Communications Memo · Shruti Shinde";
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
          backgroundColor: "#0B0B0C",
          color: "#F2EFE9",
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
            border: "1px solid #C8B282",
            padding: "56px 64px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 16,
              letterSpacing: "0.22em",
              color: "#C8B282",
            }}
          >
            <span>INVITE CODE REQUIRED // AUDACITY CLUB</span>
            <span>ISSUE 02</span>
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
                fontSize: 84,
                fontWeight: 400,
                letterSpacing: "-0.02em",
                lineHeight: 1.03,
                color: "#F2EFE9",
              }}
            >
              Waitlists work both ways.
            </div>
            <div
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: 19,
                letterSpacing: "0.14em",
                color: "#9A958C",
              }}
            >
              Private Communications Memo for DRIP Club.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid #262523",
              paddingTop: "24px",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 15,
              letterSpacing: "0.18em",
              color: "#9A958C",
            }}
          >
            <span>PREPARED FOR AKSHAY &amp; ABHAY PRUTHI</span>
            <span style={{ color: "#C8B282" }}>SHRUTI SHINDE</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
