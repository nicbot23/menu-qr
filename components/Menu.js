"use client";

import { useState } from "react";
import { secciones, estiloFoto } from "../app/config";
import Pedido from "./Pedido";

const todos = secciones.flatMap((s) => s.postres);
export default function Menu() {
  const [pedido, setPedido] = useState(null); // índice del postre elegido
  const tocar = (i) => setPedido(i); // todos los postres llevan a «¿Cómo lo quieres?» y al final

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

      {pedido !== null && <Pedido postre={todos[pedido]} onCerrar={() => setPedido(null)} />}
    </>
  );
}
