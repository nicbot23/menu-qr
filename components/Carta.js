"use client";

import { useState } from "react";
import Menu from "./Menu";
import { restaurante, portada } from "../app/config";

function Logo({ grande }) {
  return (
    <div className={`logo${grande ? " logo-grande" : ""}`}>
      {restaurante.logo ? (
        <img src={restaurante.logo} alt={restaurante.nombre} />
      ) : (
        <span className="monograma">{restaurante.monograma}</span>
      )}
    </div>
  );
}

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
          <p className="portada-temporada">{portada.temporada}</p>
          <Logo grande />
          <h1 className="marca">{restaurante.nombre}</h1>
          <p className="subtitulo">{restaurante.subtitulo}</p>
          <div className="adorno" aria-hidden="true"><span>❦</span></div>
          <h2 className="carta">Carta de postres</h2>
          <p className="portada-bienvenida">{portada.bienvenida}</p>
          <p className="portada-texto">{portada.texto}</p>
          <button className="btn btn-oro portada-boton" onClick={abrir}>
            {portada.boton} →
          </button>
          <p className="portada-pie">{restaurante.ciudad}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="papel abriendo">
      <header className="cabecera">
        <Logo />
        <h1 className="marca">{restaurante.nombre}</h1>
        <p className="subtitulo">{restaurante.subtitulo}</p>
        <div className="adorno" aria-hidden="true"><span>❦</span></div>
        <h2 className="carta">Nuestros postres</h2>
        <p className="sugerencia">Toca el postre que más se te antoje.</p>
      </header>

      <Menu />

      <footer className="pie">
        <div className="adorno" aria-hidden="true"><span>❦</span></div>
        <p>{restaurante.nombre} · {restaurante.ciudad}</p>
        <p className="pie-nota">Hecho con amor</p>
        <p className="pie-credito">
          Foto del dulce de chilacuán: Crista Castellanos ·{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Chilacuan_papayuela_dulce_colombia_crista_castellanos.jpg">CC BY-SA 4.0</a>
        </p>
      </footer>
    </main>
  );
}
