import test from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { createElement as h } from 'react'
import { renderToStaticMarkup as render } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import * as ui from '@liveliho/ui-layout-design'
const require = createRequire(import.meta.url)
const lib = require('@liveliho/ui-layout-design')
const components = ['Alert','Avatar','Badge','Button','Card','Checkbox','Dialog','Grid','Inline','Input','Progress','Segmented','Select','Slider','Stack','Switch','Tabs','Tooltip']
const noop = () => {}
const fields = {
  Avatar: {name: 'Sky Lin'}, Checkbox: {label: '同意'}, Dialog: {open: false, title: '编辑', onClose: noop},
  Input: {label: '邮箱'}, Progress: {label: '传输', value: 33}, Select: {label: '地区'},
  Segmented: {label: '视图', value: 'a', options: [{value: 'a', label: '概览'}], onValueChange: noop},
  Slider: {label: '间距', value: 12, onChange: noop}, Switch: {label: '同步'},
  Tabs: {label: '页面', items: [{label: '文档', value: 'a', content: '说明'}]},
  Tooltip: {label: '信息', content: '详情', children: '?'},
}

test('ESM, CJS and CSS exports agree', () => {
  const expected = [...components, 'spacing']
  assert.deepEqual(Object.keys(ui).sort(), expected)
  assert.deepEqual(Object.keys(lib).sort(), expected)
  const css = readFileSync(require.resolve('@liveliho/ui-layout-design/styles.css'), 'utf8')
  for (const n of ui.spacing) assert.ok(css.includes('--lu-space-' + n + ':'))
  assert.match(css, /@container lu-grid \(min-width: 61rem\)/)
  assert.match(css, /prefers-reduced-motion/)
})
test('all 18 components render on the server', () => {
  for (const name of components) {
    assert.ok(render(h(ui[name], fields[name] || {})), name)
    assert.equal(render(h(ui[name], fields[name] || {})), render(h(lib[name], fields[name] || {})), name)
  }
})
test('responsive spans, explicit zero gap and logical order', () => {
  const result = render(h(ui.Grid, {gap: 0}, h(ui.Grid.Item, {span: [24,12,8]}, 'A'), h(ui.Grid.Item,{span:8},'B')))
  assert.match(result,/--lu-gutter:var\(--lu-space-0, 0rem\)/)
  assert.match(result,/--lu-s:24;--lu-m:12;--lu-l:8/)
  assert.ok(result.indexOf('>A<') < result.indexOf('>B<'))
})
test('labels, external descriptions and error messages are preserved', () => {
  const result = render(h(ui.Input, {id:'email',label:'邮箱',error:'请检查输入', 'aria-describedby':'external'}))
  assert.match(result,/for="email"/)
  assert.match(result,/aria-invalid="true"/)
  assert.match(result,/aria-describedby="external email-hint"/)
  assert.match(result,/id="email-hint"/)
  assert.match(result,/role="alert"/)
  assert.match(render(h(ui.Switch, {label:'同步'})), /role="switch"/)
})
test('buttons do not submit by accident, hits while loading are prevented', () => {
  assert.match(render(h(ui.Button)), /type="button"/)
  assert.match(render(h(ui.Button, {loading:true})),/disabled=""/)
  assert.match(render(h(ui.Button, {type:'submit'})), /type="submit"/)
})
test('progress and slider values are clamped', () => {
  assert.match(render(h(ui.Progress, {label:'状态',value:200})), /value="100"/)
  assert.match(render(h(ui.Slider, {label:'大小', min:2, max:9, value:-100, onChange: noop})), /value="2"/)
  assert.doesNotMatch(render(h(ui.Slider, {label:'大小', min:2, max:2, value:2, onChange: noop})), /NaN|Infinity/)
})
test('tabs skip disabled entries and preserve content nodes across switching', () => {
  const items=[{label:'A',value:'a',content:'alpha', disabled:true},{label:'B',value:'b',content:'beta'}]
  const markup=render(h(ui.Tabs,{label:'列表',items}))
  assert.match(markup,/aria-selected="true"[^>]*>B</)
  assert.match(markup,/alpha/)
  assert.match(markup,/beta/)
})
test('every example uses built exports and component titles', async () => {
  const {examples} = JSON.parse(readFileSync('website/data.generated.json', 'utf8'))
  assert.deepEqual(examples.map(i => i.name).sort(), components)
  for (const demo of examples) {
    assert.ok(demo.source.includes(demo.name))
    assert.ok(demo.source.includes('@liveliho/ui-layout-design'))
    assert.ok(demo.title && demo.guidance && demo.props.length)
  }
})
