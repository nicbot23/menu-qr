"use client";

import { useEffect, useState } from "react";
import { secciones } from "../app/config";

const todos = secciones.flatMap((s) => s.postres);

function irA(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  el.classList.remove("resaltado");
  void el.offsetWidth; // reinicia la animación
  el.classList.add("resaltado");
}

export default function Menu() {
  const [abierto, setAbierto] = useState(null); // índice del postre tocado

  useEffect(() => {
    if (abierto === null) return;
    const esc = (e) => e.key === "Escape" && setAbierto(null);
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [abierto]);

  const siguiente = () => {
    const i = abierto;
    setAbierto(null);
    setTimeout(() => irA(i + 1 < todos.length ? `postre-${i + 1}` : "final"), 220);
  };

  let n = -1;
  return (
    <>
      {secciones.map((sec) => (
        <section className="seccion" key={sec.titulo}>
          <h3 className="seccion-titulo">
            <span className="linea" />
            {sec.titulo}
            <span className="linea" />
          </h3>
          <ul className="lista">
            {sec.postres.map((p) => {
              n += 1;
              const i = n;
              return (
                <li key={i} id={`postre-${i}`} className={`postre${p.especial ? " especial" : ""}`}>
                  <button type="button" onClick={() => setAbierto(i)} aria-label={`${p.nombre} – ${p.plato}`}>
                    <div className="postre-img">
                      <img src={p.imagen} alt={p.plato} loading={i < 3 ? "eager" : "lazy"} />
                    </div>
                    <div className="postre-texto">
                      <span className="postre-num">Nº {String(i + 1).padStart(2, "0")}</span>
                      <span className="postre-nombre">{p.nombre}</span>
                      <span className="postre-plato">{p.plato}</span>
                      <span className="postre-desc">{p.descripcion}</span>
                      <span className="postre-precio">
                        {/^\d/.test(p.precio) ? <>$ {p.precio}</> : p.precio}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      {abierto !== null && (
        <div className="velo" onClick={() => setAbierto(null)}>
          <div className="aviso" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="cerrar" onClick={() => setAbierto(null)} aria-label="Cerrar">×</button>
            {todos[abierto].especial ? (
              <>
                <p className="aviso-eyebrow">El postre de la casa</p>
                <h4 className="aviso-titulo">Este se sirve solo al final</h4>
                <p className="aviso-texto">Ya casi lo tienes. Lee el mensaje completo:</p>
              </>
            ) : (
              <>
                <p className="aviso-eyebrow">Lo sentimos</p>
                <h4 className="aviso-titulo">Este postre aún no está disponible</h4>
                <p className="aviso-texto">Pero su nombre guarda una parte de un mensaje. Sigue con el siguiente…</p>
              </>
            )}
            <blockquote className="frase">
              {todos.slice(0, abierto + 1).map((p, k) => (
                <span key={k} className={k === abierto ? "nueva" : ""}>{p.frase} </span>
              ))}
            </blockquote>
            <div className="progreso" aria-label={`${abierto + 1} de ${todos.length}`}>
              {todos.map((_, k) => (
                <i key={k} className={k <= abierto ? "on" : ""} />
              ))}
            </div>
            <button className="btn btn-oro" onClick={siguiente}>
              {abierto + 1 < todos.length ? "Ver el siguiente postre →" : "Descubrir la sorpresa ♡"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
