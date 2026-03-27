import { NavLink } from "react-router";
import { dashboardData } from "../data/Dashboardconfig";
import logo from "../assets/Logo moderno AgroMetrics con símbolo natural.png";

export default function Header() {
  return (
    <header className="w-full">
      {/* ─── Hero Banner ─── */}
      <div
        style={{
          background:
            "linear-gradient(135deg, #1a3d2b 0%, #2d6a4f 60%, #3a8a5f 100%)",
          position: "relative",
          overflow: "hidden",
          width: "100%",
        }}
      >
        {/* Decorative shapes */}
        <div
          style={{
            position: "absolute",
            top: "-80px",
            right: "-60px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-100px",
            left: "25%",
            width: "300px",
            height: "300px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.03)",
            pointerEvents: "none",
          }}
        />
        {/* Orange left accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "6px",
            height: "100%",
            background: "#E07B2A",
          }}
        />

        {/* Hero content */}
        <div
          style={{
            width: "100%",
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "48px 60px",
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: "48px",
          }}
        >
          {/* ── Logo ── */}
          <div style={{ flexShrink: 0 }}>
            <img
              src={logo}
              alt="AgroMetrics logo"
              style={{
                height: "140px",
                width: "auto",
                objectFit: "contain",
                filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.3))",
              }}
            />
          </div>

          {/* ── Divider ── */}
          <div
            style={{
              width: "2px",
              height: "100px",
              background: "rgba(255,255,255,0.18)",
              flexShrink: 0,
            }}
          />

          {/* ── Text ── */}
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(224,123,42,0.2)",
                border: "1px solid rgba(224,123,42,0.5)",
                borderRadius: "20px",
                padding: "5px 16px",
                marginBottom: "20px",
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: "#E07B2A",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  color: "#f0c48a",
                  fontSize: "12px",
                  fontFamily: "'Georgia', serif",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                AgroMetrics · Sistema de Información
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(36px, 5vw, 58px)",
                fontWeight: "bold",
                color: "#FFFFFF",
                lineHeight: "1.1",
                fontFamily: "'Georgia', serif",
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              Tableros de información
            </h1>
            <h2
              style={{
                fontSize: "clamp(13px, 1.8vw, 18px)",
                color: "rgba(255,255,255,0.6)",
                marginTop: "12px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                fontFamily: "sans-serif",
                fontWeight: "300",
                margin: "12px 0 0",
              }}
            >
              Del sector agrícola en Colombia
            </h2>
          </div>
        </div>
      </div>

      {/* ─── Navigation Tabs ─── */}
      <div
        style={{
          background: "#1a3d2b",
          borderBottom: "3px solid #E07B2A",
          width: "100%",
        }}
      >
        <div
          style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 60px" }}
        >
          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}
            className="nav-grid"
          >
            {Object.entries(dashboardData).map(([path, data], index) => (
              <NavLink
                key={path}
                to={`/${path}`}
                style={({ isActive }: { isActive: boolean }) => ({
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  padding: "20px 28px",
                  borderRight:
                    index < 3 ? "1px solid rgba(255,255,255,0.08)" : "none",
                  background: isActive
                    ? "rgba(224,123,42,0.15)"
                    : "transparent",
                  borderBottom: isActive
                    ? "3px solid #E07B2A"
                    : "3px solid transparent",
                  marginBottom: "-3px",
                  transition: "all 0.2s ease",
                  textDecoration: "none",
                  cursor: "pointer",
                })}
                className="nav-tab"
              >
                {({ isActive }: { isActive: boolean }) => (
                  <>
                    <span style={{ fontSize: "22px", marginBottom: "8px" }}>
                      {data.icon}
                    </span>
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: isActive ? "700" : "500",
                        color: isActive ? "#f0c48a" : "rgba(255,255,255,0.75)",
                        fontFamily: "sans-serif",
                        lineHeight: "1.3",
                      }}
                    >
                      {data.name}
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        color: isActive
                          ? "rgba(240,196,138,0.7)"
                          : "rgba(255,255,255,0.35)",
                        marginTop: "4px",
                        fontFamily: "sans-serif",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {data.stat}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .nav-tab:hover { background: rgba(255,255,255,0.06) !important; }
        @media (max-width: 768px) {
          .nav-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </header>
  );
}
