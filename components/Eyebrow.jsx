import { COLORS } from "../styles/theme";

export default function Eyebrow({ children, color }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12.5, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: color || COLORS.accent }}>
      <span style={{ width: 22, height: 1, background: color || COLORS.accent }} />
      {children}
    </div>
  );
}
