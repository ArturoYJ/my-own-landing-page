import { ImageResponse } from "next/og";

export const alt = "Arturo Yion Jaime — Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          backgroundColor: "#000000",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#ece9f0",
          fontFamily: "sans-serif",
          border: "1px solid #262235",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "20px",
              letterSpacing: "3px",
              color: "#a78bfa",
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                backgroundColor: "#a78bfa",
                display: "flex",
              }}
            />
            <span>ARTUROYION.COM</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              border: "1px solid #3c3357",
              borderRadius: "4px",
              backgroundColor: "#0a0a0c",
              fontSize: "18px",
              color: "#34d399",
            }}
          >
            SOFTWARE ENGINEER
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-2px",
              color: "#ece9f0",
            }}
          >
            Arturo Yion Jaime
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              lineHeight: 1.4,
              color: "#cfc8da",
              maxWidth: "940px",
            }}
          >
            Clean Architecture · Hexagonal &amp; SOA · Stack PERN · Kotlin/Ktor · AWS Cloud
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1e1c24",
            paddingTop: "28px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "24px",
              fontSize: "20px",
              color: "#cebdff",
            }}
          >
            <span>5 Sistemas E2E</span>
            <span>·</span>
            <span>-90% Bugs en Prod</span>
            <span>·</span>
            <span>AWS Cloud Certified</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              color: "#9e95a8",
            }}
          >
            Tuxtla Gutiérrez, Chiapas, MX
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
