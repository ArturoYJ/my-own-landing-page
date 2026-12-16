import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "180px",
          height: "180px",
          backgroundColor: "#050507",
          border: "4px solid #2b2440",
          borderRadius: "32px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "22px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            width: "100%",
          }}
        >
          <div
            style={{
              width: "22px",
              height: "22px",
              backgroundColor: "#a78bfa",
              display: "flex",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            fontSize: "74px",
            fontWeight: 700,
            letterSpacing: "-4px",
            lineHeight: 1,
          }}
        >
          <span style={{ color: "#ece9f0" }}>A</span>
          <span style={{ color: "#cebdff" }}>Y</span>
        </div>

        <div
          style={{
            display: "flex",
            height: "10px",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
