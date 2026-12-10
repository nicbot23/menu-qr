import Menu from "../components/Menu";
import Final from "../components/Final";
import { restaurante } from "./config";

export default function Page() {
  return (
    <main className="papel">
      <header className="cabecera">
        <div className="logo">
          {restaurante.logo ? (
            <img src={restaurante.logo} alt={restaurante.nombre} />
          ) : (
            <span className="monograma">{restaurante.monograma}</span>
          )}
        </div>
        <h1 className="marca">{restaurante.nombre}</h1>
        <p className="subtitulo">{restaurante.subtitulo}</p>
        <div className="adorno" aria-hidden="true"><span>❦</span></div>
        <h2 className="carta">Carta de postres</h2>
        <p className="sugerencia">Sugerencia del chef: recorre la carta en orden, postre por postre.</p>
      </header>

      <Menu />
      <Final />

      <footer className="pie">
        <div className="adorno" aria-hidden="true"><span>❦</span></div>
        <p>{restaurante.nombre} · {restaurante.ciudad}</p>
        <p className="pie-nota">Precios en pesos colombianos · Hecho con amor</p>
      </footer>
    </main>
  );
}
