// The Nevada copy rules of lib/renoCopy.js (no Nevada licence claims, Reno phone number, American spelling) for plain
// text. The rules are written for HTML, so the text is escaped for them and back.
import { renoCopy } from '@/lib/renoCopy';

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
const UNESC: Record<string, string> = { amp: '&', lt: '<', gt: '>' };

export const nevadaText = (s: string): string =>
  renoCopy(s.replace(/[&<>]/g, (c) => ESC[c]!)).replace(/&(amp|lt|gt);/g, (_: string, n: string) => UNESC[n]!);
