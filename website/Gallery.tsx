import { useEffect, useRef, useState, type ComponentType } from 'react'
import { BookOpen, Check, CodeXml, Search, Settings2, SquareTerminal, X } from 'lucide-react'
import { Button, Dialog, Inline, Segmented, type Density } from '@liveliho/ui-layout-design'
import { Anatomy } from './Anatomy'
import { Snippet, version, release } from './common'
import { examples } from './data.generated.json'
import * as demos from './demos'

const groups = ['全部', '基础', '布局', '表单', '导航', '反馈']
const previews: Record<string, ComponentType> = demos
type Example = typeof examples[number]

function ComponentDialog({demo, onClose, density}: {demo: Example, onClose: () => void, density: Density}) {
  const Demo = previews[demo.name + 'Demo']
  const [tab, setTab] = useState('source')
  return <Dialog open onClose={onClose} className="component-dialog"
    title={<>{demo.title} <span className="modal-name">{demo.name}</span></>}>
    <div className="stage modal-stage" data-lu-density={density}>
      <div className={'demo demo-' + demo.name}><Demo/></div>
    </div>
    <p className="component-note">{demo.guidance}</p>
    <Segmented label="查看组件文档" value={tab} onValueChange={setTab} options={[
      {value:'source',label:'示例代码'}, {value:'props',label:'属性说明'},
    ]}/>
    {tab === 'source' ? <Snippet code={demo.source}/> :
      <dl className="prop-list">
        {demo.props.map(item => {
          const [k, v] = item.split(' · ')
          return <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        })}
      </dl>}
  </Dialog>
}

function DensityMenu({value, setValue}: {value: Density, setValue: (v: Density) => void}) {
  const [open, setOpen] = useState(false)
  const host = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (!host.current?.contains(e.target as Node)) setOpen(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {setOpen(false); trigger.current?.focus()}
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
      document.removeEventListener('keydown', escape)
    }
  }, [open])
  return <div ref={host} className="density-menu">
    <button type="button" className="icon-button density-button" ref={trigger}
      aria-label={'预览密度，当前' + (value === 'compact' ? '紧凑' : '舒适')}
      title="预览密度" aria-expanded={open} onClick={() => setOpen(!open)}>
      <Settings2 size={19}/>
    </button>
    {open && <div className="density-popup">
      <p>预览密度</p>
      {(['comfortable','compact'] as const).map(mode =>
        <button type="button" key={mode} aria-pressed={value === mode}
          onClick={() => {setValue(mode); setOpen(false); trigger.current?.focus()}}>
          {mode === 'compact' ? '紧凑' : '舒适'} {mode===value && <Check size={16}/>}
        </button>)}
    </div>}
  </div>
}

export function Gallery({install}: {install: () => void}) {
  const [group, setGroup] = useState(groups[0])
  const [query, setQuery] = useState('')
  const [demo, setDemo] = useState<Example | null>(null)
  const [density, setDensity] = useState<Density>('comfortable')
  const search = useRef<HTMLInputElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const text = query.trim().toLowerCase()
  const filtered = examples.filter(x => (x.group === group || group === '全部') &&
    [x.name, x.group, x.title].some(t => t.toLowerCase().includes(text)))
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (document.querySelector('dialog[open]') || (e.target as HTMLElement).closest('input, textarea, select, [contenteditable]')) return
      if (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault()
        search.current?.focus()
      }
    }
    document.addEventListener('keydown', shortcut)
    return () => document.removeEventListener('keydown', shortcut)
  }, [])
  const reset = () => {setQuery(''); setGroup(groups[0]); search.current?.focus()}
  return <>
    <section className="hero">
      <div className="wrap hero-layout">
        <div className="hero-text">
          <a className="version" href={release} target="_blank" rel="noreferrer">
            <span>{version}</span> React + TypeScript
          </a>
          <h1>布局与间距组件库</h1>
          <p>用设计 Skill 按六套指南检查布局与间距，<br className="wide-break"/>也可以直接试用、复制这 18 个 React 组件。</p>
          <Inline gap={12} className="hero-actions">
            <Button onClick={install}><SquareTerminal size={18}/>安装 Skill</Button>
            <a href="#guide/react" className="lu-btn lu-btn-secondary"><BookOpen size={18}/>使用组件</a>
          </Inline>
        </div>
        <div className="hero-art"><Anatomy/></div>
      </div>
    </section>
    <section className="wrap library" aria-label="交互组件示例">
      <div className="filters">
        <div className="filter-group" role="group" aria-label="筛选组件">
          {groups.map((item, index) => <button type="button" key={item} aria-pressed={group === item}
            onClick={() => setGroup(item)}>{item}{!index && <span>{examples.length}</span>}</button>)}
        </div>
        <div className="find">
          <label className="search">
            <Search aria-hidden="true" size={18}/>
            <input type="search" ref={search} placeholder="搜索组件" aria-label="搜索组件" autoComplete="off"
              value={query} onChange={e => setQuery(e.currentTarget.value)}
              onKeyDown={e => {if (e.key==='Escape') {setQuery(''); search.current?.blur()}}}/>
            {!query && <kbd aria-hidden="true">/</kbd>}
          </label>
          {query && <button type="button" className="clear icon-button" aria-label="清空搜索"
            onClick={() => {setQuery(''); search.current?.focus()}}><X size={16}/></button>}
          <DensityMenu value={density} setValue={setDensity}/>
        </div>
      </div>
      <span role="status" className="sr-only">共 {filtered.length} 个组件</span>
      <div className="catalog" data-lu-density={density}>
        {examples.map(item => {
          const Demo = previews[item.name + 'Demo']
          return <article className="example" key={item.name} hidden={!filtered.includes(item)}>
            <div className="example-top">
              <h2>{item.title} <span>{item.name}</span></h2>
              <button type="button" className="icon-button code-button" aria-haspopup="dialog"
                title="查看示例代码" aria-label={'查看' + item.title + '代码和属性'}
                onClick={e => {trigger.current = e.currentTarget; setDemo(item)}}>
                <CodeXml size={19} strokeWidth={1.85}/>
              </button>
            </div>
            <div className="stage"><div className={'demo demo-' + item.name}><Demo/></div></div>
          </article>
        })}
      </div>
      {filtered.length === 0 && <div className="empty">
        <Search size={28}/><h2>未找到匹配的组件</h2>
        <p>可以换一个中文或英文名称，或清除当前筛选。</p>
        <Button variant="secondary" onClick={reset}>显示全部组件</Button>
      </div>}
    </section>
    {demo && <ComponentDialog demo={demo} density={density}
      onClose={() => {setDemo(null); requestAnimationFrame(() => trigger.current?.focus())}}/>}
  </>
}
