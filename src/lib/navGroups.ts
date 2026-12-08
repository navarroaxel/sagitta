import type { TranslationKey } from "@/contexts/LanguageContext";

export type NavLink = { href: string; labelKey: TranslationKey };

// Every page of the site, in four groups (tools, exams, guides, study). Used by the home page (/).
export const NAV_GROUPS: {
  headingKey: TranslationKey;
  descKey: TranslationKey;
  links: NavLink[];
}[] = [
  {
    headingKey: "nav.tools",
    descKey: "explore.tools.desc",
    links: [
      { href: "/frame2d", labelKey: "explore.simulator" },
      { href: "/frame3d", labelKey: "f3d.link" },
      { href: "/perfiles", labelKey: "prof.link" },
      { href: "/casio-structural-programs", labelKey: "cas.link" },
    ],
  },
  {
    headingKey: "nav.exams",
    descKey: "explore.exams.desc",
    links: [
      { href: "/quiz", labelKey: "quiz.title" },
      { href: "/claude-quiz", labelKey: "quiz.more.claude" },
      { href: "/parcial", labelKey: "quiz.more.parcial" },
      { href: "/resistencia-quiz", labelKey: "quiz.more.materials" },
      { href: "/parcial-materiales", labelKey: "quiz.more.pt" },
      { href: "/simulacro-parcial", labelKey: "quiz.more.sim" },
    ],
  },
  {
    headingKey: "nav.guides",
    descKey: "explore.guides.desc",
    links: [
      { href: "/learn", labelKey: "learn.link" },
      { href: "/esfuerzos-caracteristicos", labelKey: "esf.link" },
      { href: "/flexion-compuesta", labelKey: "ecc.link" },
      { href: "/corte-de-seccion", labelKey: "cut.link" },
      { href: "/flexion", labelKey: "flx.link" },
      { href: "/torsion", labelKey: "tor.link" },
      { href: "/axil", labelKey: "axl.link" },
      { href: "/superficies-planas", labelKey: "pln.link" },
      { href: "/propiedades-materiales", labelKey: "mat.link" },
      { href: "/estado-de-tension", labelKey: "tns.link" },
      { href: "/pandeo", labelKey: "pnd.link" },
      { href: "/flecha", labelKey: "fla.link" },
      { href: "/corte-en-flexion", labelKey: "shr.link" },
    ],
  },
  {
    headingKey: "nav.study",
    descKey: "explore.study.desc",
    links: [
      { href: "/resumen", labelKey: "rs.link" },
      { href: "/definiciones", labelKey: "def.link" },
      { href: "/preguntas-teoria", labelKey: "qt.link" },
    ],
  },
];
