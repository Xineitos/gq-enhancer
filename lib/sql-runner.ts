// Runs lesson SQL in the browser with DuckDB-WASM (engine files from the jsDelivr CDN, loaded on
// the first run). Each run gets its own fresh in-memory copy of the sample database
// (lib/sql-sample.ts), runs the statements one by one and reports a result table per statement.
import type { AsyncDuckDB } from "@duckdb/duckdb-wasm";
import type { OutLine, RunHandle } from "@/lib/code-runner";
import { SAMPLE_SQL, SAMPLE_TABLES } from "@/lib/sql-sample";
import { splitSql } from "@/lib/sql-split";

const MAX_ROWS = 50;
const LIMIT_MS = 20000;

let dbPromise: Promise<AsyncDuckDB> | null = null;
let runCount = 0;
// Runs go one at a time (several snippets on a page share one engine).
let queue: Promise<unknown> = Promise.resolve();

async function loadDb(): Promise<AsyncDuckDB> {
  const duckdb = await import("@duckdb/duckdb-wasm");
  const bundle = await duckdb.selectBundle(duckdb.getJsDelivrBundles());
  const workerUrl = URL.createObjectURL(new Blob([`importScripts("${bundle.mainWorker}");`], { type: "text/javascript" }));
  const worker = new Worker(workerUrl);
  const db = new duckdb.AsyncDuckDB(new duckdb.VoidLogger(), worker);
  await db.instantiate(bundle.mainModule, bundle.pthreadWorker);
  URL.revokeObjectURL(workerUrl);
  await db.open({ query: { castBigIntToDouble: true, castDecimalToDouble: true } });
  // Warm-up: the first date/time query on a new engine can fail once while DuckDB sets its
  // functions up, so do that here rather than in a student's run.
  const warm = await db.connect();
  for (let i = 0; i < 2; i++) {
    try {
      await warm.query("SELECT CURRENT_DATE, CAST(CURRENT_DATE AS TIMESTAMP) + to_minutes(1), dayname(DATE '2026-01-01'), CAST(1.5 AS DECIMAL(10, 2))");
      break;
    } catch {
      /* try once more */
    }
  }
  await warm.close();
  return db;
}

function getDb(): Promise<AsyncDuckDB> {
  if (!dbPromise) {
    dbPromise = loadDb();
    dbPromise.catch(() => {
      dbPromise = null;
    });
  }
  return dbPromise;
}

async function resetDb() {
  const p = dbPromise;
  dbPromise = null;
  try {
    (await p)?.terminate();
  } catch {
    /* already gone */
  }
}

// Arrow type ids (apache-arrow Type enum) for the values that need formatting.
const DATE = 8;
const TIMESTAMP = 10;

function formatValue(v: unknown, typeId: number): string {
  if (v === null || v === undefined) return "NULL";
  if (typeId === DATE && typeof v === "number") return new Date(v).toISOString().slice(0, 10);
  if (typeId === TIMESTAMP && typeof v === "number") return new Date(v).toISOString().replace("T", " ").slice(0, 19);
  if (typeof v === "number") return Number.isInteger(v) ? String(v) : String(Number(v.toFixed(6)));
  if (typeof v === "bigint") return v.toString();
  if (typeof v === "boolean") return v ? "true" : "false";
  if (typeof v === "string") return v;
  if (v instanceof Date) return typeId === DATE ? v.toISOString().slice(0, 10) : v.toISOString().replace("T", " ").slice(0, 19);
  try {
    const j = (v as { toJSON?: () => unknown }).toJSON?.() ?? v;
    return JSON.stringify(j, (_k, x) => (typeof x === "bigint" ? x.toString() : x));
  } catch {
    return String(v);
  }
}

function firstKeyword(sql: string): string {
  return (sql.replace(/^(\s|--.*(\n|$)|\/\*[\s\S]*?\*\/)*/, "").match(/^\w+/)?.[0] ?? "").toUpperCase();
}

