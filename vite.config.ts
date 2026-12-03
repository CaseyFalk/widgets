import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { extname, resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import Prism from 'prismjs'
import 'prismjs/components/prism-jsx.js'
import 'prismjs/components/prism-c.js'
import 'prismjs/components/prism-cpp.js'
import 'prismjs/components/prism-armasm.js'
import { render } from 'svelte/server'
import { build, defineConfig } from 'vite'

const POST = 'blog-post.txt' // the draft editor.html edits, as WordPress text-editor markup
const BUILT = resolve('dist')
const GRAMMARS: Record<string, string> = { '.jsx': 'jsx', '.js': 'javascript', '.cc': 'cpp', '.s': 'armasm' }
// The widgets that are mostly text, and can be drawn without knowing their size: page -> the entry that starts it.
const PRERENDERED: Record<string, string> = {
  conversation: 'src/conversation.ts',
  'conversation-sandwich': 'src/conversationSandwich.ts',
  'conversation-people': 'src/conversationPeople.ts',
  'conversation-people-sandwich': 'src/conversationPeopleSandwich.ts',
  ingredients: 'src/ingredients.ts',
  'prompt-errors': 'src/promptErrors.ts',
  peek: 'src/peek.ts',
}
const TYPES: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.txt': 'text/plain' }

export default defineConfig({
  base: './', // relative asset paths so it works under a GitHub Pages /repo/ subpath
  plugins: [
    svelte(),
    {
      // `import html from './file.jsx?highlight'` gives the file's code as syntax-highlighted HTML, its language
      // chosen by its extension. Done here, while building, so the languages widget doesn't ship a highlighter or
      // run one. Not used for the slider's code (App.svelte): its eight long files are several times bigger as HTML
      // than as text plus the highlighter, and only one is shown at a time.
      name: 'highlight',
      enforce: 'pre',
      load(id) {
        if (!id.endsWith('?highlight')) return
        const file = id.slice(0, -'?highlight'.length)
        const grammar = GRAMMARS[extname(file)]
        this.addWatchFile(file)
        return `export default ${JSON.stringify(Prism.highlight(readFileSync(file, 'utf8').trimEnd(), Prism.languages[grammar], grammar))}`
      },
    },
    {
      // Those widgets' pages are built with the widget already in them as HTML, so it shows before any script has
      // loaded; the script then takes over what is there (see src/start.ts). After each build the same entries are
      // built again for Node, run, and what they draw is written into their pages.
      name: 'prerender',
      apply: 'build',
      async writeBundle(options) {
        const outDir = resolve('node_modules/.prerender')
        await build({
          configFile: false,
          logLevel: 'warn',
          // Never Svelte's dev output, which the editor's dev server would otherwise get here: Node runs the result
          // with Svelte's production code, and the two don't go together.
          plugins: [svelte({ compilerOptions: { dev: false } })],
          build: { ssr: true, outDir, rollupOptions: { input: PRERENDERED, output: { entryFileNames: '[name].mjs', chunkFileNames: '[name]-[hash].mjs' } } },
        })
        for (const page of Object.keys(PRERENDERED)) {
          const widget = (await import(`${pathToFileURL(resolve(outDir, `${page}.mjs`)).href}?${Date.now()}`)).default // not Node's copy from the last build
          const { body } = render(widget.component, { props: widget.props })
          const file = resolve(options.dir ?? BUILT, `${page}.html`)
          const html = readFileSync(file, 'utf8')
          if (!html.includes('<div id="app"></div>')) throw new Error(`Nowhere to put the widget in ${page}.html`)
          writeFileSync(file, html.replace('<div id="app"></div>', () => `<div id="app">${body}</div>`))
        }
      },
    },
    {
      name: 'blog-post-file', // dev only: lets editor.html load and autosave the draft
      configureServer(server) {
        server.middlewares.use('/__post', (req, res) => {
          if (req.method !== 'POST') return res.end(existsSync(POST) ? readFileSync(POST) : '')
          // Only the editor page itself may write; other sites open in the browser can't.
          if (req.headers['sec-fetch-site'] !== 'same-origin') return res.writeHead(403).end()
          let body = ''
          req.setEncoding('utf8')
          req.on('data', (chunk) => (body += chunk))
          req.on('end', () => {
            writeFileSync(POST, body)
            res.end()
          })
        })
      },
    },
    {
      // Dev only: the editor shows the widgets as built files, the way the blog will serve them, not through the dev
      // server. A built widget's stylesheet is an ordinary linked file, which the browser waits for before drawing;
      // the dev server injects styles by script instead, and with many widgets on one page one would sometimes
      // go missing. So: keep a build going that rebuilds on every change, serve its output at /built/, and tell
      // the editor after each rebuild so it can reload its widgets.
      name: 'built-widgets',
      configureServer(server) {
        void build({ logLevel: 'warn', build: { watch: {} } }).then((watcher) => {
          if (!('on' in watcher)) return
          watcher.on('event', (e) => {
            if (e.code === 'END') server.ws.send({ type: 'custom', event: 'widgets-built' })
            if (e.code === 'ERROR') server.config.logger.error(`Widget build failed: ${e.error.message}`)
          })
          server.httpServer?.once('close', () => void watcher.close())
        })
        server.middlewares.use('/built', (req, res) => {
          const file = resolve(BUILT, '.' + decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname))
          if (file.startsWith(BUILT + sep) && statSync(file, { throwIfNoEntry: false })?.isFile())
            return res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' }).end(readFileSync(file))
          // Not there: most likely mid-rebuild, when the output folder is briefly empty. A page tries again shortly.
          res.writeHead(503, { 'Content-Type': 'text/html' }).end('<meta http-equiv="refresh" content="1" />Building…')
        })
      },
    },
  ],
  build: {
    rollupOptions: {
      input: { main: 'index.html', languages: 'languages.html', conversation: 'conversation.html', conversationSandwich: 'conversation-sandwich.html', conversationPeople: 'conversation-people.html', conversationPeopleSandwich: 'conversation-people-sandwich.html', outcomes: 'outcomes.html', outcomeSingleSandwich: 'outcome-single-sandwich.html', outcomesSandwich: 'outcomes-sandwich.html', outcomeSingle: 'outcome-single.html', promptErrors: 'prompt-errors.html', peek: 'peek.html', blocks: 'blocks.html', sandwich: 'sandwich.html', pbj: 'pbj.html', account: 'account.html', ingredients: 'ingredients.html', pbjExhaustive: 'pbj-exhaustive.html', pbjDetailed: 'pbj-detailed.html', preview: 'preview.html' },
    },
  },
})
