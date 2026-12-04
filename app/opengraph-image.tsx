import { ImageResponse } from "next/og";
import { profile } from "./data";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "80px",
        background: "#f7f5f1",
        color: "#17161a",
        fontFamily: "Geist",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <div
          style={{ width: "20px", height: "20px", borderRadius: "999px", background: "#d24b2a" }}
        />
        <div style={{ fontSize: "30px", color: "#c24527", letterSpacing: "0.02em" }}>
          {profile.role}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
        <div style={{ fontSize: "84px", lineHeight: 1.05, letterSpacing: "-0.04em" }}>
          {profile.name}
        </div>
        <div style={{ fontSize: "40px", lineHeight: 1.3, color: "#5f5c66", maxWidth: "980px" }}>
          {profile.headlines.sobre}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "2px solid #e4e0d8",
          paddingTop: "28px",
          fontSize: "26px",
          color: "#5f5c66",
        }}
      >
        <span>{new URL(profile.url).host}</span>
        <span>TypeScript · Next.js · NestJS</span>
      </div>
    </div>,
    size,
  );
}
