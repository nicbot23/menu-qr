"use client";

import { useState } from "react";
import Menu from "./Menu";
import { Logo, Ondas, Rotulo, Grulla } from "./Adornos";
import { restaurante, portada } from "../app/config";

export default function Carta() {
  const [abierta, setAbierta] = useState(false);
  const [girando, setGirando] = useState(false);

  const abrir = () => {
    setGirando(true);
    setTimeout(() => {
      setAbierta(true);
      window.scrollTo(0, 0);
    }, 650);
  };

  if (!abierta) {
    return (
      <main className={`portada${girando ? " girando" : ""}`}>
        <div className="portada-marco">
          <Logo tam={92} />
          <h1 className="portada-titulo">Postres</h1>
          <p className="portada-ciudad">{restaurante.ciudad}</p>
          <Rotulo as="h2">{portada.temporada}</Rotulo>
          <p className="portada-texto">{portada.texto}</p>
          <div className="linea-diamante" aria-hidden="true"><i /></div>
          <button className="btn btn-crema portada-boton" onClick={abrir}>
            {portada.boton}
          </button>
          <div className="grullas" aria-hidden="true">
            <Grulla />
            <Grulla espejo />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="papel abriendo">
      <header className="cabecera">
        <div className="cabecera-fila">
          <Logo tam={70} />
          <Ondas ancho={180} lineas={4} className="cabecera-ondas" />
        </div>
        <h1 className="titulo-grande">Postres<span className="raya" /></h1>
        <h2 className="titulo-hueco">Carta dulce</h2>
        <p className="sugerencia">Toca el postre que más se te antoje.</p>
      </header>

      <Menu />

      <footer className="pie">
        <Grulla className="pie-grulla" />
        <p className="pie-marca">{restaurante.nombre} · {restaurante.subtitulo} · {restaurante.ciudad}</p>
        <p className="pie-nota">Hecho con amor</p>
        <p className="pie-credito">
          Foto del dulce de chilacuán: Crista Castellanos ·{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Chilacuan_papayuela_dulce_colombia_crista_castellanos.jpg">CC BY-SA 4.0</a>
        </p>
      </footer>
    </main>
  );
}
