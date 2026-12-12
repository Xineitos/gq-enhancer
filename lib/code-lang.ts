// Guesses the language of a lesson code snippet so the lesson page knows whether it can run it in
// the browser. Lessons don't store a language, so this works from the text. It is deliberately
// cautious: anything that looks like Java, C#, TypeScript, SQL, shell, YAML or JSON is "other"
// and stays read-only.

export type RunnableLang = "js" | "jsx" | "html" | "python" | "css" | "sql";

const NOT_JS = [
  /\b(public|private|protected|internal)\s+(static\s+)?[\w<>[\],\s]*\(/, // Java/C# members
  /\b(public|private|protected)\s+(static\s+|final\s+|abstract\s+|sealed\s+)*(class|interface|record|enum|void)\b/,
  /\bSystem\.out\b|\bConsole\.Write|\busing System\b|\bnamespace\s+\w/,
  /^\s*import\s+java\.|^\s*package\s+[\w.]+;/m,
  /@(Autowired|Service|Component|Repository|RestController|Controller|SpringBootApplication|Test|Override|Bean)\b/,
  /\b(int|string|bool|boolean|double|decimal|long|float|char|String|void)\s+\w+\s*[=;(]/,
  /\b(List|Dictionary|Map|Task|IEnumerable|Optional|ArrayList|HashMap)<\w/,
  /\[(HttpGet|HttpPost|ApiController|Fact|Theory|Route)/,
  /:\s*(string|number|boolean|any|unknown|void)\b|\binterface\s+\w+\s*\{|\btype\s+\w+\s*=/, // TypeScript
  /catch\s*\(\s*[A-Z]\w*\s+\w+\s*\)|^\s*(try|catch(\s*\([^)]*\))?|finally)\s*$/m, // Allman try/catch lines / typed catch (C#, Java)
  /\b\w+Async\(|\busing\s+(var\b|\()|\bbuilder\.(Services|Build)|\bapp\.(Use|Map)\w*\(|\b\d+m\b/, // C#
  /^\s*@(model|inject|if|foreach|using|page)\b|\basp-\w+=/m, // Razor
  /\beach \[|\bTable\.\w+\(|^\s*let\s*$/m, // Power Query M
  /^\s*-- |^-+\+-+/m, // SQL comments, text tables
  /\b(protected|private|public)\s+(final\s+)?[A-Z]\w*\s+\w+\s*;|\b[A-Z]\w+\s+\w+\s*=\s*new\b/, // typed fields / declarations
  /^\s*import\s+[a-z]+\.[\w.]+\s*;?\s*$/m, // Java/Groovy imports
  /\b(prev|vars|props|sampler|ctx)\.\w+\(|\blog\.(info|warn|error|debug|trace)\(|\bnew File\(/, // JMeter Groovy
  /\b[A-Z][a-z]\w*\s*\(\s*(final\s+)?[A-Z][a-z]\w*(<[^>()]*>)?\s+[a-z]\w*\s*[,)]/, // typed constructor/method parameter: Animal(String name)
];

export function detectLang(code: string): RunnableLang | null {
  const script = detectScriptLang(code);
  if (script) return script;
  // CSS (preview on generated sample markup) and SQL (sample database), when they're real code.
  const other = guessOther(code.trim(), stripComments(code.trim()));
  if (other === "css") return "css";
  if (other === "sql" && !/^\s*\S[^|\n]*\|[^|\n]*\|/m.test(code) && !/\b(VERSION|TIMESTAMP)\s+AS\s+OF\b|\bMASKED\s+WITH\b/i.test(code)) return "sql";
  return null;
}

function stripComments(c: string): string {
  return c.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
}

function detectScriptLang(code: string): RunnableLang | null {
  const c = code.trim();
  if (!c) return null;

  // Power Query M (let … in with Table./Csv./#"step" names) and DAX measures are plain text, not JavaScript or SQL.
  if (isPowerBiFormula(c)) return null;

  const hashComments = /(^|\s)# /m.test(c) && !/\/\//.test(c);
  const jsWords = /\b(const|let|function)\b|=>|;\s*$/m.test(c);

  // Python
  const notPython = /^\s*\/\/|\bdef \w+\s*=|\bprintln\b|groovy|\b(prev|vars|props)\.|\bazure\.|^\s*az |^\s*@app\./m.test(c);
  if (!notPython && /^\s*(def |class \w+(\(.*\))?:|from \w[\w.]* import |import \w+(\s*,\s*\w+)*(\s+as \w+)?\s*$|print\(|for \w+ in .*:\s*$|if .*:\s*$)/m.test(c) && !jsWords) {
    return /\bspark\b|\bdbutils\b|\bboto3\b|\bglueContext\b|\bpyspark\b|\bawsglue\b/.test(c) ? null : "python";
  }
  // Shell and other #-commented languages
  if (hashComments) return null;

  // HTML (markup first, no JS component around it)
  if (!/@\w|\basp-|<partial\b/.test(c) && /^\s*(<!--|<!DOCTYPE|<(html|head|body|div|section|form|ul|ol|button|style|main|header|nav|footer|input|label|table|p|h[1-6]|a|img|article|aside|select|span|script|link|meta|fieldset|details|dialog)\b)/i.test(c)
      && !/\breturn\s*\(|\bfunction\s+[A-Z]|=>\s*\(/.test(c) && !/\s[a-zA-Z]+=\{/.test(c)) {
    return "html";
  }

  const noComments = c.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
  if (NOT_JS.some((re) => re.test(noComments))) return null;
  // A brace on its own line is C#/Java (Allman) style, unless it's a JS function (e.g. the ASI return trap).
  if (/^\s*\{\s*$/m.test(noComments) && !/\bfunction\b/.test(noComments)) return null;
  // SQL, shell, YAML, JSON, CSS-only
  if (/^\s*(SELECT|INSERT|CREATE|UPDATE|DELETE|WITH|ALTER|EXEC|DECLARE|DROP|MERGE)\b/im.test(c) && !/\b(const|let|function)\b/.test(c)) return null;
  if (/^\s*(\$ |#!|sudo |ls |grep |cd |chmod |aws |az |kubectl |docker |git |npm |npx |mvn |dotnet |curl |pip )/m.test(c)) return null;
  // Shell control syntax: if [ ... ]; then / do ... done / $(( )).
  if (/^\s*(if|while|until|elif)\s+\[\s|;\s*(do|then)\s*$|^\s*(done|fi)\s*$|\$\(\(|^\s*\[ [^\]\n]* \]\s*(&&|\|\||;|$)/m.test(c)) return null;
  // Unix file/text commands used as commands (not JS like `head = 1` or `sort(list)`).
  if (/^\s*(echo|cat|cp|mv|rm|rmdir|mkdir|touch|find|tar|gzip|gunzip|printf|sed|awk|cut|tr|pwd|truncate|sort|uniq|wc|head|tail|ps|pgrep|pkill|kill|jobs|fg|bg|nohup|chmod|chown)\s+(?![=(:.])/m.test(c) && !/\b(const|let|function)\b|=>|console\./.test(c)) return null;
  if (/^\s*[\w-]+:\s*$|^\s*- \w+:/m.test(c) && !/[;{}]/.test(c)) return null;
  if (/^\s*[{[]/.test(c) && /"\w+"\s*:/.test(c) && !/=>|function|console\./.test(c)) return null;

  const looksJs = /\b(const|let|var|function|class|await|async|return|new|typeof)\b|=>|console\.\w+\(/.test(c);
  if (!looksJs) return null;

  // JSX: tags used as values inside JS
  if (/(return\s*\(?\s*<[A-Za-z>]|=>\s*\(?\s*<[A-Za-z>]|=\s*<[A-Za-z]|\?\s*<[A-Z]|<\/[a-zA-Z]+>|<[A-Z]\w*[^>]*\/>)/.test(c)
      || /\b(useState|useEffect|useRef|useMemo|useCallback|useContext|useReducer)\b/.test(c)
      || /^\s*<[a-z][\w-]*\s[^>]*=\{/m.test(c)) {
    return "jsx";
  }
  // CSS-in-file without JS keywords was ruled out above; plain JS from here.
  if (/^\s*[.#]?[\w-]+[^{=]*\{\s*$/m.test(c) && /:\s*[^;]+;/.test(c) && !/\b(const|let|function|=>|switch|case)\b/.test(c)) return null;
  return "js";
}

export const LANG_LABEL: Record<RunnableLang, string> = {
  js: "JavaScript",
  jsx: "React",
  html: "HTML",
  python: "Python",
  css: "CSS",
  sql: "SQL",
};

/** Prism grammars used for colouring (runnable or not). */
export type DisplayLang =
  | "javascript" | "jsx" | "typescript" | "markup" | "css" | "python" | "java" | "csharp"
  | "sql" | "bash" | "yaml" | "json" | "groovy" | "gherkin" | "powershell" | "c";

export const RUNNABLE_GRAMMAR: Record<RunnableLang, DisplayLang> = { js: "javascript", jsx: "jsx", html: "markup", python: "python", css: "css", sql: "sql" };

/** Best guess at a snippet's language for syntax colouring; null leaves it as plain text. */
export function detectDisplayLang(code: string): DisplayLang | null {
  const script = detectScriptLang(code);
  if (script) return RUNNABLE_GRAMMAR[script];
  const c = code.trim();
  if (!c) return null;
  return guessOther(c, stripComments(c));
}

function guessOther(c: string, noComments: string): DisplayLang | null {
  if (!c) return null;
  if (isPowerBiFormula(c)) return null;

  // JSX fragment that starts with a tag: <div onClick={...}>
  if (/^\s*<[A-Za-z][\w.]*[\s>]/.test(c) && /\s[a-zA-Z]+=\{/.test(c) && !/^\s*@(model|inject|page)\b/m.test(c)) return "jsx";
  // Markup (incl. Razor views and XML such as JMeter .jmx or Maven poms)
  if (/^\s*(<!--|<!DOCTYPE|<\?xml|<[a-zA-Z][\w.:-]*[\s>/])/.test(c) || /^\s*@(model|inject|page)\b/m.test(c)) return "markup";
  // Groovy (JMeter JSR223)
  if (/\bdef \w+\s*=|(^|[\s;{])println\b|groovy\.|\b(prev|vars|props|sampler|ctx)\.\w+\(/m.test(c) && !/System\.out|\b(const|let)\b|=>/.test(c)) return "groovy";
  // Gherkin feature files first: their @tag lines look like Python decorators / Java annotations.
  if (/^\s*(Feature|Scenario|Scenario Outline):/m.test(c) && /^\s*(Given|When|Then|And|But) /m.test(c) && !/[;{}]\s*$/m.test(c)) return "gherkin";
  // C#
  if (/\bobject\s+\w+\s*=|\busing System\b|\bConsole\.Write|\bnamespace\s+\w|\b\w+Async\(|\[(HttpGet|HttpPost|ApiController|Fact|Theory|Route|Authorize)|\{\s*get;\s*(set;|init;)?\s*\}|\bbuilder\.(Services|Build)|\bapp\.(Use|Map)\w*\(|\busing\s+var\b|\bvar\s+\w+\s*=.*;\s*$|\b(string|decimal|bool)\s+\w+\s*[=;(),]|\bIActionResult\b|\bTask<|\bclass \w+\s*:\s*I[A-Z]|\bint\.(Try)?Parse\(|\bout (int|var|string) \w|=>\s*\w+\.\w+.*;\s*$/m.test(noComments)
      && !/System\.out|import java|@(Autowired|Override|Service|RestController|Test)\b|\bString\s+\w+|\bfinal\s+\w|\b(const|let)\b|useState/.test(noComments)) return "csharp";
  // Java
  if (/System\.out|^\s*import\s+(java|javax|org|com|static)\b|^\s*package\s+[\w.]+;|@(Autowired|Override|Service|Component|Repository|RestController|Controller|SpringBootApplication|Test|Bean|Entity|Id|GetMapping|PostMapping|Transactional|Value|Configuration|BeforeEach|Given|When|Then)\b|\b(public|private|protected)\s+(static\s+|final\s+|abstract\s+)*[\w.]+(<[^>()]*>)?(\[\])*\s+\w+\s*[(;=]|\bString\s+\w+|\b(int|long|double|float|char|boolean)\s+\w+\s*[=;]|\b(List|Map|Set|Optional)<\w+>\s+\w+|^\s*(interface|enum)\s+\w+|\bfinal\s+\w|\bpublic\s+(abstract\s+)?(class|interface|enum|record)\b|^\s*@[A-Z]\w+(\(|\s*$)|\bsynchronized\s*\(|^\s*[A-Z]\w+(<[^>]*>)?\s+\w+\s*=\s*new\b|\b[A-Z][a-z]\w*\s*\(\s*(final\s+)?[A-Z][a-z]\w*(<[^>()]*>)?\s+[a-z]\w*\s*[,)]|\b[A-Z]\w*::[a-z]\w*/m.test(noComments)) return "java";
  // TypeScript
  if (/:\s*(string|number|boolean|any|unknown|void)\b|\binterface\s+\w+\s*\{|\btype\s+\w+\s*=/.test(noComments) && /\b(const|let|function|interface|type|export)\b/.test(c)) return "typescript";
  // SQL (not C# LINQ query syntax, which also says from/where/select)
  const linq = /=>|\bvar\s+\w+\s*=|\bselect new\b/.test(c);
  if (!linq && /^\s*(SELECT|INSERT|CREATE|UPDATE|DELETE|WITH|ALTER|EXEC|EXECUTE|DECLARE|DROP|MERGE|BEGIN|GRANT|SET|TRUNCATE|USE)\b/im.test(c) && /\b(FROM|TABLE|INTO|WHERE|VALUES|INDEX|VIEW|PROCEDURE|DATABASE|TRAN|JOIN|AS)\b/i.test(c)) return "sql";
  if (!linq && /^\s*-- /m.test(c) && /\b(SELECT|FROM|WHERE|TABLE)\b/i.test(c)) return "sql";
  // JSON (a leading // comment line is allowed)
  const jsonish = c.replace(/^(\s*\/\/.*\n)+/, "");
  if (/^\s*[{[]/.test(jsonish) && /"[\w.-]+"\s*:/.test(c) && !/=>|function|;\s*$/m.test(c)) {
    try { JSON.parse(c); return "json"; } catch { /* JSON-like with comments: fall through */ }
    if (!/^\s*\w+\s*=/m.test(c)) return "json";
  }
  // YAML
  if (/^\s*[\w.-]+:(\s+\S.*)?$/m.test(c) && /^\s*([\w.-]+:\s*$|- )/m.test(c) && !/;\s*$/m.test(c) && !/^\s*(def |class |import )/m.test(c)) return "yaml";
  // Python (including Spark / boto3 snippets that can't run in the browser)
  if (/^\s*(def |class \w+(\(.*\))?:|from \w[\w.]* import |import \w+(\s*,\s*\w+)*(\s+as \w+)?\s*$|print\(|for \w+ in .*:\s*$|@\w+[^\n]*\n\s*(def|class|async def) )/m.test(c) && !/[;{]\s*$/m.test(c)) return "python"; // a decorator only counts when a def/class follows it
  if (/\bspark\.|\bdf\.\w+\(|\bF\.col\(|\bboto3\b|\bfor \w+ in \w+( if .*)?[\]}]/.test(c) && !/[;{]\s*$/m.test(c)) return "python";
  // Shell
  if (/^\s*(\$ |#!|sudo |ls\b|grep |cd |chmod |chown |aws |az |kubectl |docker |git |npm |npx |mvn |gradle|dotnet |curl |pip |find |ssh |scp |ps |kill |top\b|tail |head |cat |echo |export |systemctl |jmeter |helm |terraform |wget |java -|vmstat|iostat|jstat |jcmd |jmap |jstack |amqs\w+ |kafka-\w+|bin\/|for \w+ in .*; do|if \[)/m.test(c)) return "bash";
  if (/^\s*(echo|cat|cp|mv|rm|rmdir|mkdir|touch|find|tar|gzip|gunzip|printf|sed|awk|cut|tr|pwd|truncate|sort|uniq|wc|head|tail|ps|pgrep|pkill|kill|jobs|fg|bg|nohup|chmod|chown)\s+(?![=(:.])/m.test(c) && !/\b(const|let|function|public|class \w+ \{)\b|=>|console\./.test(c)) return "bash";
  if (/^\s*(if|while|until|elif)\s+\[\s|;\s*(do|then)\s*$|^\s*(done|fi)\s*$|\$\(\(|^\s*\[ [^\]\n]* \]\s*(&&|\|\||;|$)/m.test(c) && !/\b(const|let|function|public)\b|=>|console\./.test(c)) return "bash";
  if (/(^|\s)# /m.test(c) && !/\/\//.test(c) && !/[{};]\s*$/m.test(c)) return "bash";
  // Gherkin (BDD feature files)
  if (/^\s*(Feature|Scenario|Scenario Outline|Background|Examples):/m.test(c) || /^\s*(Given|When|Then|And|But) .+/m.test(c) && !/[;{}]\s*$/m.test(c)) return "gherkin";
  // PowerShell
  if (/^\s*(Get|Set|New|Remove|Start|Stop|Restart|Install|Import|Enable|Disable)-[A-Z]\w+/m.test(c)) return "powershell";
  // LoadRunner VuGen scripts (C)
  if (/\b(web_\w+|lr_\w+|vuser_init|vuser_end)\s*\(/.test(c)) return "c";
  // CSS
  if (/^\s*([.#*@]|[a-z][\w-]*(\s|\{|,))[^{\n]*\{[^}\n]*\b[\w-]+\s*:[^}\n]*\}?\s*(\/\*.*\*\/)?\s*$/m.test(c) && !/\b(const|let|function|return)\b|=>/.test(c)) return "css";
  if (/^\s*([.#:@]?[\w-][^{\n]*)\{\s*$/m.test(c) && /^\s*[\w-]+\s*:\s*[^;]+;/m.test(c)) return "css";
  // Generic JavaScript that couldn't run (fragments)
  if (/\b(const|let|function|throw)\b|=>|console\.|===|^\s*["'\w+.()\[\]-][^\n]*;\s*\/\/ /m.test(c) && !/\b(def|fn|func)\b/.test(c)) return "javascript";
  return null;
}

/** Power Query M (a let … in block using Table./Csv./#"…" steps) or a DAX formula. */
function isPowerBiFormula(c: string): boolean {
  const m = /^\s*let\b/m.test(c) && /^\s*in\b/m.test(c) && /\b(Table|Csv|Sql|Excel|Json|Web|File|Text|Number|Date|DateTime|List|Record|Value|Folder|Lakehouse|PowerPlatform)\.[A-Z]\w*|#"[^"]+"/.test(c);
  const dax = /\b(CALCULATE|SUMX|AVERAGEX|COUNTROWS|DISTINCTCOUNT|RELATED|RELATEDTABLE|USERELATIONSHIP|CROSSFILTER|REMOVEFILTERS|TOTALYTD|SAMEPERIODLASTYEAR|DATEADD|PARALLELPERIOD|DIVIDE|SELECTEDVALUE|ALLEXCEPT|FILTER)\s*\(/.test(c) && /^\s*[\w ]+(\[[^\]]+\])?\s*:?=\s*$|^\s*[\w ]+(\[[^\]]+\])?\s*:?=\s*\S/m.test(c) && !/\bSELECT\b[\s\S]*\bFROM\b/i.test(c);
  return m || dax;
}
