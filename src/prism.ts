// Prism's language files (prismjs/components/*) expect a global `Prism`, which the library only sets up by itself
// when loaded as a plain script. Import Prism from here, before any language file, so the built widgets work.
import Prism from 'prismjs'

;(globalThis as { Prism?: typeof Prism }).Prism = Prism
export default Prism
