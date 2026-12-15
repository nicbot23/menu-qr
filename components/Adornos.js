// Adornos de línea fina: logo de letras apiladas, ondas y grullas.
import { restaurante } from "../app/config";

// Letras geométricas (trazos sobre una cuadrícula de 40×40)
const letras = {
  Q: "M36 22 V4 H4 V36 H22 M24 24 L38 38",
  C: "M36 4 H4 V36 H36",
  U: "M4 4 V36 H36 V4",
  O: "M4 4 H36 V36 H4 Z",
  N: "M4 36 V4 L36 36 V4",
};

export function Logo({ tam = 96 }) {
  if (restaurante.logo) return <img className="logo-img" src={restaurante.logo} alt={restaurante.nombre} style={{ width: tam }} />;
  const n = restaurante.nombre.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4).padEnd(4, "O");
  const pos = [[0, 0], [46, 0], [0, 46], [46, 46]];
  return (
    <svg className="logo" viewBox="0 0 86 104" style={{ width: tam }} role="img" aria-label={restaurante.nombre}>
      {[...n].map((l, i) => (
        <path key={i} d={letras[l] || letras.O} transform={`translate(${pos[i][0]} ${pos[i][1]})`}
          fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
      ))}
      <text x="43" y="101" textAnchor="middle" fontSize="8" letterSpacing="4" fill="currentColor" fontFamily="var(--f-sans)">
        {restaurante.subtitulo.toUpperCase()}
      </text>
    </svg>
  );
}

export function Ondas({ ancho = 160, lineas = 6, className = "" }) {
  const alto = lineas * 6 + 4;
  const d = Array.from({ length: lineas }, (_, k) => {
    const y = 4 + k * 6;
    let s = `M0 ${y}`;
    for (let x = 0; x < ancho; x += 10) s += ` q5 ${k % 2 ? 3 : -3} 10 0`;
    return s;
  }).join(" ");
  return (
    <svg className={`ondas ${className}`} viewBox={`0 0 ${ancho} ${alto}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

// Caja con ondas a los lados, como los rótulos de la carta
export function Rotulo({ children, as: Tag = "h3" }) {
  return (
    <div className="rotulo">
      <Ondas ancho={60} className="rotulo-ondas" />
      <Tag className="rotulo-texto">{children}</Tag>
      <Ondas ancho={60} className="rotulo-ondas" />
    </div>
  );
}

export function Grulla({ espejo = false, className = "" }) {
  return (
    <svg className={`grulla ${className}`} viewBox="0 0 200 170" aria-hidden="true"
      style={espejo ? { transform: "scaleX(-1)" } : undefined}>
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {/* ala trasera */}
        <path d="M96 92 C88 60 74 34 52 8 C60 40 62 62 70 84" />
        <path d="M60 30 C64 48 66 60 72 74 M68 20 C74 42 78 62 84 80" />
        {/* ala delantera */}
        <path d="M104 90 C112 58 126 30 150 6 C142 36 136 58 124 86" />
        <path d="M140 24 C132 46 126 62 118 80 M130 18 C124 40 118 58 112 78" />
        {/* cuerpo */}
        <path d="M60 104 C78 86 116 82 140 92 C126 104 96 112 60 104 Z" />
        {/* cuello y cabeza */}
        <path d="M138 92 C150 88 152 74 158 66 C162 60 170 58 174 62" />
        <path d="M174 62 L196 66 L172 68" />
        <circle cx="168" cy="62" r="1.6" fill="currentColor" />
        {/* cola y patas */}
        <path d="M60 104 L40 100 M60 104 L38 108 M62 106 L44 116" />
        <path d="M92 108 L52 136 L18 150 M98 108 L62 142 L28 160" />
        <path d="M18 150 l-8 -2 M18 150 l-6 6 M28 160 l-8 0 M28 160 l-4 7" />
      </g>
    </svg>
  );
}
