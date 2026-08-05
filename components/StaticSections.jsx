import { COLORS } from "../styles/theme";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";
import { CreditCard, ShieldCheck, Database, Plug, Code2, Search, Star, Quote } from "lucide-react";

const wrap = { maxWidth: 1120, margin: "0 auto", padding: "0 32px" };

export function Why() {
  const items = [
    ["I scope before I build.", "You get an architecture plan before I write a line of code, so there's no surprise mid-project."],
    ["I say no when you don't need custom work.", "If a template or an existing app solves it, I'll tell you — even if it means a smaller invoice."],
    ["You get documentation, not dependency.", "Every build ships with a plain-language explanation of how it works."],
    ["I work your time zone, not mine.", "Clients across the UK, US, Canada and Australia — communication is scheduled around you."],
  ];
  return (
    <section id="why" style={{ padding: "88px 0", borderBottom: `1px solid ${COLORS.line}` }}>
      <div style={wrap}>
        <Reveal>
          <div style={{ maxWidth: 620, marginBottom: 52 }}>
            <Eyebrow>Why work with me</Eyebrow>
            <h2 className="serif" style={{ fontSize: 32, margin: "16px 0 14px", fontWeight: 500 }}>The honest version of "why choose me"</h2>
            <p style={{ color: COLORS.inkSoft, fontSize: 16 }}>Not a list of adjectives. Here's what actually happens on a project with me.</p>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {items.map(([b, d]) => (
              <li key={b} style={{ display: "flex", gap: 16, padding: "18px 0", borderBottom: `1px solid ${COLORS.line}` }}>
                <span className="serif" style={{ color: COLORS.brass, fontSize: 18, flexShrink: 0 }}>—</span>
                <p style={{ color: COLORS.inkSoft, fontSize: 15 }}><b style={{ color: COLORS.ink, fontWeight: 600 }}>{b}</b> {d}</p>
              </li>
            ))}
          </ul>
          <div style={{ background: COLORS.paper2, borderLeft: `3px solid ${COLORS.accent}`, padding: "26px 28px", fontSize: 15.5, color: COLORS.inkSoft }}>
            <b className="serif" style={{ color: COLORS.ink, fontWeight: 500, fontSize: 16, display: "block", marginBottom: 6 }}>A quick, direct note</b>
            Most "web design" sites are now built by AI tools in an afternoon, and they look fine. What they can't do is
            the part that actually runs your business — payment logic, permission systems, integrations that don't
            break silently. That's the gap I work in. If you just need a nice-looking page, I'm probably not the
            cheapest option. If you need something with real logic behind it, that's exactly where I'm useful.
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const cards = [
    [CreditCard, "01", "Split-payment marketplaces", "Two-sided marketplaces where one payment needs to divide automatically between multiple parties — the Uber/Airbnb pattern."],
    [ShieldCheck, "02", "Role-based access control", "Different user types — admins, vendors, customers — with different visibility, enforced on the backend, not hidden in the UI."],
    [Database, "03", "Firebase-backed architecture", "When native site-builder data collections aren't enough — real-time sync, relational data, external logic."],
    [Plug, "04", "Custom API integrations", "Connecting your site to the tools you already run on — CRMs, payment processors, booking systems — with real error handling."],
    [Code2, "05", "Full custom / MERN builds", "When the project outgrows a site builder entirely — a bespoke React, Node, and MongoDB application built from scratch."],
    [Search, "06", "Audits for underperforming sites", "If your current site was built fast and cheap and it shows, I'll tell you exactly what's wrong and give you a scoped fix."],
  ];
  return (
    <section id="services" style={{ padding: "88px 0", borderBottom: `1px solid ${COLORS.line}` }}>
      <div style={wrap}>
        <Reveal>
          <div style={{ maxWidth: 620, marginBottom: 52 }}>
            <Eyebrow>What I build</Eyebrow>
            <h2 className="serif" style={{ fontSize: 32, margin: "16px 0 14px", fontWeight: 500 }}>Six kinds of work, all with logic in them</h2>
            <p style={{ color: COLORS.inkSoft, fontSize: 16 }}>Each one is something a page builder or an AI site tool can't produce on its own.</p>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderTop: `1px solid ${COLORS.line}`, borderLeft: `1px solid ${COLORS.line}` }}>
          {cards.map(([Icon, num, title, desc], i) => (
            <Reveal key={num} delay={i * 60}>
              <div className="hover-lift" style={{ borderRight: `1px solid ${COLORS.line}`, borderBottom: `1px solid ${COLORS.line}`, borderTop: "1px solid transparent", padding: 34, background: COLORS.paper, height: "100%" }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: COLORS.accentTint, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  <Icon size={19} color={COLORS.accentDeep} />
                </div>
                <span className="serif" style={{ fontSize: 13, color: COLORS.brass, marginBottom: 10, display: "block" }}>{num}</span>
                <h3 style={{ fontSize: 19, marginBottom: 10, fontWeight: 600 }}>{title}</h3>
                <p style={{ color: COLORS.inkSoft, fontSize: 14.5 }}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  { quote: "We hired Anum to build custom functionality on our Wix website, including third-party API integrations and advanced database workflows. Several developers told us our requirements couldn't be achieved within Wix, but Anum not only delivered the solution, she also suggested improvements that made the system easier to manage. We continue to work with her for ongoing development.", name: "Wix client", service: "Custom Site Functionalities", source: "Wix Marketplace", date: "Jun 2026", rating: 5 },
  { quote: "When we accidentally disrupted our CMS register and caused issues with the functionality of our app, we were incredibly relieved to receive a fast and decisive solution within less than 24 hours. Anum immediately approached the situation with professionalism, precision, and a clear understanding of the problem — and personally handled everything.", name: "Steve", service: "Site Updates", source: "Wix Marketplace", date: "May 2026", rating: 5 },
  { quote: "Anum was very pleasant to deal with. She had to pick up from a previous developer who could not complete the job, which made estimating the effort harder than expected. To her immense credit, she did not give up — she just put in the effort required to get it over the line.", name: "Anum (client)", service: "Custom Site Functionalities", source: "Wix Marketplace & Upwork", date: "Apr 2026", rating: 5 },
  { quote: "We hired Anum for custom site functionality work and she delivered exactly what we needed. The requirements involved improving and extending existing CMS behavior — she quickly understood the structure and implemented the solution without disrupting anything else on the site.", name: "Wix client", service: "Custom Site Functionalities", source: "Wix Marketplace", date: "May 2026", rating: 5 },
  { quote: "Anum was very responsive to my requests, delivered the project on time, and was very professional. I would definitely recommend her services and talent to clients seeking web design or web development.", name: "Morgan", service: "Redesign Website", source: "Wix Marketplace", date: "Aug 2025", rating: 5 },
  { quote: "Amazing work, highly recommend her and definitely will hire her again.", name: "Danny", service: "Classic Website Design", source: "Wix Marketplace", date: "Nov 2025", rating: 5 },
];

const UPWORK_ENDORSEMENTS = ["Clear Communicator", "Committed to Quality", "Solution Oriented", "Detail Oriented"];

function Stars({ count }) {
  return (
    <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} fill={COLORS.brass} color={COLORS.brass} />
      ))}
    </div>
  );
}

