// The IMKAT drawing at the top of "Let's Build Your Dream ADU Together" (content/extra/imkat-lockup.svg)
import fs from 'node:fs';
import path from 'node:path';

let svg: string | undefined;
export const lockup = (): string => (svg ??= fs.readFileSync(path.join(process.cwd(), 'content', 'extra', 'imkat-lockup.svg'), 'utf8').trim());
