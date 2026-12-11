// Prism's language files register themselves on a global `Prism`. Some server bundles don't
// expose the one prismjs creates, so set it explicitly; import this before any language file.
import Prism from "prismjs";

(globalThis as unknown as { Prism: typeof Prism }).Prism = Prism;

export default Prism;
