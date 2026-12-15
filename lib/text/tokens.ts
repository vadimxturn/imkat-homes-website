// {tokens} in template text: "ADUs We’ve Built Near {city}". An unknown token is a mistake in the template, so it stops
// the build instead of showing "{citty}" on a live page.

export type Tokens = Readonly<Record<string, string>>;

const TOKEN = /\{(\w+)\}/g;

export function fillTokens(text: string, tokens: Tokens, where = 'template'): string {
  return text.replace(TOKEN, (_, key: string) => {
    const value = tokens[key];
    if (value === undefined) throw new Error(`${where}: unknown token {${key}} in "${text}"`);
    return value;
  });
}
