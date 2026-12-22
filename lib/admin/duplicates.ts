// Likely duplicate accounts (UX audit A10): the same person signed up twice, e.g. "Jason Reid" as an
// admin and again as a student, or "Max" on one email and "Maxwell Wedderburn" on another. A never-used
// duplicate sets off false "Gone quiet" alerts, so the admin needs to see the pair and archive the spare.
//
// Pure (no database), so the Students list can run it in the browser and the student page on the server.
// Deliberately conservative: a pair is only flagged when one of these holds -
//   1. Same full name once case, accents, punctuation and extra spaces are ignored        -> "Same name"
//   2. Same surname, and one first name starts the other, the shorter being 3+ letters    -> "Max ↔ Maxwell, same surname"
//      (also when one account has only a first name and the other's surname is in its email name,
//      e.g. "Max" max.wedderburn@… vs "Maxwell Wedderburn"                                -> "Max ↔ Maxwell, surname in email")
//   3. Same email name (the part before @, ignoring a +tag) on a different email, 4+
//      characters and not a shared inbox name like "admin" or "info"                       -> "Same email name"
// A user is never matched against themselves.

export interface DupUser {
  id: string;
  name: string | null;
  email: string;
  admin: boolean;
  /** Topic + master tests taken: the account with more is usually the one to keep. */
  tests: number;
  createdAt: string;
}

export interface DupMatch {
  /** The other account */
  id: string;
  /** Why they look like the same person, in plain English (several reasons joined with " · ") */
  reason: string;
}

export interface DupResult {
  /** Per flagged user: the accounts they may duplicate. Users with no match aren't in the map. */
  matches: Map<string, DupMatch[]>;
  /** Flagged users bunched into groups (A~B and B~C make one group), so the list can show them together.
   *  Each group puts the account most worth keeping first: most tests, then the oldest. */
  groups: string[][];
}

/** Lower case, accents and punctuation dropped, single spaces: "  José  O'Neil " -> "jose o neil". */
export function normaliseName(s: string): string {
  return s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

// Email names shared by many people, so matching on them means nothing.
const GENERIC_EMAIL_NAMES = new Set(["admin", "info", "test", "hello", "contact", "support", "mail", "user", "student", "office", "team"]);

function emailParts(email: string): { local: string; domain: string } | null {
  const at = email.lastIndexOf("@");
  if (at <= 0) return null;
  return { local: email.slice(0, at).toLowerCase().split("+")[0], domain: email.slice(at + 1).toLowerCase() };
}

/** A name word for the reason text: "maxwell" -> "Maxwell". */
function shown(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/** Why two users look like the same person, or null when they don't. */
export function duplicateReason(a: DupUser, b: DupUser): string | null {
  if (a.id === b.id) return null;
  const reasons: string[] = [];
  // A name that is really an email address doesn't count as a name.
  const na = a.name && !a.name.includes("@") ? normaliseName(a.name) : "";
  const nb = b.name && !b.name.includes("@") ? normaliseName(b.name) : "";

  if (na && na === nb) {
    reasons.push("Same name");
  } else if (na && nb) {
    const wa = na.split(" ");
    const wb = nb.split(" ");
    const [short, long] = wa[0].length <= wb[0].length ? [wa[0], wb[0]] : [wb[0], wa[0]];
    const prefix = short !== long && short.length >= 3 && long.startsWith(short);
    if (prefix && wa.length >= 2 && wb.length >= 2 && wa[wa.length - 1] === wb[wb.length - 1]) {
      reasons.push(`${shown(short)} ↔ ${shown(long)}, same surname`);
    } else if (prefix && (wa.length === 1) !== (wb.length === 1)) {
      // One account has only a first name: accept it only when the other's surname is in its email name.
      const [lone, full] = wa.length === 1 ? [a, wb] : [b, wa];
      const surname = full[full.length - 1];
      const local = emailParts(lone.email)?.local ?? "";
      if (surname.length >= 3 && local.replace(/[^a-z]/g, "").includes(surname)) {
        reasons.push(`${shown(short)} ↔ ${shown(long)}, surname in email`);
      }
    }
  }

  const ea = emailParts(a.email);
  const eb = emailParts(b.email);
  if (
    ea && eb &&
    a.email.toLowerCase() !== b.email.toLowerCase() &&
    ea.local === eb.local &&
    ea.local.length >= 4 &&
    !GENERIC_EMAIL_NAMES.has(ea.local)
  ) {
    reasons.push("Same email name");
  }

  return reasons.length ? reasons.join(" · ") : null;
}

/** Most worth keeping first: most tests, then the oldest account. */
function keepOrder(a: DupUser, b: DupUser): number {
  return b.tests - a.tests || a.createdAt.localeCompare(b.createdAt);
}

/** Every likely duplicate among `users`. Pass only the users that should be compared (e.g. leave out archived ones). */
export function findDuplicates(users: DupUser[]): DupResult {
  const matches = new Map<string, DupMatch[]>();
  // Union-find, so chains of matches end up in one group.
  const parent = new Map<string, string>();
  const root = (id: string): string => {
    let r = id;
    while (parent.get(r) !== r) r = parent.get(r)!;
    return r;
  };
  const add = (from: string, m: DupMatch) => matches.set(from, [...(matches.get(from) ?? []), m]);

  // A few hundred accounts: comparing every pair is quick enough.
  for (let i = 0; i < users.length; i++) {
    for (let j = i + 1; j < users.length; j++) {
      const reason = duplicateReason(users[i], users[j]);
      if (!reason) continue;
      const [a, b] = [users[i].id, users[j].id];
      add(a, { id: b, reason });
      add(b, { id: a, reason });
      for (const id of [a, b]) if (!parent.has(id)) parent.set(id, id);
      parent.set(root(a), root(b));
    }
  }

  const byId = new Map(users.map((u) => [u.id, u]));
  const bunches = new Map<string, DupUser[]>();
  for (const id of parent.keys()) {
    const r = root(id);
    bunches.set(r, [...(bunches.get(r) ?? []), byId.get(id)!]);
  }
  const label = (u: DupUser) => (u.name ?? u.email).toLowerCase();
  const groups = [...bunches.values()]
    .map((g) => g.sort(keepOrder))
    .sort((x, y) => label(x[0]).localeCompare(label(y[0])))
    .map((g) => g.map((u) => u.id));
  return { matches, groups };
}
