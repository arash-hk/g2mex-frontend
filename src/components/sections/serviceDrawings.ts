/** Service drawings (240×150 units), shared by the Services stage and its static list. */
/** One line drawing per service (240×150), authored for this section. `a` marks the one blue element. */
export type Line = { d: string; a?: boolean };
export const DRAWINGS: Line[][] = [
  // product strategy: a bar chart that grows
  [
    { d: "M28 128H212" },
    { d: "M28 128V22" },
    { d: "M48 98h22v30H48z" },
    { d: "M86 80h22v48H86z" },
    { d: "M124 60h22v68h-22z" },
    { d: "M162 36h22v92h-22z", a: true },
  ],
  // go-to-market: a route from a start point to the market
  [
    { d: "M36 112a6 6 0 1 0 12 0a6 6 0 1 0-12 0" },
    { d: "M48 112C92 112 82 66 124 66S168 46 192 46" },
    { d: "M118 66a6 6 0 1 0 12 0a6 6 0 1 0-12 0" },
    { d: "M200 22a12 12 0 0 1 12 12c0 10-12 22-12 22s-12-12-12-22a12 12 0 0 1 12-12z", a: true },
  ],
  // AI prototyping: the phone from the FDE bento
  [
    { d: "M100 6h40a12 12 0 0 1 12 12v114a12 12 0 0 1-12 12h-40a12 12 0 0 1-12-12V18a12 12 0 0 1 12-12z" },
    { d: "M112 15h16" },
    { d: "M98 30h30" },
    { d: "M98 44a4 4 0 1 0 8 0a4 4 0 1 0-8 0M110 44a4 4 0 1 0 8 0a4 4 0 1 0-8 0M122 44a4 4 0 1 0 8 0a4 4 0 1 0-8 0M134 44a4 4 0 1 0 8 0a4 4 0 1 0-8 0" },
    { d: "M102 58h12a5 5 0 0 1 0 10h-12a5 5 0 0 1 0-10zM126 58h12a5 5 0 0 1 0 10h-12a5 5 0 0 1 0-10z" },
    { d: "M98 84h44M98 94h30" },
    { d: "M106 116h28a8 8 0 0 1 0 16h-28a8 8 0 0 1 0-16z", a: true },
  ],
  // product development: layers stacked into a product
  [
    { d: "M50 96l70 24 70-24" },
    { d: "M50 76l70 24 70-24" },
    { d: "M120 28l70 24-70 24-70-24z", a: true },
  ],
  // analytics and advice: a dashboard
  [
    { d: "M36 18h168a8 8 0 0 1 8 8v98a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8z" },
    { d: "M44 32h66v30H44z" },
    { d: "M130 32h66v30h-66z" },
    { d: "M44 118h152" },
    { d: "M44 110l30-18 26 8 34-26 30 12 32-22", a: true },
  ],
  // automation and AI agents: a workflow of connected steps
  [
    { d: "M24 62h44v28H24z" },
    { d: "M98 24h44v28H98z" },
    { d: "M98 100h44v28H98z" },
    { d: "M68 76C84 76 82 38 98 38" },
    { d: "M68 76C84 76 82 114 98 114" },
    { d: "M142 38C158 38 156 76 172 76" },
    { d: "M142 114C158 114 156 76 172 76" },
    { d: "M172 62h44v28h-44z", a: true },
  ],
];
