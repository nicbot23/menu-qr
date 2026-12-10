// Ilustraciones de los postres (marcadores de posición elegantes).
// Puedes reemplazarlas por fotos reales usando el campo "imagen" en app/config.js.

const C = {
  plato: "#fffdf8",
  platoBorde: "#e3d6c3",
  sombra: "#e9dfd0",
  crema: "#fbf3e4",
  vainilla: "#f3dfae",
  caramelo: "#c98a3d",
  chocolate: "#4a2c22",
  choco2: "#6b4030",
  fresa: "#c8384a",
  fresa2: "#e0566a",
  hoja: "#5f8a5a",
  maracuya: "#f2b632",
  rosa: "#e9a9b0",
  pistacho: "#b9cf8a",
  oro: "#b08d57",
  galleta: "#d9b07a",
};

function Plato({ children }) {
  return (
    <svg viewBox="36 50 128 84" role="img" aria-hidden="true">
      <ellipse cx="100" cy="128" rx="88" ry="22" fill={C.sombra} />
      <ellipse cx="100" cy="122" rx="86" ry="22" fill={C.plato} stroke={C.platoBorde} strokeWidth="1.5" />
      <ellipse cx="100" cy="122" rx="62" ry="14" fill="none" stroke={C.platoBorde} strokeWidth="1" />
      {children}
    </svg>
  );
}