export function runSql(code: string, onLine: (l: OutLine) => void, onDone: () => void): RunHandle {
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    onDone();
  };
  const timer = setTimeout(() => {
    if (finished) return;
    onLine({ kind: "system", text: `Stopped: the query was still running after ${LIMIT_MS / 1000} seconds.` });
    void resetDb();
    finish();
  }, LIMIT_MS);

  const job = async () => {
    if (finished) return;
    if (!dbPromise) onLine({ kind: "system", text: "Loading the SQL engine (first run downloads about 7 MB)…" });
    let db: AsyncDuckDB;
    try {
      db = await getDb();
    } catch (e) {
      onLine({ kind: "error", text: `Couldn't load the SQL engine: ${(e as Error).message || e}` });
      return finish();
    }
    if (finished) return;
    const name = `run${++runCount}`;
    const conn = await db.connect();
    try {
      await conn.query(`ATTACH ':memory:' AS ${name}; USE ${name};`);
      try {
        await conn.query(SAMPLE_SQL);
      } catch {
        // One retry on a clean database (see the warm-up note in loadDb).
        await conn.query(`USE memory; DETACH ${name}; ATTACH ':memory:' AS ${name}; USE ${name};`);
        await conn.query(SAMPLE_SQL);
      }
      const statements = splitSql(code);
      for (let i = 0; i < statements.length && !finished; i++) {
        const st = statements[i];
        const label = statements.length > 1 ? `Query ${i + 1} (line ${st.line})` : `Line ${st.line}`;
        try {
          const table = await conn.query(st.sql);
          const kw = firstKeyword(st.sql);
          const fields = table.schema.fields;
          if (["INSERT", "UPDATE", "DELETE", "MERGE"].includes(kw)) {
            const count = table.numRows ? Number(Object.values(table.get(0)?.toJSON() ?? {})[0] ?? 0) : 0;
            onLine({ kind: "info", text: `${label}: ${count} row${count === 1 ? "" : "s"} ${kw === "INSERT" ? "inserted" : kw === "DELETE" ? "deleted" : kw === "MERGE" ? "merged" : "updated"}.` });
          } else if (!fields.length || ["CREATE", "DROP", "ALTER", "ATTACH", "USE", "SET"].includes(kw)) {
            onLine({ kind: "info", text: `${label}: done.` });
          } else {
            const columns = fields.map((f) => f.name);
            const ids = fields.map((f) => f.type.typeId as number);
            const rows: string[][] = [];
            const n = Math.min(table.numRows, MAX_ROWS);
            for (let r = 0; r < n; r++) {
              const values: unknown[] = table.get(r)?.toArray() ?? [];
              rows.push(columns.map((_c, ci) => formatValue(values[ci], ids[ci])));
            }
            onLine({ kind: "log", text: `${label}: ${table.numRows} row${table.numRows === 1 ? "" : "s"}`, table: { columns, rows, total: table.numRows } });
          }
        } catch (e) {
          const msg = String((e as Error).message || e).trim();
          onLine({ kind: "error", text: `${label}: ${msg}` });
          const param = st.sql.match(/(^|[^:]):([a-z_]\w*)/i);
          if (param && /syntax error at or near ":"/i.test(msg)) {
            onLine({ kind: "system", text: `:${param[2]} is a placeholder your ETL tool fills in. Replace it with a value, e.g. TIMESTAMP '2026-12-07 00:00:00', to try the query.` });
          }
          if (/does not exist/i.test(msg)) {
            onLine({ kind: "system", text: `Tables in the sample database: ${SAMPLE_TABLES.map((t) => t.name).join(", ")}.` });
          }
        }
      }
    } catch (e) {
      onLine({ kind: "error", text: `Couldn't set up the sample data: ${(e as Error).message || e}` });
    } finally {
      try {
        await conn.query(`USE memory; DETACH ${name};`);
      } catch {
        /* run database already gone */
      }
      await conn.close().catch(() => {});
      finish();
    }
  };
  queue = queue.then(job, job);

  return {
    stop: () => {
      if (finished) return;
      onLine({ kind: "system", text: "Stopped." });
      void resetDb();
      finish();
    },
  };
}
