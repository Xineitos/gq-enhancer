// Guesses the language of a lesson code snippet so the lesson page knows whether it can run it in
// the browser. Lessons don't store a language, so this works from the text. It is deliberately
// cautious: anything that looks like Java, C#, TypeScript, SQL, shell, YAML or JSON is "other"
// and stays read-only.

export type RunnableLang = "js" | "jsx" | "html" | "python";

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
  /catch\s*\(\s*[A-Z]\w*\s+\w+\s*\)|^\s*(try|catch.*|finally)\s*$|^\s*\{\s*$/m, // Allman braces / typed catch (C#, Java)
  /\b\w+Async\(|\busing\s+(var\b|\()|\bbuilder\.(Services|Build)|\bapp\.(Use|Map)\w*\(|\b\d+m\b/, // C#
  /^\s*@(model|inject|if|foreach|using|page)\b|\basp-\w+=/m, // Razor
  /\beach \[|\bTable\.\w+\(|^\s*let\s*$/m, // Power Query M
  /^\s*-- |^-+\+-+/m, // SQL comments, text tables
  /\b(protected|private|public)\s+(final\s+)?[A-Z]\w*\s+\w+\s*;|\b[A-Z]\w+\s+\w+\s*=\s*new\b/, // typed fields / declarations
  /^\s*import\s+[a-z]+\.[\w.]+\s*;?\s*$/m, // Java/Groovy imports
  /\b(prev|vars|props|sampler|ctx|log)\.\w+\(|\bnew File\(/, // JMeter Groovy
];

export function detectLang(code: string): RunnableLang | null {
  const c = code.trim();
  if (!c) return null;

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
      && !/\breturn\s*\(|\bfunction\s+[A-Z]|=>\s*\(/.test(c)) {
    return "html";
  }

  const noComments = c.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
  if (NOT_JS.some((re) => re.test(noComments))) return null;
  // SQL, shell, YAML, JSON, CSS-only
  if (/^\s*(SELECT|INSERT|CREATE|UPDATE|DELETE|WITH|ALTER|EXEC|DECLARE|DROP|MERGE)\b/im.test(c) && !/\b(const|let|function)\b/.test(c)) return null;
  if (/^\s*(\$ |#!|sudo |ls |grep |cd |chmod |aws |az |kubectl |docker |git |npm |npx |mvn |dotnet |curl |pip )/m.test(c)) return null;
  if (/^\s*[\w-]+:\s*$|^\s*- \w+:/m.test(c) && !/[;{}]/.test(c)) return null;
  if (/^\s*[{[]/.test(c) && /"\w+"\s*:/.test(c) && !/=>|function|console\./.test(c)) return null;

  const looksJs = /\b(const|let|var|function|class|await|async|return|new|typeof)\b|=>|console\.\w+\(/.test(c);
  if (!looksJs) return null;

  // JSX: tags used as values inside JS
  if (/(return\s*\(?\s*<[A-Za-z>]|=>\s*\(?\s*<[A-Za-z>]|=\s*<[A-Za-z]|\?\s*<[A-Z]|<\/[a-zA-Z]+>|<[A-Z]\w*[^>]*\/>)/.test(c)
      || /\b(useState|useEffect|useRef|useMemo|useCallback|useContext|useReducer)\b/.test(c)) {
    return "jsx";
  }
  // CSS-in-file without JS keywords was ruled out above; plain JS from here.
  if (/^\s*[.#]?[\w-]+[^{=]*\{\s*$/m.test(c) && /:\s*[^;]+;/.test(c) && !/\b(const|let|function|=>)/.test(c)) return null;
  return "js";
}

export const LANG_LABEL: Record<RunnableLang, string> = {
  js: "JavaScript",
  jsx: "React",
  html: "HTML",
  python: "Python",
};
