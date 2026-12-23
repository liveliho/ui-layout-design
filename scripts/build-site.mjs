import { build } from 'esbuild'
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'

const read = file => readFile(file,'utf8')
const {version} = JSON.parse(await read('package.json'))
await mkdir('site-dist/downloads',{recursive:true})
const inputs = ['react','react-dom','scheduler','lucide-react','@fontsource-variable/manrope']
const notices = await Promise.all(inputs.map(async name =>
  name + '\n\n' + (await read('node_modules/' + name + '/LICENSE')).trim()
))
await Promise.all([
  build({
    entryPoints: ['website/main.tsx'], bundle: true, minify: true, format: 'iife',
    target: ['es2020','chrome105','safari16','firefox110'], jsx: 'automatic',
    external: ['./manrope.woff2'], legalComments: 'none', charset: 'utf8',
    define: { 'process.env.NODE_ENV': '"production"' }, outfile: 'site-dist/app.js',
  }),
  copyFile('docs/layout-ui.png','site-dist/layout-ui.png'),
  copyFile('assets/ruler.svg','site-dist/ruler.svg'),
  copyFile('assets/layout-lab.html','site-dist/layout-lab.html'),
  copyFile('node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2','site-dist/manrope.woff2'),
  writeFile('site-dist/notices.txt',notices.join('\n\n====================\n\n') + '\n'),
  writeFile('site-dist/index.html',(await read('website/index.html')).replaceAll('{{version}}','v'+version)),
])
execFileSync('python3',['scripts/archive.py','skill',`site-dist/downloads/ui-layout-design-v${version}.zip`])
console.log('Built Layout UI site and offline Skill')
