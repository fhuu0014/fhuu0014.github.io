import { mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync, unlinkSync } from 'node:fs'
import { dirname, join } from 'node:path'

const manifest = 'generated-files.json'
const files = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => join(entry.parentPath, entry.name).replaceAll('\\', '/').slice('dist/'.length))
  .sort()
if (!files.includes('index.html') || !files.includes('.nojekyll')) throw Error('Build the site first')
const previous = existsSync(manifest) ? JSON.parse(readFileSync(manifest, 'utf8')) : []
for (const file of files) {
  mkdirSync(dirname(file), {recursive:true})
  writeFileSync(file, readFileSync(join('dist',file)))
}
for (const file of previous) {
  if (!files.includes(file) && /^(assets\/[\w.-]+\.[\w]+|notes\/[\w-]+\/index\.html)$/.test(file) && existsSync(file)) unlinkSync(file)
}
writeFileSync(manifest, JSON.stringify(files, null, 2) + '\n')
