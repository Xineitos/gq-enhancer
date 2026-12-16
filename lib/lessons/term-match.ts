// Finds a "Need more context?" term inside lesson text, so the lesson can underline it and open the
// explanation in place. A term like "IAM (Identity and Access Management)" matches either "IAM" or the
// long form; "Pod / Deployment" matches either side; backticks are ignored; plurals ("closures") match.

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The ways a term might be written in the lesson text, longest first. */
export function termAliases(term: string): string[] {
  const clean = term.replace(/`/g, "").replace(/\*\*/g, "").trim();
  const out = new Set<string>();
  const add = (s: string) => {
    const t = s.trim().replace(/^(the|a|an)\s+/i, "").replace(/[.:;,]+$/, "");
    if (t.length >= 2) out.add(t);
  };
  const paren = clean.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  const base = paren ? paren[1] : clean;
  add(base);
  if (paren) add(paren[2]);
  for (const part of base.split(/\s+(?:\/|or|vs\.?|and)\s+|\s*\/\s*|,\s*/i)) if (part !== base) add(part);
  return [...out].sort((a, b) => b.length - a.length);
}

/** One regex for all of a term's aliases: whole words, any case, optional plural. */
export function termRegex(term: string): RegExp | null {
  const aliases = termAliases(term);
  if (!aliases.length) return null;
  const alt = aliases
    .map((a) => {
      const body = escape(a).replace(/\s+/g, "[\\s-]+");
      // Short all-caps words (acronyms) match case-sensitively so "IAM" doesn't hit "iam" in a path.
      return /^[A-Z0-9]{2,5}$/.test(a) ? `(?-i:${body})` : body;
    })
    .join("|");
  try {
    return new RegExp(`(?<![\\w$.\\/-])(?:${alt})(?:s|es|'s)?(?![\\w$])`, "i");
  } catch {
    // (?-i:) isn't supported everywhere; fall back to case-insensitive for all.
    const plain = aliases.map((a) => escape(a).replace(/\s+/g, "[\\s-]+")).join("|");
    return new RegExp(`(?<![\\w$.\\/-])(?:${plain})(?:s|es|'s)?(?![\\w$])`, "i");
  }
}
