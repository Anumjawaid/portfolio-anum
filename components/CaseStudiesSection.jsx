import { useState, useEffect } from "react";
import Link from "next/link";
import { COLORS } from "../styles/theme";
import Eyebrow from "./Eyebrow";
import Carousel from "./Carousel";
import { ArrowRight } from "lucide-react";

const wrap = { maxWidth: 1120, margin: "0 auto", padding: "0 32px" };

export default function CaseStudiesSection({ industries, jumpTarget, sectionRef }) {
  const [activeIndustryId, setActiveIndustryId] = useState(industries[0]?.id);
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);

  // Respond to a capability chip click from the Hero
  useEffect(() => {
    if (jumpTarget) {
      setActiveIndustryId(jumpTarget.industryId);
      setActiveCaseIndex(jumpTarget.caseIndex);
    }
  }, [jumpTarget]);

  if (!industries.length) {
    return (
      <section id="work" ref={sectionRef} style={{ padding: "88px 0" }}>
        <div style={wrap}>
          <p style={{ color: COLORS.inkSoft }}>
            No case studies found yet. Add rows to your Google Sheet — they'll appear here automatically within a few minutes.
          </p>
        </div>
      </section>
    );
  }

  const activeIndustry = industries.find((i) => i.id === activeIndustryId) || industries[0];
  const activeCase = activeIndustry.cases[activeCaseIndex] || activeIndustry.cases[0];

  return (
    <section id="work" ref={sectionRef} style={{ padding: "88px 0", borderBottom: `1px solid ${COLORS.line}` }}>
      <div style={wrap}>
        <div style={{ background: COLORS.ink, color: COLORS.paper, borderRadius: 4, padding: 48 }}>
          <Eyebrow color="#7cb3ff">Case studies, by industry</Eyebrow>
          <h2 className="serif" style={{ color: COLORS.paper, fontSize: 30, margin: "14px 0 8px", fontWeight: 500 }}>
            What "custom development" actually meant, project by project
          </h2>
          <p style={{ color: "#a8adb8", fontSize: 15.5, maxWidth: 560, marginBottom: 36 }}>
            Pulled live from a Google Sheet — new projects show up here automatically.
          </p>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24, borderBottom: "1px solid #2a2f38" }}>
            {industries.map((ind) => (
              <button
                key={ind.id}
                onClick={() => { setActiveIndustryId(ind.id); setActiveCaseIndex(0); }}
                style={{
                  fontSize: 13.5, fontWeight: 600, color: ind.id === activeIndustryId ? COLORS.paper : "#8a8f97",
                  background: "none", border: "none", padding: "12px 4px", cursor: "pointer",
                  marginRight: 22, borderBottom: ind.id === activeIndustryId ? `2px solid ${COLORS.accent}` : "2px solid transparent",
                }}
              >
                {ind.label}
              </button>
            ))}
          </div>

          {activeIndustry.cases.length > 1 && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 30 }}>
              {activeIndustry.cases.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCaseIndex(i)}
                  style={{
                    fontSize: 12.5, fontWeight: 500, padding: "7px 14px", borderRadius: 20, cursor: "pointer",
                    background: i === activeCaseIndex ? COLORS.accentTint : "transparent",
                    color: i === activeCaseIndex ? COLORS.accentDeep : "#8a8f97",
                    border: `1px solid ${i === activeCaseIndex ? COLORS.accent : "#2a2f38"}`,
                  }}
                >
                  {c.client}
                </button>
              ))}
            </div>
          )}

          <CasePanel c={activeCase} />
        </div>
      </div>
    </section>
  );
}

function CasePanel({ c }) {
  if (!c) return null;
  return (
    <div>
      <h3 className="serif" style={{ fontSize: 20, color: COLORS.paper, marginBottom: 20, fontWeight: 500 }}>{c.title}</h3>
      <div style={{ display: "flex", gap: 32, marginBottom: 30, flexWrap: "wrap", borderTop: "1px solid #2a2f38", borderBottom: "1px solid #2a2f38", padding: "18px 0" }}>
        {[["Client", c.client], ["Platform", c.platform], ["Core challenge", c.challenge], ["Backend", c.backendLabel]].map(([k, v]) => (
          <div key={k} style={{ fontSize: 12, color: "#8a8f97", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            {k}
            <b className="serif" style={{ display: "block", color: COLORS.paper, fontSize: 16, fontWeight: 500, marginTop: 5, textTransform: "none", letterSpacing: 0 }}>{v}</b>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 44, alignItems: "start" }}>
        <div>
          <h4 className="serif" style={{ fontSize: 18, marginBottom: 12, color: COLORS.paper, fontWeight: 500 }}>The problem</h4>
          <p style={{ color: "#c1c5cf", marginBottom: 16, fontSize: 15 }}>{c.problem}</p>
          <h4 className="serif" style={{ fontSize: 18, marginBottom: 12, color: COLORS.paper, fontWeight: 500 }}>What was built</h4>
          <ul style={{ margin: "14px 0 20px", paddingLeft: 18, color: "#c1c5cf", fontSize: 14.5 }}>
            {c.build.map((b) => <li key={b} style={{ marginBottom: 7 }}>{b}</li>)}
          </ul>
          <Link href={`/case-studies/${c.id}`} className="btn-pop" style={{ fontSize: 13.5, fontWeight: 600, background: COLORS.accent, color: "#fff", padding: "12px 20px", borderRadius: 2, border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
            View full case study <ArrowRight size={14} />
          </Link>
        </div>
        <div>
          <Carousel images={c.images} alt={`${c.client} — ${c.title}`} />
          <div style={{ background: "#191d24", border: "1px solid #2a2f38", borderRadius: 4, padding: 22, marginTop: 16 }}>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "#7cb3ff", marginBottom: 16 }}>Request flow</div>
            {c.flow.map((step, i) => (
              <div key={step}>
                <div style={{ background: i === 0 || i === c.flow.length - 1 ? "#122139" : "#0f1217", border: `1px solid ${i === 0 || i === c.flow.length - 1 ? COLORS.accent : "#2a2f38"}`, borderRadius: 4, padding: "12px 14px", fontSize: 13.5, color: COLORS.paper }}>
                  {step}
                </div>
                {i < c.flow.length - 1 && <div style={{ display: "flex", justifyContent: "center", padding: "6px 0", color: "#454b56", fontSize: 13 }}>↓</div>}
              </div>
            ))}
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 18 }}>
              {c.stack.map((s) => (
                <span key={s} className="tag-pop" style={{ fontSize: 11.5, color: "#7cb3ff", background: "#122139", padding: "4px 10px", borderRadius: 3 }}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
