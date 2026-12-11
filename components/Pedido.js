"use client";

import { useEffect, useRef, useState } from "react";
import { comoLoQuieres, estiloFoto } from "../app/config";
import Final from "./Final";

// Pantalla completa: ¿Cómo lo quieres? → preparando → mensajes finales
export default function Pedido({ postre, onCerrar }) {
  const [etapa, setEtapa] = useState("como"); // como | preparando | final
  const [eleccion, setEleccion] = useState(null);
  const caja = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    caja.current?.scrollTo({ top: 0 });
    if (etapa !== "preparando") return;
    const t = setTimeout(() => setEtapa("final"), 2400);
    return () => clearTimeout(t);
  }, [etapa]);

  const elegir = (op) => {
    setEleccion(op);
    setTimeout(() => setEtapa("preparando"), 350);
  };

  return (
    <div className="pedido" ref={caja} role="dialog" aria-modal="true">
      {etapa !== "final" && (
        <button className="cerrar" onClick={onCerrar} aria-label="Volver a la carta">×</button>
      )}

      {etapa === "como" && (
        <div className="pedido-como">
          <div className="pedido-foto"><img src={postre.imagen} alt={postre.plato} style={estiloFoto(postre)} /></div>
          <p className="aviso-eyebrow">{postre.plato}</p>
          <h3 className="pedido-titulo">{comoLoQuieres.titulo}</h3>
          <p className="aviso-texto">{comoLoQuieres.texto}</p>
          <div className="opciones">
            {[...(postre.opciones || []), comoLoQuieres.opcionSiempre].map((op) => (
              <button key={op} className={`opcion${eleccion === op ? " elegida" : ""}`} onClick={() => elegir(op)}>
                <span className="opcion-punto" />
                {op}
              </button>
            ))}
          </div>
          <button className="volver" onClick={onCerrar}>{comoLoQuieres.volver}</button>
        </div>
      )}

      {etapa === "preparando" && (
        <div className="pedido-preparando">
          <div className="spinner" aria-hidden="true" />
          <p className="pedido-titulo">{comoLoQuieres.preparando}</p>
          <p className="aviso-texto">«{eleccion}»</p>
        </div>
      )}

      {etapa === "final" && (
        <div className="pedido-final">
          <p className="aviso-texto listo">{comoLoQuieres.listo}</p>
          <Final />
        </div>
      )}
    </div>
  );
}
