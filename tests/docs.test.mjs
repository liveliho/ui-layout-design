import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import ts from 'typescript'

const read = name => readFileSync(name, 'utf8')
const { examples, aliases } = JSON.parse(read('website/data.generated.json'))
const pkg = JSON.parse(read('package.json'))

test('each copied TSX example and README starter works in its own module', () => {
  const files = new Map(examples.map(({ name, source }) => [resolve('snippet-' + name + '.tsx'), source]))
  const snippet = read('README.md').split('```tsx\n')[1].split('```')[0]
  files.set(resolve('readme-example.tsx'), snippet)
  const options = {
    target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler, jsx: ts.JsxEmit.ReactJSX,
    noEmit: true, noUnusedLocals: true, strict: true, skipLibCheck: true,
  }
  const host = ts.createCompilerHost(options)
  const { readFile, fileExists } = host
  host.fileExists = name => files.has(name) || fileExists(name)
  host.readFile = name => files.get(name) ?? readFile(name)
  const program = ts.createProgram([...files.keys()],options,host)
  const diagnostics = ts.getPreEmitDiagnostics(program)
  assert.equal(diagnostics.length, 0, ts.formatDiagnostics(diagnostics, host))
})
test('the gallery documents all 44 source tokens, valid properties and category names', () => {
  const tokens = aliases.flatMap(row => row.slice(1)).filter(key => key !== '—')
  assert.equal(tokens.length,44)
  for (const {props,group} of examples) {
    assert.ok(['布局','基础','表单','导航','反馈'].includes(group))
    props.forEach(prop => assert.match(prop,/^.+ · .+$/))
  }
})
test('the site uses local scripts, styles, font, illustration and a versioned Skill download', () => {
  const html = read('site-dist/index.html')
  assert.doesNotMatch(html, /\{\{version\}\}/)
  assert.doesNotMatch(html, /<(?:script|link [^>]*rel="stylesheet")[^>]+(?:src|href)="https?:/)
  assert.ok(html.includes('href="' + pkg.homepage + '"'))
  for (const f of ['app.js','app.css','manrope.woff2','notices.txt','ruler.svg','layout-ui.png',
    'layout-lab.html','downloads/ui-layout-design-v' + pkg.version + '.zip']) {
    assert.ok(existsSync('site-dist/' + f), f)
  }
})
