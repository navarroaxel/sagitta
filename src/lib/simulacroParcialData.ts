// A mock of the course's 25-question multiple-choice theory form, written by us
// in the same shape: 25 questions of 4 points each, in the order of the guides
// (axial 1–3, plane areas 4–9, bending 10–15, shear 16–19, deflection 20,
// buckling 21–22, material properties 23–25), definitions and short hand
// calculations, four options each. The key is worked out from the guides.
import type { ParcialTeoriaQuestion } from "./parcialTeoriaData";

// Slot of the right option, cycled so the letters stay balanced (25 → 6/7/6/6)
// and the right option is not always the same letter.
const SLOTS = [1, 3, 0, 2, 2, 0, 3, 1];

function q(
  statement: string,
  right: string,
  wrong: [string, string, string],
  explanation: string,
  index: number,
): ParcialTeoriaQuestion {
  const slot = SLOTS[index % SLOTS.length];
  const options = [...wrong];
  options.splice(slot, 0, right);
  return {
    statement,
    options: options as ParcialTeoriaQuestion["options"],
    correct: slot,
    explanation,
  };
}

const RAW: [string, string, [string, string, string], string][] = [
  // — Axial (1–3)
  [
    "Una barra prismática traccionada por una fuerza N tiene un alargamiento Δl. Si se duplican a la vez su longitud l y su área A (con el mismo N y el mismo material), el alargamiento:",
    "Permanece igual, porque l y A aparecen como cociente.",
    [
      "Se duplica, porque la barra es el doble de larga.",
      "Se reduce a la mitad, porque la sección es el doble de grande.",
      "Se cuadruplica, porque cambian dos dimensiones a la vez.",
    ],
    "Δl = N·l/(A·E): al duplicar l y A el cociente l/A no cambia, así que Δl tampoco.",
  ],
  [
    "En una barra traccionada, en una sección transversal alejada de los extremos, las tensiones son:",
    "Solo normales σ, uniformes en toda la sección (τ = 0).",
    [
      "Normales σ que varían linealmente desde el baricentro hasta los bordes.",
      "Normales y tangenciales uniformes, ambas con el mismo valor.",
      "Solo tangenciales τ, porque las fibras tienden a deslizar entre sí.",
    ],
    "Con las hipótesis de la tracción (secciones planas, Saint-Venant) σ = N/A es uniforme y no hay corte: τ = 0.",
  ],
  [
    "Una barra soporta una tracción N = 12 000 kg y la tensión admisible del material es σ_adm = 1 200 kg/cm². El área mínima de la sección es:",
    "10 cm²",
    ["100 cm²", "1 cm²", "0,1 cm²"],
    "σ = N/A ≤ σ_adm → A ≥ N/σ_adm = 12 000/1 200 = 10 cm².",
  ],
  // — Plane areas (4–9)
  [
    "El baricentro de un triángulo se encuentra, medido desde la base, a una altura igual a:",
    "un tercio de la altura del triángulo (h/3).",
    [
      "la mitad de la altura del triángulo (h/2).",
      "dos tercios de la altura del triángulo (2h/3).",
      "un cuarto de la altura del triángulo (h/4).",
    ],
    "El baricentro del triángulo está en la intersección de las medianas, a h/3 de la base (y a 2h/3 del vértice opuesto).",
  ],
  [
    "Para hallar la coordenada baricéntrica y_G de una superficie compuesta por varias partes de área A_i y baricentros y_i, se calcula:",
    "y_G = Σ(A_i · y_i) / ΣA_i, es decir, la suma de los momentos estáticos dividida por el área total.",
    [
      "y_G = Σ(A_i · y_i), es decir, solo la suma de los momentos estáticos.",
      "y_G = Σy_i / n, es decir, el promedio de las alturas de las partes.",
      "y_G = ΣA_i / Σy_i, es decir, el área total dividida por la suma de alturas.",
    ],
    "El momento estático de la figura es la suma de los de sus partes (S = Σ A_i·y_i) y y_G = S/A: un promedio ponderado por las áreas.",
  ],
  [
    "El momento de inercia de un rectángulo de base b y altura h respecto a su eje baricéntrico paralelo a la base vale:",
    "J_x = b·h³ / 12",
    ["J_x = b·h³ / 3", "J_x = b·h² / 6", "J_x = b³·h / 12"],
    "Es la integral de y² dA entre −h/2 y +h/2. La b·h³/3 es la inercia respecto a la base y la b·h²/6 es el módulo resistente W.",
  ],
  [
    "Un rectángulo de 10 cm de base y 20 cm de altura tiene J = 6 667 cm⁴ respecto a su eje baricéntrico paralelo a la base. Su momento de inercia respecto a la base (Steiner) es:",
    "26 667 cm⁴",
    ["6 667 cm⁴", "20 000 cm⁴", "86 667 cm⁴"],
    "J = J_G + A·d² = 6 667 + 200·10² = 26 667 cm⁴ (coincide con b·h³/3). Sin Steiner quedaría solo 6 667; con d = 20 daría 86 667.",
  ],
  [
    "Si una figura plana tiene un eje de simetría, el producto de inercia J_xy respecto a ese eje y a otro perpendicular a él es:",
    "nulo, porque a cada elemento dA le corresponde otro simétrico con el signo opuesto de x·y.",
    [
      "máximo, porque la simetría duplica las contribuciones.",
      "siempre negativo, porque x e y tienen signos contrarios.",
      "igual a J_x, porque ambos ejes son equivalentes por la simetría.",
    ],
    "J_xy = ∫x·y dA: las parejas simétricas se cancelan, así que J_xy = 0 y esos ejes son principales.",
  ],
  [
    "El radio de giro i = √(J/A) de una sección respecto a un eje representa:",
    "la distancia a la que habría que concentrar toda el área para obtener el mismo momento de inercia.",
    [
      "la distancia del baricentro a la fibra más alejada de la sección.",
      "el radio de la circunferencia más grande que cabe dentro de la sección.",
      "la distancia entre el eje neutro y el eje de simetría de la sección.",
    ],
    "De J = A·i²: i es la distancia a la que, concentrada el área, da el mismo J. Se usa sobre todo en pandeo (λ = l_0/i_min).",
  ],
  // — Bending (10–15)
  [
    "La hipótesis fundamental de la flexión simple (Bernoulli–Navier) establece que las secciones transversales:",
    "permanecen planas y perpendiculares al eje de la barra deformada.",
    [
      "se alabean y dejan de ser planas al deformarse la barra.",
      "permanecen planas, pero giran sin relación con el eje deformado.",
      "no cambian de tamaño ni de posición porque la barra no se deforma.",
    ],
    "Las secciones planas siguen planas y normales al eje deformado; de ahí que ε y σ varíen linealmente con la distancia al eje neutro.",
  ],
  [
    "En flexión simple de una viga de material elástico, a lo largo de la altura de la sección la tensión normal σ varía:",
    "linealmente, es nula en el eje neutro y máxima en las fibras extremas.",
    [
      "parabólicamente, es máxima en el eje neutro y nula en los bordes.",
      "de forma uniforme, con el mismo valor en toda la altura.",
      "linealmente, es máxima en el eje neutro y nula en los bordes.",
    ],
    "σ = M·y/J_x crece con y: cero en el eje neutro (y = 0) y máxima en las fibras más alejadas. La parabólica es la τ del corte.",
  ],
  [
    "Una sección rectangular de 10 cm de base y 20 cm de altura soporta un momento flector M = 4 000 kg·m en flexión normal (la altura en el sentido de las cargas). La tensión normal máxima es:",
    "600 kg/cm²",
    ["1 200 kg/cm²", "300 kg/cm²", "60 kg/cm²"],
    "W = b·h²/6 = 10·20²/6 = 667 cm³ y σ = M/W = 400 000 kg·cm / 667 cm³ = 600 kg/cm². Con b y h intercambiados daría 1 200.",
  ],
  [
    "Para una misma área, una viga rectangular resiste más momento flector si se coloca:",
    "de canto, con su mayor dimensión en el sentido de las cargas, porque así W = b·h²/6 es mayor.",
    [
      "de plano, con su mayor dimensión perpendicular a las cargas, porque así es más estable.",
      "indistintamente, porque el área es la misma y el momento resistente no cambia.",
      "de plano, porque así el eje neutro queda más cerca de las fibras extremas.",
    ],
    "W = b·h²/6 depende del cuadrado de la altura en el sentido de la flexión: la misma área, puesta de canto, tiene más W (y más J).",
  ],
  [
    "En flexión oblicua, el eje neutro de la sección:",
    "pasa por el baricentro y, en general, no es perpendicular a la línea de fuerzas.",
    [
      "coincide con la línea de fuerzas.",
      "es siempre perpendicular a la línea de fuerzas, como en la flexión normal.",
      "no existe, porque la tensión resulta uniforme en toda la sección.",
    ],
    "En flexión oblicua la tensión es lineal y nula sobre una recta que pasa por el baricentro, pero esa recta está inclinada respecto de la normal a la línea de fuerzas (salvo secciones con J_x = J_y, como el círculo).",
  ],
  [
    "En una sección en T sometida a flexión, las tensiones máximas de tracción y de compresión:",
    "son distintas, porque el eje neutro pasa por el baricentro y este no está a mitad de la altura.",
    [
      "son siempre iguales, porque el momento flector es el mismo en toda la sección.",
      "son iguales en valor absoluto, porque la tracción equilibra a la compresión.",
      "son distintas, porque el eje neutro se desplaza hacia la fibra traccionada al aumentar M.",
    ],
    "σ = M·y/J con y distinto arriba y abajo (v₁ ≠ v₂): la fibra más lejana del eje neutro tiene la tensión mayor, y se verifica con el menor W.",
  ],
  // — Shear (16–19)
  [
    "En la fórmula de Jourawski–Colignon τ = Q·S/(J·b), el término S es:",
    "el momento estático, respecto al eje neutro, de la parte de la sección situada a un lado de la fibra considerada.",
    [
      "el momento estático de la sección completa respecto al eje neutro.",
      "el módulo resistente de la sección completa respecto al eje neutro.",
      "el área de la parte de la sección situada a un lado de la fibra considerada.",
    ],
    "S = A′·y′ del área de un lado de la fibra donde se calcula τ; el de la sección completa es nulo (el eje neutro es baricéntrico).",
  ],
  [
    "Una sección rectangular de 10 cm de base y 20 cm de altura soporta un esfuerzo de corte Q = 6 000 kg. La tensión tangencial máxima es:",
    "45 kg/cm²",
    ["30 kg/cm²", "60 kg/cm²", "90 kg/cm²"],
    "τ_max = 3·Q/(2·b·h) = 3·6 000/(2·10·20) = 45 kg/cm² (1,5 veces la media Q/A = 30).",
  ],
  [
    "En una viga formada por dos tablones apilados sin unir, al flexionar uno desliza sobre el otro. Si se los pega, el deslizamiento se impide mediante:",
    "tensiones tangenciales longitudinales τ en el plano de unión.",
    [
      "tensiones normales σ de compresión entre ambos tablones.",
      "tensiones normales σ de tracción en el plano de unión.",
      "un momento flector adicional en el plano de unión.",
    ],
    "El deslizamiento relativo es el que resisten las tensiones tangenciales longitudinales τ_L del plano de unión, iguales a las τ verticales de la sección (Cauchy).",
  ],
  [
    "En una sección doble T sometida a corte, la tensión tangencial τ alcanza su valor máximo:",
    "en el alma, a la altura del eje neutro.",
    [
      "en el borde exterior de las alas.",
      "en la unión del ala con el alma, siempre por encima del eje neutro.",
      "en las alas, a la altura del eje neutro.",
    ],
    "S es máximo en el eje neutro y el ancho del alma es pequeño: τ = Q·S/(J·b) resulta máxima ahí. En los bordes de las alas S = 0.",
  ],
  // — Deflection (20)
  [
    "En una viga simplemente apoyada con carga uniforme q, si se duplica la luz l (con el mismo q, E y J), la flecha máxima:",
    "se multiplica por 16.",
    ["se duplica.", "se multiplica por 4.", "se multiplica por 8."],
    "f = 5·q·l⁴/(384·E·J) crece con l⁴: al duplicar l, f se multiplica por 2⁴ = 16.",
  ],
  // — Buckling (21–22)
  [
    "Según la fórmula de Euler F_k = π²·E·J_min/(c·l)², la carga crítica de pandeo es inversamente proporcional a:",
    "el cuadrado de la longitud de pandeo (c·l)².",
    [
      "la longitud de pandeo c·l, sin elevar al cuadrado.",
      "el módulo de elasticidad E del material.",
      "el momento de inercia mínimo J_min de la sección.",
    ],
    "F_k ∝ 1/(c·l)²: al duplicar la longitud de pandeo la carga crítica baja a la cuarta parte. Es directamente proporcional a E y a J_min.",
  ],
  [
    "Dos columnas iguales, una articulada en ambos extremos (c = 1) y otra empotrada en la base y libre en el extremo (c = 2). La carga crítica de la segunda respecto a la primera es:",
    "la cuarta parte.",
    ["la mitad.", "el doble.", "el cuádruple."],
    "F_k ∝ 1/c²: con c = 2 resulta 1/4 de la carga de la columna articulada-articulada.",
  ],
  // — Material properties (23–25)
  [
    "En el diagrama tensión–deformación de un acero, el límite de proporcionalidad σ_P es la tensión hasta la cual:",
    "las tensiones son proporcionales a las deformaciones, es decir, vale la ley de Hooke σ = E·ε.",
    [
      "la probeta no sufre ninguna deformación, ni siquiera elástica.",
      "la probeta comienza a estrangularse y concentra la deformación.",
      "la deformación es proporcional a la longitud inicial de la probeta.",
    ],
    "Hasta σ_P el diagrama es una recta (pendiente E); σ_E, algo mayor, es el límite elástico (deformación recuperable).",
  ],
  [
    "Un acero tiene límite elástico σ_E = 2 400 kg/cm² y se adopta un coeficiente de seguridad ν = 3. La tensión admisible σ_adm = σ_E/ν es:",
    "800 kg/cm²",
    ["7 200 kg/cm²", "2 400 kg/cm²", "1 200 kg/cm²"],
    "σ_adm = 2 400/3 = 800 kg/cm². Multiplicar por ν (7 200) sería suponer que el material resiste más de lo que realmente puede.",
  ],
  [
    "La resiliencia de un material es:",
    "la capacidad de absorber energía en forma elástica, es decir, el área bajo el diagrama σ–ε hasta el límite elástico.",
    [
      "la capacidad de absorber energía hasta la rotura, es decir, el área total bajo el diagrama σ–ε.",
      "la resistencia del material a ser rayado o penetrado por otro cuerpo.",
      "la capacidad de sufrir grandes deformaciones plásticas antes de romperse.",
    ],
    "Resiliencia = energía elástica por unidad de volumen, U = ½·σ_E²/E. La tenacidad es hasta la rotura, la dureza es el rayado y la ductilidad es la deformación plástica.",
  ],
];

export const SIMULACRO_PARCIAL_QUESTIONS: ParcialTeoriaQuestion[] = RAW.map(
  ([statement, right, wrong, explanation], i) =>
    q(statement, right, wrong, explanation, i),
);
