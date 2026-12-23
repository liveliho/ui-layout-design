import ts from 'typescript'
import { readFileSync, writeFileSync } from 'node:fs'

const read = path => readFileSync(path, 'utf8')
const meta = JSON.parse(read('website/catalog.json'))
const src = ts.createSourceFile('demos.tsx', read('website/demos.tsx'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
const named = new Map()
for (const node of src.statements) {
  if (!ts.isImportDeclaration(node)) continue
  for (const el of node.importClause.namedBindings.elements) named.set(el.name.text, node.moduleSpecifier.text)
}
const examples = src.statements.filter(ts.isFunctionDeclaration).map(node => {
  const name = node.name.text.replace(/Demo$/, '')
  const [title, group, guidance, props] = meta[name]
  const imports = new Map()
  function collect(n) {
    if (ts.isIdentifier(n) && named.has(n.text)) {
      const dep = named.get(n.text)
      if (!imports.has(dep)) imports.set(dep, new Set())
      imports.get(dep).add(n.text)
    }
    ts.forEachChild(n, collect)
  }
  collect(node)
  const header = Array.from(imports, ([dep, names]) => `import { ${[...names].sort().join(', ')} } from '${dep}'`)
  header.push("import '@liveliho/ui-layout-design/styles.css'")
  const source = header.join('\n') + '\n\n' + node.getText(src) + '\n'
  return {name, title, group, guidance, props, source}
})
if (examples.length !== Object.keys(meta).length) throw Error('Catalog does not match demos')
const aliases = read('references/systems.md').split('\n').filter(row => /^\| \d+ \|/.test(row))
  .map(row => row.split('|').slice(1,-1).map(s => s.replace(/`/g, '').trim()))
if (aliases.length !== 21) throw Error('Unexpected spacing matrix')
writeFileSync('website/data.generated.json', JSON.stringify({examples, aliases}, null, 2) + '\n')
console.log('Built', examples.length, 'copyable TSX demos and', aliases.length, 'spacing rows')
