import Link from "next/link";
import { COLORS } from "../styles/theme";

const wrap = { maxWidth: 1120, margin: "0 auto", padding: "0 32px" };

export default function Nav() {
  const links = [
    ["Why me", "/#why"],
    ["Services", "/#services"],
    ["Case studies", "/#work"],
    ["Process", "/#process"],
    ["Start a project", "/#start"],
  ];
  return (
    <nav style={{ borderBottom: `1px solid ${COLORS.line}`, position: "sticky", top: 0, background: "rgba(255,251,245,0.94)", backdropFilter: "blur(6px)", zIndex: 50 }}>
      <div style={{ ...wrap, display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>
        <Link href="/" className="serif" style={{ fontSize: 19, fontWeight: 500, textDecoration: "none", color: COLORS.ink }}>
          Anum Jawaid
        </Link>
        <div style={{ display: "flex", gap: 30, fontSize: 14, color: COLORS.inkSoft }}>
          {links.map(([label, href]) => (
            <a key={href} href={href} style={{ color: COLORS.inkSoft, textDecoration: "none" }}>{label}</a>
          ))}
        </div>
        <a href="/#start" className="btn-pop" style={{ fontSize: 13.5, fontWeight: 600, background: COLORS.accent, color: "#fff", padding: "10px 20px", borderRadius: 2, textDecoration: "none" }}>
          Get a scoped quote
        </a>
      </div>
    </nav>
  );
}
