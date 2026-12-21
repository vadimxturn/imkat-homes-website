// What every accordion of the live site has: its open and close drawings and its description for screen readers
export const ACCORDION_LABEL = "Accordion. Open links with Enter or Space, close with Escape, and navigate with Arrow Keys";
export const ACCORDION_ICONS = {
  opened: "<svg fill=\"none\" height=\"32\" viewbox=\"0 0 32 32\" width=\"32\" xmlns=\"http://www.w3.org/2000/svg\"><rect height=\"31\" rx=\"15.5\" stroke=\"#EEEEEE\" width=\"31\" x=\"0.5\" y=\"0.5\"></rect><path d=\"M16 10.6665V21.3332M21.3333 15.9998H10.6666\" stroke=\"#1E1E1E\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></svg>",
  closed: "<svg fill=\"none\" height=\"32\" viewbox=\"0 0 32 32\" width=\"32\" xmlns=\"http://www.w3.org/2000/svg\"><rect height=\"31\" rx=\"15.5\" stroke=\"#EEEEEE\" width=\"31\" x=\"0.5\" y=\"0.5\"></rect><path d=\"M16 10.6665V21.3332M21.3333 15.9998H10.6666\" stroke=\"#1E1E1E\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"></path></svg>",
} as const;
