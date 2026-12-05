import { ImageResponse } from "next/og";

export const alt =
  "Soumyajit Khan: Full Stack Developer & AI Engineer in Kolkata, India";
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
          justifyContent: "center",
          padding: "80px",
          background:
            "radial-gradient(circle at 20% 20%, rgba(200,165,80,0.25), transparent 50%), radial-gradient(circle at 85% 80%, rgba(220,120,60,0.18), transparent 50%), #15120f",
          color: "#f5efe6",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#c8a550",
          }}
        >
          devsoumyajit.in
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 104,
            fontWeight: 700,
            lineHeight: 1.05,
          }}
        >
          Soumyajit Khan
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 48,
            color: "#e8d9b8",
          }}
        >
          Full Stack Developer & AI Engineer
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 32,
            color: "#a89f92",
          }}
        >
          Kolkata, India · Next.js · Node.js · LLM · RAG · DevOps
        </div>
      </div>
    ),
    { ...size }
  );
}
