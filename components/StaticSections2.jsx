import { useState } from "react";
import { COLORS, CALENDLY_URL, EMAIL, COUNTRY_CODES } from "../styles/theme";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import { Calendar, Quote, Star } from "lucide-react";

const wrap = { maxWidth: 1120, margin: "0 auto", padding: "0 32px" };

export function Process() {
  const steps = [
    ["01", "Scope the actual problem", "A short call or written brief to understand what the system needs to do. I'll tell you directly if something doesn't need custom development."],
    ["02", "Architecture before code", "For anything with real logic — payments, permissions, integrations — I map the data flow and edge cases before building. You see the plan first."],
    ["03", "Build in reviewable stages", "Delivered in chunks you can test, not one large reveal at the end. Each stage comes with what changed and why."],
    ["04", "Launch and hand-off", "Documentation of what was built and how it works, so you're not dependent on me for basic maintenance."],
  ];
  return (
    <section id="process" style={{ padding: "88px 0", borderBottom: `1px solid ${COLORS.line}` }}>
      <div style={wrap}>
        <Reveal>
          <div style={{ maxWidth: 620, marginBottom: 52 }}>
            <Eyebrow>How this runs</Eyebrow>
            <h2 className="serif" style={{ fontSize: 32, margin: "16px 0 14px", fontWeight: 500 }}>Four stages, nothing hidden in the middle</h2>
          </div>
        </Reveal>
        <div style={{ borderTop: `1px solid ${COLORS.line}` }}>
          {steps.map(([idx, title, desc]) => (
            <div key={idx} style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: 28, padding: "30px 0", borderBottom: `1px solid ${COLORS.line}` }}>
              <div className="serif" style={{ fontSize: 28, color: COLORS.lineStrong }}>{idx}</div>
              <div>
                <h4 style={{ fontSize: 17, fontWeight: 600, marginBottom: 6 }}>{title}</h4>
                <p style={{ color: COLORS.inkSoft, fontSize: 14.5, maxWidth: 560 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Reach() {
  const rows = [
    ["United Kingdom", "Overlap scheduled in your afternoon, my evening"],
    ["United States & Canada", "Calls and async updates across time zones"],
    ["Australia", "Early morning overlap, structured async the rest of the day"],
  ];
  return (
    <section style={{ padding: "88px 0", borderBottom: `1px solid ${COLORS.line}` }}>
      <div style={wrap}>
        <Reveal>
          <div style={{ maxWidth: 620, marginBottom: 52 }}>
            <Eyebrow>Where I work</Eyebrow>
            <h2 className="serif" style={{ fontSize: 32, margin: "16px 0 14px", fontWeight: 500 }}>Global clients, scheduled around your hours</h2>
          </div>
        </Reveal>
        <div style={{ display: "flex", borderTop: `1px solid ${COLORS.line}`, borderLeft: `1px solid ${COLORS.line}` }}>
          {rows.map(([k, d]) => (
            <div key={k} style={{ flex: 1, borderRight: `1px solid ${COLORS.line}`, padding: "26px 24px" }}>
              <span className="serif" style={{ fontSize: 20, display: "block", marginBottom: 6 }}>{k}</span>
              <span style={{ fontSize: 13.5, color: COLORS.inkMute }}>{d}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QualifyForm() {
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [phone, setPhone] = useState("");
const [phoneCountryCode, setPhoneCountryCode] = useState("+44");
  const [marketplaceDetail, setMarketplaceDetail] = useState("2");
  const [rbacDetail, setRbacDetail] = useState("2-3");
  const [integrationDetail, setIntegrationDetail] = useState("");
  const [auditDetail, setAuditDetail] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");

  const fieldStyle = { width: "100%", background: COLORS.paper, border: `1px solid ${COLORS.lineStrong}`, color: COLORS.ink, padding: "12px 14px", borderRadius: 2, fontFamily: "Inter, sans-serif", fontSize: 14.5 };
  const labelStyle = { display: "block", fontSize: 12.5, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: COLORS.inkSoft, marginBottom: 9 };

  async function submitForm() {
  const reasonLabel = {
    marketplace: "A marketplace or multi-party payment system",
    rbac: "Different user roles/permissions on one site",
    integration: "Connecting my site to another tool or API",
    audit: "My current site is slow, broken, or hard to maintain",
    feature: "A specific custom feature (uploads, interactivity, etc.)",
    unsure: "Not sure yet — I need advice",
  }[reason] || reason;

  let detailLine = "";
  if (reason === "marketplace") detailLine = `Split detail: ${marketplaceDetail} parties`;
  if (reason === "rbac") detailLine = `Role detail: ${rbacDetail}`;
  if (reason === "integration") detailLine = `Connecting to: ${integrationDetail}`;
  if (reason === "audit") detailLine = `Current site built on: ${auditDetail}`;

  setStatus("sending");
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone: phone ? `${phoneCountryCode} ${phone}` : "", reasonLabel, detailLine, brief }),
    });
    if (!res.ok) throw new Error("Send failed");
    setStatus("sent");
  } catch (err) {
    setStatus("error");
  }
}

  return (
    <section id="start" style={{ padding: "88px 0", background: COLORS.paper2 }}>
      <div style={wrap}>
        <Reveal>
          <div style={{ maxWidth: 620, marginBottom: 52 }}>
            <Eyebrow>Start here</Eyebrow>
            <h2 className="serif" style={{ fontSize: 32, margin: "16px 0 14px", fontWeight: 500 }}>Tell me what you're actually trying to solve</h2>
            <p style={{ color: COLORS.inkSoft, fontSize: 16 }}>Not a generic contact form. Answer honestly and it routes straight to the right scope.</p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 32, alignItems: "start" }}>
          <div style={{ background: COLORS.paper, border: `1px solid ${COLORS.line}`, borderRadius: 4, padding: 44 }}>
            <div style={{ marginBottom: 22 }}>
              <label style={labelStyle}>What best describes what you need?</label>
              <select style={fieldStyle} value={reason} onChange={(e) => setReason(e.target.value)}>
                <option value="">Select one</option>
                <option value="marketplace">A marketplace or multi-party payment system</option>
                <option value="rbac">Different user roles/permissions on one site</option>
                <option value="integration">Connecting my site to another tool or API</option>
                <option value="audit">My current site is slow, broken, or hard to maintain</option>
                <option value="feature">A specific custom feature (uploads, interactivity, etc.)</option>
                <option value="unsure">Not sure yet — I need advice</option>
              </select>
            </div>

            {reason === "marketplace" && (
              <div style={{ borderLeft: `2px solid ${COLORS.brass}`, paddingLeft: 18, marginBottom: 22 }}>
                <label style={labelStyle}>How many parties does a single payment split between?</label>
                <select style={fieldStyle} value={marketplaceDetail} onChange={(e) => setMarketplaceDetail(e.target.value)}>
                  <option value="2">2 (e.g. platform + seller)</option>
                  <option value="3plus">3 or more</option>
                  <option value="varies">Varies by transaction/tier</option>
                </select>
              </div>
            )}
            {reason === "rbac" && (
              <div style={{ borderLeft: `2px solid ${COLORS.brass}`, paddingLeft: 18, marginBottom: 22 }}>
                <label style={labelStyle}>How many distinct user roles are involved?</label>
                <select style={fieldStyle} value={rbacDetail} onChange={(e) => setRbacDetail(e.target.value)}>
                  <option value="2-3">2–3 roles</option>
                  <option value="4plus">4 or more</option>
                  <option value="unsure">Not fully defined yet</option>
                </select>
              </div>
            )}
            {reason === "integration" && (
              <div style={{ borderLeft: `2px solid ${COLORS.brass}`, paddingLeft: 18, marginBottom: 22 }}>
                <label style={labelStyle}>What are you trying to connect to?</label>
                <input style={fieldStyle} value={integrationDetail} onChange={(e) => setIntegrationDetail(e.target.value)} placeholder="e.g. Stripe, a CRM, a booking system, an internal API" />
              </div>
            )}
            {reason === "audit" && (
              <div style={{ borderLeft: `2px solid ${COLORS.brass}`, paddingLeft: 18, marginBottom: 22 }}>
                <label style={labelStyle}>What's the current site built on?</label>
                <input style={fieldStyle} value={auditDetail} onChange={(e) => setAuditDetail(e.target.value)} placeholder="e.g. Wix, WordPress, Shopify" />
              </div>
            )}

            <div style={{ marginBottom: 22 }}><label style={labelStyle}>Your name</label><input style={fieldStyle} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" /></div>
            <div style={{ marginBottom: 22 }}><label style={labelStyle}>Email</label><input type="email" style={fieldStyle} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" /></div>
            <div style={{ marginBottom: 22 }}>
  <label style={labelStyle}>Phone (optional)</label>
  <div style={{ display: "flex", gap: 8 }}>
    <select style={{ ...fieldStyle, width: 150, flexShrink: 0 }} value={phoneCountryCode} onChange={(e) => setPhoneCountryCode(e.target.value)}>
      {COUNTRY_CODES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
    </select>
    <input type="tel" style={fieldStyle} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="7123 456789" />
  </div>
</div>
            <div style={{ marginBottom: 22 }}><label style={labelStyle}>Anything else worth knowing up front</label><textarea style={{ ...fieldStyle, minHeight: 90, resize: "vertical" }} value={brief} onChange={(e) => setBrief(e.target.value)} placeholder="Timeline, budget range, links to what exists today." /></div>

            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <button onClick={submitForm} disabled={status === "sending"} className="btn-pop" style={{ fontSize: 14.5, fontWeight: 600, background: COLORS.accent, color: "#fff", padding: "15px 26px", borderRadius: 2, border: "none", cursor: status === "sending" ? "wait" : "pointer", opacity: status === "sending" ? 0.7 : 1 }}>
  {status === "sending" ? "Sending…" : status === "sent" ? "Sent ✓" : "Send this"}
</button>
{status === "error" && <span style={{ fontSize: 13, color: "#c0392b" }}>Something went wrong — try again, or email directly.</span>}
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn-pop" style={{ fontSize: 14.5, fontWeight: 600, background: "transparent", color: COLORS.ink, padding: "15px 26px", borderRadius: 2, border: `1px solid ${COLORS.lineStrong}`, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
                <Calendar size={15} /> Or book a call directly
              </a>
            </div>
          </div>

          <Reveal delay={120}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="hover-lift" style={{ background: COLORS.ink, borderRadius: 6, padding: 28 }}>
                <Quote size={18} color="#7cb3ff" style={{ marginBottom: 10, opacity: 0.7 }} />
                <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill={COLORS.brass} color={COLORS.brass} />)}
                </div>
                <p style={{ color: "#c1c5cf", fontSize: 14, marginBottom: 16 }}>
                  &ldquo;We hired Anum to build custom functionality on our Wix website, including third-party API integrations…&rdquo;
                </p>
                <div style={{ fontSize: 12.5, color: "#8a8f97" }}>Custom Site Functionalities · Wix Marketplace</div>
              </div>
              <div className="hover-lift" style={{ background: COLORS.paper, border: `1px solid ${COLORS.line}`, borderRadius: 6, padding: 24, display: "flex", gap: 24 }}>
                <div>
                  <div className="serif" style={{ fontSize: 26, color: COLORS.accentDeep }}>5.0</div>
                  <div style={{ fontSize: 12, color: COLORS.inkMute }}>Avg. Wix Marketplace rating</div>
                </div>
                <div>
                  <div className="serif" style={{ fontSize: 26, color: COLORS.accentDeep }}>3</div>
                  <div style={{ fontSize: 12, color: COLORS.inkMute }}>Time zones covered daily</div>
                </div>
              </div>
              <div className="hover-lift" style={{ background: COLORS.accentTint, border: `1px solid ${COLORS.accent}`, borderRadius: 6, padding: 24 }}>
                <p style={{ fontSize: 14, color: COLORS.accentDeep, fontWeight: 600, marginBottom: 8 }}>Prefer to just talk it through?</p>
                <p style={{ fontSize: 13.5, color: COLORS.inkSoft, marginBottom: 14 }}>Skip the form — grab 15 minutes on my calendar directly.</p>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn-pop" style={{ fontSize: 13.5, fontWeight: 600, background: COLORS.accent, color: "#fff", padding: "10px 18px", borderRadius: 2, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <Calendar size={14} /> Book a call
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer style={{ padding: "52px 0" }}>
      <div style={{ ...wrap, display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <img src="/badges/anum-photo.jpg" alt="Anum Jawaid" style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", border: `1px solid ${COLORS.line}` }} />
          <div>
            <div className="serif" style={{ fontSize: 19, fontWeight: 500, marginBottom: 4 }}>Anum Jawaid</div>
            <a href={`mailto:${EMAIL}`} style={{ color: COLORS.accent, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>{EMAIL}</a>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 13, color: COLORS.inkSoft, textAlign: "right" }}>
          <span>Velo Certified — Wix</span>
          <span>Wix Legend Partner</span>
          <span>MS, Data Science</span>
          <span>Karachi — working UK / US / AU hours</span>
        </div>
      </div>
    </footer>
  );
}