const dibujos = {
  tarta: (
    <Plato>
      <path d="M48 118 L100 70 L152 118 Z" fill={C.galleta} />
      <path d="M54 112 L100 76 L146 112 Z" fill={C.vainilla} />
      <path d="M48 118 L152 118 L152 108 L48 108 Z" fill={C.galleta} />
      {[[78, 92], [100, 84], [122, 92], [90, 104], [112, 104], [100, 98]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="8" ry="6" fill={i % 2 ? C.fresa : C.fresa2} />
          <path d={`M${x - 3} ${y - 6} q3 -4 6 0`} stroke={C.hoja} strokeWidth="2" fill="none" />
        </g>
      ))}
    </Plato>
  ),
  volcan: (
    <Plato>
      <path d="M62 118 Q60 78 100 74 Q140 78 138 118 Z" fill={C.chocolate} />
      <ellipse cx="100" cy="76" rx="36" ry="8" fill={C.choco2} />
      <path d="M92 76 Q96 96 88 118 L112 118 Q104 96 108 76 Z" fill="#2e1a14" opacity=".55" />
      <circle cx="150" cy="104" r="14" fill={C.crema} />
      <circle cx="146" cy="100" r="4" fill="#fff" />
      <path d="M86 72 l4 -6 l4 6 M100 70 l3 -7 l3 7 M110 72 l4 -6 l4 6" fill="#fff" />
      <circle cx="56" cy="110" r="3" fill={C.fresa} />
      <circle cx="64" cy="114" r="2" fill={C.fresa} />
    </Plato>
  ),
  tresleches: (
    <Plato>
      <path d="M58 92 L142 92 L142 118 L58 118 Z" fill={C.vainilla} />
      <path d="M58 92 L142 92 L132 82 L68 82 Z" fill={C.crema} />
      {[70, 86, 102, 118, 132].map((x, i) => (
        <path key={i} d={`M${x - 8} 90 q8 -18 16 0`} fill="#f7e9d0" stroke={C.caramelo} strokeWidth="1.2" />
      ))}
      <path d="M58 104 L142 104" stroke={C.caramelo} strokeWidth="2" />
      <path d="M50 120 Q100 130 150 120" stroke={C.caramelo} strokeWidth="3" fill="none" opacity=".6" />
    </Plato>
  ),
  tiramisu: (
    <Plato>
      <path d="M64 80 L136 80 L136 118 L64 118 Z" fill={C.crema} />
      <path d="M64 92 L136 92 L136 98 L64 98 Z" fill={C.choco2} opacity=".8" />
      <path d="M64 108 L136 108 L136 114 L64 114 Z" fill={C.choco2} opacity=".8" />
      <path d="M64 80 L136 80 L136 86 L64 86 Z" fill={C.chocolate} />
      <path d="M76 70 q4 -10 8 0 q4 -10 8 0" stroke={C.chocolate} strokeWidth="1.5" fill="none" opacity=".4" />
      <circle cx="130" cy="74" r="4" fill={C.chocolate} />
    </Plato>
  ),
  cheesecake: (
    <Plato>
      <path d="M52 116 L148 116 L148 92 L70 82 Z" fill={C.crema} />
      <path d="M52 116 L148 116 L148 108 L52 108 Z" fill={C.galleta} />
      <path d="M70 82 L148 92 L148 96 Q120 92 70 86 Z" fill={C.maracuya} />
      <path d="M100 88 q4 14 -2 26" stroke={C.maracuya} strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="84" cy="82" r="2.5" fill="#2b2b2b" />
      <circle cx="120" cy="88" r="2.5" fill="#2b2b2b" />
      <circle cx="138" cy="90" r="2.5" fill="#2b2b2b" />
      <path d="M150 112 q10 -8 14 2" stroke={C.hoja} strokeWidth="3" fill="none" />
    </Plato>
  ),
  brulee: (
    <Plato>
      <ellipse cx="100" cy="110" rx="52" ry="14" fill="#f4f0ea" stroke={C.platoBorde} />
      <path d="M48 96 L52 112 Q100 128 148 112 L152 96 Z" fill="#faf7f2" stroke={C.platoBorde} />
      <ellipse cx="100" cy="96" rx="52" ry="14" fill="#fff" stroke={C.platoBorde} />
      <ellipse cx="100" cy="96" rx="44" ry="10" fill={C.caramelo} />
      <path d="M72 94 q10 4 22 -1 M104 98 q12 2 20 -4" stroke="#8a5a22" strokeWidth="1.5" fill="none" />
      <ellipse cx="88" cy="93" rx="6" ry="3" fill="#e3b36a" opacity=".7" />
      <circle cx="116" cy="92" r="4" fill={C.fresa} />
      <path d="M122 90 l8 -4" stroke={C.hoja} strokeWidth="2" />
    </Plato>
  ),
  pavlova: (
    <Plato>
      <path d="M58 116 Q54 92 70 86 Q72 76 86 78 Q96 68 110 76 Q126 72 132 86 Q148 92 142 116 Z" fill="#fffaf2" stroke={C.platoBorde} />
      <path d="M68 88 Q100 72 132 88 Q120 94 100 92 Q80 94 68 88 Z" fill={C.crema} />
      {[[80, 82, C.fresa], [96, 76, "#3a3f8f"], [110, 80, C.fresa2], [124, 84, "#3a3f8f"], [102, 86, C.fresa], [88, 88, "#7a2340"]].map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill={c} />
      ))}
      <path d="M104 70 q6 -8 12 -2 q-6 4 -12 2 Z" fill={C.hoja} />
    </Plato>
  ),
  macarons: (
    <Plato>
      {[[74, 106, C.rosa], [100, 110, C.pistacho], [126, 106, "#c98aa6"], [86, 90, C.pistacho], [114, 90, C.rosa], [100, 74, "#c98aa6"]].map(([x, y, c], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y + 5} rx="15" ry="6" fill={c} />
          <ellipse cx={x} cy={y + 1} rx="14" ry="3" fill={C.crema} />
          <ellipse cx={x} cy={y - 3} rx="15" ry="6" fill={c} />
        </g>
      ))}
      <path d="M146 116 q6 -10 12 -2 q-6 6 -12 2 Z" fill={C.rosa} />
    </Plato>
  ),
  fresas: (
    <Plato>
      {[[70, 104, C.chocolate], [100, 108, "#f3ead9"], [130, 104, C.chocolate], [85, 88, "#f3ead9"], [115, 88, C.chocolate]].map(([x, y, c], i) => (
        <g key={i}>
          <path d={`M${x - 12} ${y - 10} Q${x} ${y - 16} ${x + 12} ${y - 10} Q${x + 10} ${y + 10} ${x} ${y + 14} Q${x - 10} ${y + 10} ${x - 12} ${y - 10} Z`} fill={C.fresa} />
          <path d={`M${x - 11} ${y - 4} Q${x} ${y - 12} ${x + 11} ${y - 4} Q${x + 8} ${y + 10} ${x} ${y + 14} Q${x - 8} ${y + 10} ${x - 11} ${y - 4} Z`} fill={c} />
          <path d={`M${x - 8} ${y - 12} l4 -6 l4 4 l4 -4 l4 6`} fill={C.hoja} />
        </g>
      ))}
    </Plato>
  ),
  campana: (
    <Plato>
      <path d="M50 116 Q50 62 100 60 Q150 62 150 116 Z" fill="#d9c39b" />
      <path d="M58 112 Q60 70 100 66" stroke="#f3e6c8" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".8" />
      <rect x="44" y="114" width="112" height="6" rx="3" fill={C.oro} />
      <circle cx="100" cy="56" r="7" fill={C.oro} />
      <path d="M100 98 c-6 -8 -18 -4 -14 6 c3 6 14 12 14 12 s11 -6 14 -12 c4 -10 -8 -14 -14 -6 Z" fill="#7a2e3a" />
    </Plato>
  ),
};

export default function Ilustracion({ tipo, imagen, alt }) {
  if (imagen) return <img src={imagen} alt={alt} className="foto" />;
  return dibujos[tipo] || dibujos.campana;
}
