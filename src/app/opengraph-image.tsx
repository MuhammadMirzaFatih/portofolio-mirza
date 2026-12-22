import { ImageResponse } from "next/og";

export const alt =
  "Muhammad Mirza Fatih - Mahasiswa Sistem Informasi | UI/UX Designer | Finalis Gayatama 5";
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#060911",
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(34, 211, 238, 0.18), transparent 45%), radial-gradient(circle at 85% 80%, rgba(168, 85, 247, 0.18), transparent 45%)",
          padding: "56px 64px",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: STILL IN BETA + Status */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "rgba(245, 158, 11, 0.14)",
              border: "1px solid rgba(245, 158, 11, 0.45)",
              color: "#FCD34D",
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "1px",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#F59E0B",
              }}
            />
            <span>STILL IN BETA.</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              color: "#6EE7B7",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#10B981",
              }}
            />
            <span>Open for UI/UX Design Internship</span>
          </div>
        </div>

        {/* Center Main Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "-1.5px",
              lineHeight: 1.1,
            }}
          >
            Muhammad Mirza Fatih
          </div>

          <div
            style={{
              fontSize: "30px",
              fontWeight: 700,
              color: "#22D3EE",
              lineHeight: 1.3,
            }}
          >
            Mahasiswa Sistem Informasi | UI/UX Designer | Finalis Gayatama 5
          </div>

          <div
            style={{
              fontSize: "23px",
              color: "#CBD5E1",
              lineHeight: 1.45,
              maxWidth: "960px",
            }}
          >
            Merancang antarmuka web dan mobile multi-peran, alur pengguna, wireframe, dan prototipe interaktif di Figma.
          </div>
        </div>

        {/* Bottom Row: Highlights & Domain */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
          }}
        >
          <div style={{ display: "flex", gap: "14px" }}>
            <div
              style={{
                padding: "10px 18px",
                borderRadius: "12px",
                backgroundColor: "#0F172A",
                border: "1px solid #1E293B",
                color: "#E2E8F0",
                fontSize: "18px",
                fontWeight: 600,
              }}
            >
              S1 Sistem Informasi UNESA
            </div>
            <div
              style={{
                padding: "10px 18px",
                borderRadius: "12px",
                backgroundColor: "#0F172A",
                border: "1px solid #1E293B",
                color: "#E2E8F0",
                fontSize: "18px",
                fontWeight: 600,
              }}
            >
              Figma &amp; Prototyping
            </div>
            <div
              style={{
                padding: "10px 18px",
                borderRadius: "12px",
                backgroundColor: "#0F172A",
                border: "1px solid #1E293B",
                color: "#E2E8F0",
                fontSize: "18px",
                fontWeight: 600,
              }}
            >
              7 Proyek Pilihan
            </div>
          </div>

          <div
            style={{
              fontSize: "18px",
              color: "#94A3B8",
              fontWeight: 600,
            }}
          >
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
