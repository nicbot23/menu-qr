"use client";

import { useEffect, useState } from "react";
import { secciones, postreEspecial, intentosAntesDeServir, estiloFoto } from "../app/config";
import Pedido from "./Pedido";

const todos = secciones.flatMap((s) => s.postres);
const normal = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase();
const indiceEspecial = Math.max(0, todos.findIndex((p) => normal(p.plato) === normal(postreEspecial)));

const avisos = [
  "Este se nos acaba de terminar. ¿Por qué no pruebas otro?",
  "El chef todavía lo está perfeccionando. Elige otro, ¿sí?",
  "Hoy no salió del horno. Hay uno que te va a encantar…",
  "Agotado por hoy. Sigue mirando la carta 😉",
];

export default function Menu() {
  const [aviso, setAviso] = useState(null); // índice del postre no disponible
  const [pedido, setPedido] = useState(null); // índice del postre que se sirve
  const [intentos, setIntentos] = useState(0);

  useEffect(() => {
    if (aviso === null) return;
    const esc = (e) => e.key === "Escape" && setAviso(null);
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [aviso]);

  const tocar = (i) => {
    if (i === indiceEspecial || intentos >= intentosAntesDeServir) return setPedido(i);
    setAviso(i);
    setIntentos((n) => n + 1);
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
                <li key={i} id={`postre-${i}`} className={`postre${p.destacado ? " especial" : ""}`}>
                  <button type="button" onClick={() => tocar(i)} aria-label={`${p.nombre} – ${p.plato}`}>
                    <div className="postre-img">
                      <img src={p.imagen} alt={p.plato} style={estiloFoto(p)} loading={i < 3 ? "eager" : "lazy"} />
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

      {aviso !== null && (
        <div className="velo" onClick={() => setAviso(null)}>
          <div className="aviso" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="cerrar" onClick={() => setAviso(null)} aria-label="Cerrar">×</button>
            <div className="aviso-foto"><img src={todos[aviso].imagen} alt="" style={estiloFoto(todos[aviso])} /></div>
            <p className="aviso-eyebrow">{todos[aviso].plato}</p>
            <h4 className="aviso-titulo">Aún no está disponible</h4>
            <p className="aviso-texto">
              {intentos === intentosAntesDeServir
                ? "Pero por ser tú, haremos una excepción: el próximo postre que elijas, el chef te lo prepara ✨"
                : avisos[(intentos - 1) % avisos.length]}
            </p>
            <button className="btn btn-oro" onClick={() => setAviso(null)}>Elegir otro postre</button>
          </div>
        </div>
      )}

      {pedido !== null && <Pedido postre={todos[pedido]} onCerrar={() => setPedido(null)} />}
    </>
  );
}
