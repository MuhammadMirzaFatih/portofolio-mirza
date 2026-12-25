import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Portofolio Muhammad Mirza Fatih — UI/UX Designer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF9F6",
          padding: "64px 72px",
          color: "#111318",
          fontFamily: "sans-serif",
          border: "1px solid #E4E3DD",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            paddingBottom: "24px",
            borderBottom: "1px solid #E4E3DD",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "18px",
              fontWeight: 700,
              color: "#111318",
              letterSpacing: "0.5px",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                backgroundColor: "#111318",
                color: "#FAF9F6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
              }}
            >
              M
            </div>
            <span>UI/UX DESIGN PORTFOLIO</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "#ECFDF5",
              border: "1px solid #A7F3D0",
              color: "#065F46",
              fontSize: "17px",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "9999px",
                backgroundColor: "#059669",
              }}
            />
            <span>Terbuka untuk Magang UI/UX Design</span>
          </div>
        </div>

        {/* Center Editorial Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginTop: "12px",
            marginBottom: "12px",
          }}
        >
          <div
            style={{
              fontSize: "24px",
              fontWeight: 700,
              color: "#2563EB",
              letterSpacing: "-0.3px",
            }}
          >
            Muhammad Mirza Fatih
          </div>

          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              letterSpacing: "-2px",
              lineHeight: 1.06,
              color: "#111318",
            }}
          >
            Merancang antarmuka produk yang jelas, teruji, &amp; manusiawi.
          </div>

          <div
            style={{
              fontSize: "24px",
              color: "#3F4451",
              lineHeight: 1.45,
              maxWidth: "980px",
              fontWeight: 400,
            }}
          >
            Studi kasus SkillSwap (Finalis Gayatama 5), EduTrack.id, dan PlusFood — lengkap dengan riset, alur multi-peran, dan prototipe Figma.
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "22px",
            borderTop: "1px solid #E4E3DD",
            fontSize: "18px",
            color: "#3F4451",
            fontWeight: 600,
          }}
        >
          <div style={{ display: "flex", gap: "24px" }}>
            <span>S1 Sistem Informasi UNESA</span>
            <span>·</span>
            <span>Figma &amp; UX Research</span>
            <span>·</span>
            <span>Front-End Support</span>
          </div>

          <div style={{ color: "#2563EB", fontWeight: 700 }}>
            portofolio-muhammad.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
