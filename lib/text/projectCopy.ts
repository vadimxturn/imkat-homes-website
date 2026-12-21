// Slips in the captured project and model texts
const COPY: [RegExp, string][] = [
  [/built inMartinez California/g, 'built in Martinez, California'],
  [/Our A1 ADU Model is the epitome of modern luxury living\.This/g, 'Our A1 ADU Model is the epitome of modern luxury living. This'],
  [/touches throughout\.An open-plan/g, 'touches throughout. An open-plan'],
  [/Customer choose to paint/g, 'The customer chose to paint'],
  [/Customer choose the french modern/g, 'The customer chose the French Modern'],
  [/Project was complete within/g, 'The project was completed within'],
  [/also includes out stucco finish/g, 'also includes a stucco finish'],
  [/This ADU is prefect for/g, 'This ADU is perfect for'],
  [/Crested ADU Video Your\b/g, 'Crested ADU Video Tour'],
  [/Explore our B2 Model ADU and customize it/g, 'Explore our B1 Model ADU and customize it'],
];

/** The captured project and model texts with their slips fixed */
export const fixProjectCopy = (s: string): string => COPY.reduce((h, [a, b]) => h.replace(a, b), s);
