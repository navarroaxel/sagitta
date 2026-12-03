import type { Metadata } from "next";

const title = "Programas para la calculadora Casio | Esfuerzos Característicos";
const description =
  "Ocho programas compatibles con las Casio fx-9860G, fx-9750GII y otros modelos de la misma familia: reacciones de pórticos 3D, corte de sección con diagramas de tensiones, reticulados, dimensionado de vigas y barras, y tabla de perfiles. Con fotos de una calculadora real.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

export default function CalculadoraCasioLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
