/** A county in the calculator: its name and how much its labor and material rates add, in percent */
export interface County {
  name: string;
  markup: number;
}

/** A size button under the slider ("1 Bed", 600 sq ft) */
export interface SizePreset {
  label: string;
  size: number;
}

/** Text above the controls: a small label, the heading and one line */
export interface CalculatorHead {
  eyebrow: string;
  title: string;
  text: string;
  /** id of the heading, when a section points at it with aria-labelledby */
  id?: string;
}

/** What one calculator on a page starts with */
export interface CalculatorOptions {
  head?: CalculatorHead;
  /** Size shown first, in sq ft (300 to 1,200) */
  size: number;
  presets: SizePreset[];
  /** County chosen at the start; none shows "Select County" and prices as Sacramento */
  county?: string;
  /** Counties listed first, in this order (Reno pages put Nevada first) */
  firstCounties?: string[];
}

/** One price estimate in dollars */
export interface Estimate {
  total: number;
  low: number;
  high: number;
  monthly: number;
}
