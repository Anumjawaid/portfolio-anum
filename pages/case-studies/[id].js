import Head from "next/head";
import Link from "next/link";
import Nav from "../../components/Nav";
import Carousel from "../../components/Carousel";
import Eyebrow from "../../components/Eyebrow";
import { Footer } from "../../components/StaticSections2";
import { COLORS, CALENDLY_URL } from "../../styles/theme";
import { getCaseStudies } from "../../lib/sheet";
import { ArrowLeft, Calendar } from "lucide-react";

const wrap = { maxWidth: 1120, margin: "0 auto", padding: "0 32px" };

export default function CaseStudyPage({ caseStudy }) {
  if (!caseStudy) return null;

  return (
    <>
      <Head>
        <title>{caseStudy.title} — Anum Jawaid</title>
        <meta name="description" content={caseStudy.problem} />
      </Head>
      <Nav />
      <section style={{ padding: "64px 0 96px" }}>
        <div style={wrap}>
          <Link href="/#work" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 600, color: COLORS.inkSoft, textDecoration: "none", marginBottom: 32 }}>
            <ArrowLeft size={15} /> Back to all case studies
          </Link>
          <Eyebrow>{caseStudy.industry}</Eyebrow>
          <h1 className="serif" style={{ fontSize: 40, margin: "16px 0 8px", fontWeight: 500, maxWidth: 760 }}>{caseStudy.title}</h1>
          <p style={{ fontSize: 16, color: COLORS.inkSoft, marginBottom: 40 }}>Client: {caseStudy.client}</p>

          <div style={{ display: "flex", gap: 32, marginBottom: 44, flexWrap: "wrap", borderTop: `1px solid ${COLORS.line}`, borderBottom: `1px solid ${COLORS.line}`, padding: "20px 0" }}>
            {[["Platform", caseStudy.platform], ["Core challenge", caseStudy.challenge], ["Backend", caseStudy.backendLabel], ["Industry", caseStudy.industry]].map(([k, v]) => (
              <div key={k} style={{ fontSize: 12, color: COLORS.inkMute, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                {k}
                <b className="serif" style={{ display: "block", color: COLORS.ink, fontSize: 17, fontWeight: 500, marginTop: 5, textTransform: "none", letterSpacing: 0 }}>{v}</b>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 44 }}>
            <Carousel images={caseStudy.images} alt={`${caseStudy.client} — ${caseStudy.title}`} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 48, alignItems: "start" }}>
            <div>
              <h4 className="serif" style={{ fontSize: 20, marginBottom: 14, fontWeight: 500 }}>The problem</h4>
              <p style={{ color: COLORS.inkSoft, marginBottom: 24, fontSize: 15.5 }}>{caseStudy.problem}</p>
              <h4 className="serif" style={{ fontSize: 20, marginBottom: 14, fontWeight: 500 }}>What was built</h4>
              <ul style={{ margin: "0 0 24px", paddingLeft: 18, color: COLORS.inkSoft, fontSize: 15 }}>
                {caseStudy.build.map((b) => <li key={b} style={{ marginBottom: 9 }}>{b}</li>)}
              </ul>
              <div style={{ background: COLORS.paper2, borderLeft: `3px solid ${COLORS.accent}`, padding: "22px 24px", fontSize: 14.5, color: COLORS.inkSoft }}>
                Built on: {caseStudy.stack.join(" · ")}
              </div>
            </div>
            <div style={{ background: COLORS.ink, border: `1px solid ${COLORS.line}`, borderRadius: 4, padding: 24 }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "#7cb3ff", marginBottom: 16 }}>How a request moves through this system</div>
              {caseStudy.flow.map((step, i) => (
                <div key={step}>
                  <div style={{ background: i === 0 || i === caseStudy.flow.length - 1 ? "#122139" : "#0f1217", border: `1px solid ${i === 0 || i === caseStudy.flow.length - 1 ? COLORS.accent : "#2a2f38"}`, borderRadius: 4, padding: "13px 15px", fontSize: 14, color: COLORS.paper }}>
                    {step}
                  </div>
                  {i < caseStudy.flow.length - 1 && <div style={{ display: "flex", justifyContent: "center", padding: "6px 0", color: "#454b56", fontSize: 13 }}>↓</div>}
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 48, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/#start" className="btn-pop" style={{ fontSize: 14.5, fontWeight: 600, background: COLORS.accent, color: "#fff", padding: "15px 26px", borderRadius: 2, textDecoration: "none" }}>
              Start a project like this
            </Link>
            <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn-pop" style={{ fontSize: 14.5, fontWeight: 600, background: "transparent", color: COLORS.ink, padding: "15px 26px", borderRadius: 2, border: `1px solid ${COLORS.lineStrong}`, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Calendar size={15} /> Book a call
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export async function getStaticPaths() {
  try {
    const caseStudies = await getCaseStudies();
    return {
      paths: caseStudies.map((c) => ({ params: { id: c.id } })),
      fallback: "blocking", // new sheet rows get a working page on first visit, then get cached
    };
  } catch (err) {
    console.error(err.message);
    return { paths: [], fallback: "blocking" };
  }
}

export async function getStaticProps({ params }) {
  const caseStudies = await getCaseStudies();
  const caseStudy = caseStudies.find((c) => c.id === params.id);
  if (!caseStudy) return { notFound: true };
  return { props: { caseStudy }, revalidate: 300 };
}
