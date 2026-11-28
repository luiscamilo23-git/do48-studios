"use client";
import Image from "next/image";
import { useState, useRef } from "react";

export default function Gallery({ images, name }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState("50% 50%");
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    setPos(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <div className="gal">
      <div className="gal-thumbs">
        {images.map((src, k) => (
          <button key={src} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={`Foto ${k + 1}`}>
            <Image src={src} alt="" fill sizes="80px" />
          </button>
        ))}
      </div>
      <div
        ref={ref}
        className={`gal-main ${zoom ? "zoomed" : ""}`}
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={move}
      >
        {images.map((src, k) => (
          <Image
            key={src}
            src={src}
            alt={`${name} ${k + 1}`}
            fill
            priority={k === 0}
            sizes="(max-width:900px) 100vw, 55vw"
            className={k === i ? "show" : ""}
            style={k === i ? { transformOrigin: pos } : undefined}
          />
        ))}
        <span className="gal-count">{String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
        <span className="gal-hint">Pasa el mouse para ampliar</span>
        <div className="gal-arrows">
          <button onClick={() => setI((i - 1 + images.length) % images.length)} aria-label="Anterior">←</button>
          <button onClick={() => setI((i + 1) % images.length)} aria-label="Siguiente">→</button>
        </div>
      </div>
    </div>
  );
}
