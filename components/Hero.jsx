import { CALENDLY_URL, CAPABILITIES, COLORS } from "../styles/theme";
import { ArrowRight, Calendar } from "lucide-react";

const wrap = { maxWidth: 1120, margin: "0 auto", padding: "0 32px" };

function HeroGraphic() {
  return (
    <svg viewBox="0 0 400 420" width="100%" style={{ maxWidth: 380 }} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="photoClip">
          <circle cx="200" cy="210" r="44" />
        </clipPath>
      </defs>
      <circle cx="200" cy="210" r="150" fill="none" stroke={COLORS.line} strokeWidth="1" />
      <circle cx="200" cy="210" r="105" fill="none" stroke={COLORS.line} strokeWidth="1" />
      <g className="float-anim">
        <line x1="200" y1="210" x2="200" y2="90" stroke="#c7bfa9" strokeWidth="1.3" className="flow-line" />
        <line x1="200" y1="210" x2="308" y2="150" stroke="#c7bfa9" strokeWidth="1.3" className="flow-line" />
        <line x1="200" y1="210" x2="308" y2="280" stroke="#c7bfa9" strokeWidth="1.3" className="flow-line" />
        <line x1="200" y1="210" x2="92" y2="280" stroke="#c7bfa9" strokeWidth="1.3" className="flow-line" />
        <line x1="200" y1="210" x2="92" y2="150" stroke="#c7bfa9" strokeWidth="1.3" className="flow-line" />

        <circle cx="200" cy="210" r="46" fill={COLORS.paper} stroke={COLORS.accent} strokeWidth="2" />
        <image href="/badges/anum-photo.jpg" x="156" y="166" width="88" height="88" clipPath="url(#photoClip)" preserveAspectRatio="xMidYMid slice" />

        {[
          { x: 200, y: 90, label: "APIs" },
          { x: 308, y: 150, label: "Payments" },
          { x: 308, y: 280, label: "RBAC" },
          { x: 92, y: 280, label: "Firebase" },
          { x: 92, y: 150, label: "MERN" },
        ].map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="26" fill={COLORS.paper} stroke={COLORS.accent} strokeWidth="1.4" />
            <circle className="pulse-dot" cx={n.x} cy={n.y} r="4" fill={COLORS.accent} />
            <text x={n.x} y={n.y + 40} textAnchor="middle" fill={COLORS.inkSoft} fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">{n.label}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function Hero({ onJumpToCapability }) {
  return (
    <header style={{ padding: "96px 0 88px", borderBottom: `1px solid ${COLORS.line}`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: -120, top: -80, width: 520, height: 520, border: `1px solid ${COLORS.lineStrong}`, borderRadius: "50%", opacity: 0.3 }} />
      <div style={{ ...wrap, position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 40, alignItems: "center" }}>
        <div>
          <p style={{ fontSize: 17, color: COLORS.inkSoft, maxWidth: 520, marginBottom: 22 }}>Hello — I'm Anum.</p>
          <h1 className="serif" style={{ fontSize: 48, lineHeight: 1.14, marginBottom: 26, fontWeight: 500 }}>
            I build the backend logic your site <em style={{ fontStyle: "italic", color: COLORS.accent }}>doesn't come with.</em>
          </h1>
          <p style={{ fontSize: 17, color: COLORS.inkSoft, maxWidth: 600, marginBottom: 32 }}>
            Custom code, Wix Velo, and full MERN builds — split-payment marketplaces, role-based systems, Firebase
            architecture, and third-party API integrations for businesses across the UK, US, Canada and Australia.
            Wix is one of the platforms I build on, not the limit of what I do.
          </p>

          <div style={{ marginBottom: 36 }}>
            <p style={{ fontSize: 12.5, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", color: COLORS.inkMute, marginBottom: 12 }}>
              Looking for something specific? Tap it →
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {CAPABILITIES.map((cap) => (
                <button
                  key={cap.id}
                  onClick={() => onJumpToCapability(cap.id)}
                  className="chip-hover"
                  style={{
                    fontSize: 13.5, fontWeight: 500, padding: "10px 16px", borderRadius: 20, cursor: "pointer",
                    background: COLORS.paper, border: `1px solid ${COLORS.lineStrong}`, color: COLORS.ink,
                    display: "flex", alignItems: "center", gap: 6,
                  }}
                >
                  {cap.label} <ArrowRight size={13} />
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 14, marginBottom: 56, flexWrap: "wrap" }}>
            <a href="#start" className="btn-pop" style={{ fontSize: 14.5, fontWeight: 600, background: COLORS.accent, color: "#fff", padding: "15px 26px", borderRadius: 2, textDecoration: "none" }}>
              Tell me what you're building
            </a>
            <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn-pop" style={{ fontSize: 14.5, fontWeight: 600, background: "transparent", color: COLORS.ink, padding: "15px 26px", borderRadius: 2, border: `1px solid ${COLORS.lineStrong}`, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Calendar size={15} /> Book a call
            </a>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", borderTop: `1px solid ${COLORS.line}` }}>
            {[["Velo Certified", "Wix"], ["Wix Legend Partner", "Agency tier"], ["MS, Data Science", "NLP thesis"], ["Karachi, working UK / US / AU hours", "Global clients only"]].map(([k, d]) => (
              <div key={k} style={{ padding: "20px 28px 0 0", marginRight: 28, borderRight: `1px solid ${COLORS.line}`, paddingRight: 28 }}>
                <span className="serif" style={{ fontSize: 15, display: "block", marginBottom: 2 }}>{k}</span>
                <span style={{ fontSize: 12.5, color: COLORS.inkMute }}>{d}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <HeroGraphic />
          <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
            <img src="/badges/wix-legend.png" alt="Wix Legend Partner" className="hover-lift" style={{ width: 64, height: 64, borderRadius: "50%" }} />
            <img src="/badges/wix-certified.png" alt="Wix Studio Certified Developer Expert" className="hover-lift" style={{ width: 64, height: 64, borderRadius: "50%" }} />
          </div>
        </div>
      </div>
    </header>
  );
}
