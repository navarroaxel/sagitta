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
    "En la zona elástica del diagrama σ–ε, el módulo de elasticidad longitudinal E (de la ley de Hooke) se expresa en unidades de:",
    "tensión (por ejemplo kg/cm²), porque ε es adimensional.",
    [
      "longitud (por ejemplo cm), porque ε mide un alargamiento.",
      "fuerza (por ejemplo kg), porque E equivale a la carga aplicada.",
      "ninguna, es adimensional como la deformación específica ε.",
    ],
    "σ = E·ε con ε adimensional implica que E tiene las unidades de σ (kg/cm², MPa). Para el acero E ≈ 2,1·10⁶ kg/cm².",
  ],
  [
    "En una barra traccionada por una fuerza centrada (que pasa por el baricentro), en una sección transversal alejada de los extremos, las tensiones son:",
    "Solo normales σ, uniformes en toda la sección (τ = 0).",
    [
      "Normales σ que varían linealmente desde el baricentro hasta los bordes.",
      "Normales y tangenciales uniformes, ambas con el mismo valor.",
      "Solo tangenciales τ, porque las fibras tienden a deslizar entre sí.",
    ],
    "Con las hipótesis de la tracción (secciones planas, Saint-Venant) σ = N/A es uniforme y no hay corte: τ = 0.",
  ],
  [
    "La deformación específica longitudinal ε de una barra traccionada de longitud inicial l y alargamiento Δl se define como:",
    "ε = Δl / l, un número sin unidades.",
    [
      "ε = Δl · l, con unidades de longitud al cuadrado.",
      "ε = l / Δl, con unidades de longitud.",
      "ε = Δl / A, con unidades de longitud sobre área.",
    ],
    "ε = Δl/l es el alargamiento por unidad de longitud (adimensional); en el rango elástico σ = E·ε.",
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
    "Entre todos los ejes paralelos a una dirección dada, el momento de inercia de una superficie es mínimo respecto del eje:",
    "baricéntrico, y respecto de cualquier otro paralelo vale J_G + A·d².",
    [
      "de simetría, aunque no pase por el baricentro.",
      "que pasa por el borde de la figura, y crece al acercarse al baricentro.",
      "más alejado del baricentro, porque ahí el brazo es mayor.",
    ],
    "Por Steiner J = J_G + A·d² con A·d² ≥ 0: el mínimo es para d = 0, es decir, el eje baricéntrico.",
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
    "El módulo resistente W_x de una sección rectangular de base b y altura h, en flexión normal con la altura en el sentido de las cargas, vale:",
    "W_x = b·h² / 6",
    ["W_x = b·h³ / 12", "W_x = b·h² / 2", "W_x = b²·h / 6"],
    "W_x = J_x/v = (b·h³/12)/(h/2) = b·h²/6 (en cm³). La b·h³/12 es J_x, no W_x.",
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
    "En una sección en T sometida a flexión normal (línea de fuerzas a lo largo del alma, eje neutro horizontal), las tensiones máximas de tracción y de compresión:",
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
    "En una sección rectangular sometida a corte, la tensión tangencial máxima τ_max, comparada con la tensión media Q/A, vale:",
    "1,5 veces la media, es decir, τ_max = 3·Q / (2·A).",
    [
      "igual a la media, porque τ es uniforme en la sección.",
      "el doble de la media, es decir, τ_max = 2·Q / A.",
      "la mitad de la media, es decir, τ_max = Q / (2·A).",
    ],
    "La distribución es parabólica y su máximo, en el eje neutro, vale 3Q/(2bh) = 1,5·Q/A. Una τ uniforme Q/A es solo la hipótesis simplificada.",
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
    "La flecha máxima de una viga simplemente apoyada con carga uniforme q, a igual E y J, depende de la luz l según:",
    "f = 5·q·l⁴ / (384·E·J): crece con la cuarta potencia de la luz.",
    [
      "f = q·l² / (8·E·J): crece con el cuadrado de la luz.",
      "f = 5·q·l³ / (48·E·J): crece con el cubo de la luz.",
      "f = q·l / (384·E·J): crece linealmente con la luz.",
    ],
    "Para carga uniforme f = 5·q·l⁴/(384·E·J) (para una carga puntual centrada sería l³). Por eso la luz es lo que más influye en la flecha.",
  ],
  // — Buckling (21–22)
  [
    "La carga crítica de pandeo de Euler F_k de una barra comprimida es inversamente proporcional a:",
    "el cuadrado de la longitud de pandeo (c·l)².",
    [
      "la longitud de pandeo c·l, sin elevar al cuadrado.",
      "el módulo de elasticidad E del material.",
      "el momento de inercia mínimo J_min de la sección.",
    ],
    "F_k = π²·E·J_min/(c·l)² ∝ 1/(c·l)²: al duplicar la longitud de pandeo la carga crítica baja a la cuarta parte. Es directamente proporcional a E y a J_min.",
  ],
  [
    "La longitud de pandeo l_0 = c·l de una columna empotrada en un extremo y articulada en el otro tiene el coeficiente:",
    "c = 0,7",
    ["c = 0,5", "c = 1,0", "c = 2,0"],
    "c = 2 (empotrada–libre), 1 (articulada–articulada), 0,7 (empotrada–articulada) y 0,5 (empotrada–empotrada).",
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
    "La tensión admisible σ_adm de un material, según el coeficiente de seguridad ν, se obtiene:",
    "dividiendo el límite elástico σ_E por el coeficiente de seguridad ν.",
    [
      "multiplicando el límite elástico σ_E por el coeficiente de seguridad ν.",
      "dividiendo la tensión de rotura por la deformación específica ε.",
      "sumando el coeficiente de seguridad ν al límite elástico σ_E.",
    ],
    "σ_adm = σ_E/ν con ν > 1: la tensión de trabajo queda por debajo del límite elástico, en la zona recta del diagrama.",
  ],
  [
    "La resiliencia de un material es:",
    "la capacidad de absorber energía en forma elástica, es decir, el área bajo el diagrama σ–ε hasta el límite elástico.",
    [
      "la capacidad de absorber energía hasta la rotura, es decir, el área total bajo el diagrama σ–ε.",
      "la resistencia del material a ser rayado o penetrado por otro cuerpo.",
      "la capacidad de sufrir grandes deformaciones plásticas antes de romperse.",
    ],
    "Resiliencia = energía elástica por unidad de volumen, el área bajo el diagrama hasta σ_E (U = ½·σ_E²/E si se toma recto ese tramo). La tenacidad es hasta la rotura, la dureza es el rayado y la ductilidad es la deformación plástica.",
  ],
];

export const SIMULACRO_PARCIAL_QUESTIONS: ParcialTeoriaQuestion[] = RAW.map(
  ([statement, right, wrong, explanation], i) =>
    q(statement, right, wrong, explanation, i),
);
