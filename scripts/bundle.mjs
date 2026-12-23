import { execFileSync } from 'node:child_process'
import { chmod, copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { tmpdir } from 'node:os'
import { join, dirname, resolve } from 'node:path'

const {version} = JSON.parse(await readFile('package.json','utf8'))
const skill = `ui-layout-design-v${version}.zip`
const site = `ui-layout-design-site-v${version}.zip`
const dest = resolve('artifacts')
await mkdir(dest, {recursive:true})
await copyFile(join('site-dist/downloads',skill), join(dest,skill))
execFileSync('python3',['scripts/archive.py','site',join(dest,site)])

// Stage only the runtime, documentation and Skill files. Different build machines
// use different umasks. Normalize the packaged modes without touching the checkout.
const stage = await mkdtemp(join(tmpdir(),'layout-ui-pack-'))
const files = [
  'package.json','SKILL.md','agents/openai.yaml','assets/ruler.svg',
  'assets/layout.css','assets/layout-lab.html','references/recipes.md','references/systems.md',
  ...['index.cjs','index.d.cts','index.d.ts','index.js','styles.css'].map(f => 'dist/' + f),
]
let tarball
try {
  const readme = (await readFile('README.md','utf8')).replaceAll('](docs/',
    `](https://raw.githubusercontent.com/liveliho/ui-layout-design/v${version}/docs/`)
  await writeFile(join(stage,'README.md'),readme)
  await chmod(join(stage,'README.md'),0o644)
  await Promise.all(files.map(async f => {
    const out = join(stage,f)
    await mkdir(dirname(out),{recursive:true})
    await copyFile(f,out)
    await chmod(out,0o644)
  }))
  const [pkg] = JSON.parse(execFileSync('npm',['pack','--ignore-scripts','--pack-destination',dest,'--json'],
    {cwd:stage, encoding:'utf8'}))
  tarball = pkg.filename
  const included = new Set(pkg.files.map(f => f.path))
  if (included.size !== files.length+1 || [...files,'README.md'].some(f => !included.has(f))) {
    throw Error('Unexpected contents in the npm package')
  }
} finally {
  await rm(stage,{recursive:true,force:true})
}
const names = [tarball,skill,site]
const sums = await Promise.all(names.map(async name =>
  createHash('sha256').update(await readFile(join(dest,name))).digest('hex') + '  ' + name
))
await writeFile(join(dest,'SHA256SUMS'),sums.join('\n')+'\n')
console.log(sums.join('\n'))
