const css = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; }
  .serif { font-family: 'Fraunces', serif; }

  .reveal { opacity: 0; transform: translateY(18px); transition: opacity .6s ease, transform .6s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }

  .hover-lift { transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
  .hover-lift:hover { transform: translateY(-6px); box-shadow: 0 18px 32px rgba(20,24,31,0.10); border-color: #308afc; }

  .chip-hover { transition: all .2s ease; }
  .chip-hover:hover { border-color: #308afc !important; color: #1f63c4 !important; transform: translateY(-2px); box-shadow: 0 8px 16px rgba(48,138,252,0.14); }

  .btn-pop { transition: transform .18s ease, box-shadow .18s ease, filter .18s ease; }
  .btn-pop:hover { transform: translateY(-2px); box-shadow: 0 10px 22px rgba(48,138,252,0.28); }
  .btn-pop:active { transform: translateY(0); }

  .tag-pop { transition: transform .15s ease; }
  .tag-pop:hover { transform: scale(1.06); }

  @keyframes floatY { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
  .float-anim { animation: floatY 6s ease-in-out infinite; }

  @keyframes pulseDot { 0%,100% { opacity: 0.55; r: 4; } 50% { opacity: 1; r: 5.5; } }
  .pulse-dot { animation: pulseDot 2.4s ease-in-out infinite; transform-origin: center; }

  @keyframes dashFlow { to { stroke-dashoffset: -24; } }
  .flow-line { stroke-dasharray: 4 6; animation: dashFlow 1.2s linear infinite; }

  @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  .marquee-track { display: flex; width: max-content; animation: marquee 22s linear infinite; }

  .testimonial-card { transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
  .testimonial-card:hover { transform: translateY(-5px); box-shadow: 0 16px 30px rgba(20,24,31,0.09); border-color: #308afc; }
`;

export default function GlobalStyle() {
  // dangerouslySetInnerHTML is used deliberately here: JSX text children get
  // HTML-escaped on the server (e.g. ' becomes &#x27;) but not re-escaped on the
  // client during hydration, which causes a text-mismatch error. Setting raw HTML
  // bypasses that escaping entirely, so server and client output are identical.
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
