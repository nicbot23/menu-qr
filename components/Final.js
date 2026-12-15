"use client";

import { useEffect, useRef, useState } from "react";
import { final, whatsapp, secciones } from "../app/config";
import { Ondas, Grulla } from "./Adornos";

const frase = secciones.flatMap((s) => s.postres).map((p) => p.frase).join(" ");

const pasos = [
  { pregunta: final.preguntaFinal, nota: null },
  { pregunta: "¿Pero estás segura?", nota: "Piénsalo bien… (o no tanto 😌)" },
  { pregunta: "Conste que te advertí…", nota: "Después no hay devoluciones. ¿Aceptas?" },
];

const textosNo = [
  "No",
  "¿Segura? 🥺",
  "Piénsalo otra vez",
  "Ese botón está roto",
  "Prueba con el otro 😉",
  "Ups, se me escapó",
  "404: «no» no existe",
  "Ya casi no lo ves…",
];

export default function Final() {
  const [paso, setPaso] = useState(0); // 0, 1, 2 = preguntas · 3 = aceptado
  const [noes, setNoes] = useState(0);
  const [pos, setPos] = useState(null); // null = posición inicial junto al «Sí»
  const zona = useRef(null);
  const btnSi = useRef(null);
  const btnNo = useRef(null);

  const link = `https://wa.me/${whatsapp.numero}?text=${encodeURIComponent(whatsapp.mensaje)}`;

  useEffect(() => {
    if (paso !== 3) return;
    const t = setTimeout(() => { window.location.href = link; }, 2600);
    return () => clearTimeout(t);
  }, [paso, link]);

  // El «No» salta a un lugar al azar dentro de su zona, sin tapar el «Sí»
  const huir = () => {
    const z = zona.current.getBoundingClientRect();
    const s = btnSi.current.getBoundingClientRect();
    const n = btnNo.current.getBoundingClientRect();
    const bw = Math.min(n.width, 170), bh = n.height;
    let left = 0, top = 0;
    for (let k = 0; k < 40; k++) {
      left = Math.random() * Math.max(z.width - bw, 0);
      top = Math.random() * Math.max(z.height - bh, 0);
      const choca = !(left + bw < s.left - z.left - 40 || left > s.right - z.left + 40 || top + bh < s.top - z.top - 30 || top > s.bottom - z.top + 30);
      const cerca = pos && Math.abs(left - pos.left) < 50 && Math.abs(top - pos.top) < 30;
      if (!choca && !cerca) break;
    }
    setPos({ left, top });
    setNoes((v) => v + 1);
  };

  const si = () => {
    setNoes(0);
    setPos(null);
    setPaso((p) => p + 1);
  };

  const escalaSi = Math.min(1 + noes * 0.1, 1.45);
  const escalaNo = Math.max(1 - noes * 0.07, 0.55);

  return (
    <section id="final" className="final">
      <div className="final-marco">
        <p className="final-eyebrow">Nota del chef</p>
        <p className="final-intro">{final.intro}</p>
        <p className="final-frase">{frase}</p>
        <Ondas ancho={160} lineas={4} className="final-ondas" />
        <p className="final-p1">{final.pregunta1}</p>
        <figure className="cita">
          <blockquote>«{final.cita}»</blockquote>
          <figcaption>{final.citaRef}</figcaption>
        </figure>
        <p className="final-p2">{final.pregunta2}</p>

        {paso < 3 ? (
          <div className="decision" key={paso}>
            <h3 className="pregunta">{pasos[paso].pregunta}</h3>
            {pasos[paso].nota && <p className="nota">{pasos[paso].nota}</p>}
            {noes > 0 && <p className="nota pista">El «sí» está creciendo por algo… 😏</p>}
            <div className="botones" ref={zona}>
              <button ref={btnSi} className="btn btn-si" style={{ transform: `scale(${escalaSi})` }} onClick={si}>
                Sí
              </button>
              <button
                ref={btnNo}
                className={`btn btn-no${pos ? " suelto" : ""}`}
                style={pos ? { left: pos.left, top: pos.top, transform: `scale(${escalaNo})` } : undefined}
                onClick={huir}
                onPointerEnter={(e) => e.pointerType === "mouse" && huir()}
              >
                {textosNo[Math.min(noes, textosNo.length - 1)]}
              </button>
            </div>
            <div className="pasos" aria-hidden="true">
              {[0, 1, 2].map((k) => <i key={k} className={k < paso ? "on" : k === paso ? "actual" : ""} />)}
            </div>
          </div>
        ) : (
          <div className="aceptado">
            <div className="corazones" aria-hidden="true">
              {Array.from({ length: 18 }).map((_, k) => (
                <span key={k} style={{ left: `${(k * 53) % 100}%`, animationDelay: `${(k % 6) * 0.25}s`, fontSize: `${14 + (k % 4) * 6}px` }}>♥</span>
              ))}
            </div>
            <div className="grullas mini" aria-hidden="true"><Grulla /><Grulla espejo /></div>
            <h3 className="pregunta">¡Dijiste que sí!</h3>
            <p className="nota">Ahora mismo te llevo a WhatsApp para que me lo digas…</p>
            <a className="btn btn-oro" href={link}>Enviar mi respuesta 💌</a>
          </div>
        )}
      </div>
    </section>
  );
}
