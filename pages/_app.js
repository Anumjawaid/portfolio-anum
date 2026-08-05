import GlobalStyle from "../components/GlobalStyle";
import { COLORS } from "../styles/theme";

export default function App({ Component, pageProps }) {
  return (
    <div style={{ background: COLORS.paper, color: COLORS.ink, fontFamily: "Inter, sans-serif", lineHeight: 1.65, minHeight: "100vh" }}>
      <GlobalStyle />
      <Component {...pageProps} />
    </div>
  );
}
