import { useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import { COLORS } from "../styles/theme";

export default function Carousel({ images, alt }) {
  const [index, setIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div
        style={{
          background: "#191d24",
          border: "1px solid #2a2f38",
          borderRadius: 4,
          aspectRatio: "16 / 10",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          color: "#5b6169",
        }}
      >
        <ImageOff size={26} />
        <span style={{ fontSize: 12.5 }}>Screenshot coming soon</span>
      </div>
    );
  }

  const current = images[index];

  return (
    <div style={{ position: "relative", borderRadius: 4, overflow: "hidden", border: "1px solid #2a2f38" }}>
      <img
        src={current.url}
        alt={current.caption ? `${alt} — ${current.caption}` : alt}
        style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block", background: "#0f1217" }}
      />
      {current.caption && (
        <div style={{ position: "absolute", top: 12, left: 12, background: "rgba(20,24,31,0.75)", color: "#fff", fontSize: 12, fontWeight: 600, padding: "5px 12px", borderRadius: 20, letterSpacing: "0.02em" }}>
          {current.caption}
        </div>
      )}
      {images.length > 1 && (
        <>
          <button
            onClick={() => setIndex((index - 1 + images.length) % images.length)}
            aria-label="Previous image"
            className="btn-pop"
            style={navBtnStyle("left")}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => setIndex((index + 1) % images.length)}
            aria-label="Next image"
            className="btn-pop"
            style={navBtnStyle("right")}
          >
            <ChevronRight size={16} />
          </button>
          <div style={{ position: "absolute", bottom: 10, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 6 }}>
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to image ${i + 1}`}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  border: "none",
                  background: i === index ? COLORS.accent : "rgba(255,255,255,0.45)",
                  cursor: "pointer",
                  padding: 0,
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function navBtnStyle(side) {
  return {
    position: "absolute",
    top: "50%",
    [side]: 8,
    transform: "translateY(-50%)",
    width: 30,
    height: 30,
    borderRadius: "50%",
    border: "none",
    cursor: "pointer",
    background: "rgba(20,24,31,0.65)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };
}
