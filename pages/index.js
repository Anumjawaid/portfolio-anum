import { useRef, useState } from "react";
import Head from "next/head";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import { Why, Services, Testimonials } from "../components/StaticSections";
import CaseStudiesSection from "../components/CaseStudiesSection";
import { Process, Reach, QualifyForm, Footer } from "../components/StaticSections2";
import { getCaseStudies, groupByIndustry, findFirstByTag } from "../lib/sheet";

export default function Home({ industries }) {
  const [jumpTarget, setJumpTarget] = useState(null);
  const caseSectionRef = useRef(null);

  function handleJumpToCapability(tagId) {
    const target = findFirstByTag(industries, tagId);
    if (target) {
      setJumpTarget({ ...target, nonce: Date.now() });
      setTimeout(() => {
        caseSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 30);
    }
  }

  return (
    <>
      <Head>
        <title>Anum Jawaid — Custom Web &amp; Wix Velo Development</title>
        <link rel="icon" href="/public/favicon.ico" />
        
        <meta name="description" content="Split-payment marketplaces, RBAC, Firebase architecture, and custom API integrations — Wix Velo and full MERN builds for international clients." />
      </Head>
      <Nav />
      <Hero onJumpToCapability={handleJumpToCapability} />
      <Why />
      <Services />
      <Testimonials />
      <CaseStudiesSection industries={industries} jumpTarget={jumpTarget} sectionRef={caseSectionRef} />
      <Process />
      <Reach />
      <QualifyForm />
      <Footer />
    </>
  );
}

export async function getStaticProps() {
  try {
    const caseStudies = await getCaseStudies();
    const industries = groupByIndustry(caseStudies);
    return { props: { industries }, revalidate: 300 };
  } catch (err) {
    // If the sheet isn't configured yet, don't crash the build -- show an empty state instead.
    console.error(err.message);
    return { props: { industries: [] }, revalidate: 60 };
  }
}