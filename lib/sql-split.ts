// Splits a SQL script into statements on semicolons, ignoring semicolons inside quotes and
// comments. Keeps each statement's starting line so errors can point at the right place.
export interface SqlStatement {
  sql: string;
  line: number;
}

export function splitSql(script: string): SqlStatement[] {
  const out: SqlStatement[] = [];
  let start = 0;
  let line = 1;
  let startLine = 1;
  let i = 0;
  const push = (end: number) => {
    const sql = script.slice(start, end);
    // Skip pieces that are only whitespace and comments.
    const bare = sql.replace(/--.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "").trim();
    if (bare) {
      const lead = sql.match(/^(\s|--.*(\n|$)|\/\*[\s\S]*?\*\/)*/)?.[0] ?? "";
      out.push({ sql: sql.trim(), line: startLine + (lead.match(/\n/g)?.length ?? 0) });
    }
  };
  while (i < script.length) {
    const ch = script[i];
    if (ch === "\n") line++;
    if (ch === "-" && script[i + 1] === "-") {
      while (i < script.length && script[i] !== "\n") i++;
      continue;
    }
    if (ch === "/" && script[i + 1] === "*") {
      const end = script.indexOf("*/", i + 2);
      const stop = end === -1 ? script.length : end + 2;
      line += (script.slice(i, stop).match(/\n/g) ?? []).length;
      i = stop;
      continue;
    }
    if (ch === "'" || ch === '"') {
      let j = i + 1;
      while (j < script.length && !(script[j] === ch && script[j + 1] !== ch)) {
        if (script[j] === ch) j++; // doubled quote
        if (script[j] === "\n") line++;
        j++;
      }
      i = j + 1;
      continue;
    }
    if (ch === ";") {
      push(i);
      start = i + 1;
      startLine = line;
    }
    i++;
  }
  push(script.length);
  return out;
}
