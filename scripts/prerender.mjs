// Writes the rendered app into dist/index.html so content does not depend on JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'

const page = new URL('../dist/index.html', import.meta.url)
const serverBuild = new URL('../dist-ssr/', import.meta.url)
const PLACEHOLDER = '<!--app-html-->'

const { render } = await import(new URL('entry-server.js', serverBuild).href)
const template = await readFile(page, 'utf8')
if (!template.includes(PLACEHOLDER)) throw new Error(`dist/index.html has no ${PLACEHOLDER} placeholder`)

// A replacer function, so `$` in the markup is not read as a replacement pattern.
await writeFile(page, template.replace(PLACEHOLDER, () => render()))
await rm(serverBuild, { recursive: true })
console.log('Prerendered dist/index.html')