export function Testimonials() {
  const marqueeItems = [...UPWORK_ENDORSEMENTS, "5.0 rating — Wix-Velo Site Improvements", "4.0 rating — Wix form with API/CRM mapping", ...UPWORK_ENDORSEMENTS];
  return (
    <section style={{ padding: "88px 0", borderBottom: `1px solid ${COLORS.line}`, background: COLORS.paper2 }}>
      <div style={wrap}>
        <Reveal>
          <div style={{ maxWidth: 620, marginBottom: 28 }}>
            <Eyebrow>What clients say</Eyebrow>
            <h2 className="serif" style={{ fontSize: 32, margin: "16px 0 14px", fontWeight: 500 }}>Real reviews, from Wix Marketplace and Upwork</h2>
            <p style={{ color: COLORS.inkSoft, fontSize: 16 }}>
              Unedited, pulled directly from client feedback on the platforms I work through.{" "}
              <a href="https://www.wix.com/studio/community/partners/anum-jawaid#services-and-reviews" target="_blank" rel="noreferrer" style={{ color: COLORS.accent, fontWeight: 600 }}>
                See more on Wix Marketplace →
              </a>
            </p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="hover-lift" style={{ background: COLORS.ink, borderRadius: 8, padding: "18px 20px", marginBottom: 40, display: "inline-block", maxWidth: "100%" }}>
            <img src="/badges/upwork-strip.jpg" alt="Anum J. on Upwork — 100% Job Success, Top Rated" style={{ maxWidth: "100%", height: "auto", display: "block", borderRadius: 4 }} />
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginBottom: 40 }}>
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name + i} delay={i * 70}>
              <div className="testimonial-card" style={{ background: COLORS.paper, border: `1px solid ${COLORS.line}`, borderRadius: 6, padding: 26, height: "100%", display: "flex", flexDirection: "column" }}>
                <Quote size={20} color={COLORS.accent} style={{ marginBottom: 10, opacity: 0.6 }} />
                <Stars count={t.rating} />
                <p style={{ fontSize: 14.5, color: COLORS.inkSoft, marginBottom: 20, flex: 1 }}>&ldquo;{t.quote}&rdquo;</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10, borderTop: `1px solid ${COLORS.line}`, paddingTop: 14 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: COLORS.accentTint, color: COLORS.accentDeep, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: COLORS.inkMute }}>{t.service} · {t.source} · {t.date}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div style={{ overflow: "hidden", borderTop: `1px solid ${COLORS.line}`, borderBottom: `1px solid ${COLORS.line}`, padding: "18px 0" }}>
          <div className="marquee-track">
            {marqueeItems.concat(marqueeItems).map((label, i) => (
              <span key={i} className="tag-pop" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: COLORS.inkSoft, background: COLORS.paper, border: `1px solid ${COLORS.line}`, borderRadius: 20, padding: "8px 16px", marginRight: 12, whiteSpace: "nowrap" }}>
                <Star size={12} fill={COLORS.brass} color={COLORS.brass} /> {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
