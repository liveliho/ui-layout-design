import { useEffect, useRef, useState } from 'react'
import { AppWindow, Blocks, Grid2X2, Layers, MoveHorizontal, PanelLeft, Ruler } from 'lucide-react'
import { Button, Card, Grid, Inline, Segmented, Slider, Stack, Switch, spacing, type Density } from '@liveliho/ui-layout-design'
import { aliases } from './data.generated.json'
import { CopyAction, PageTitle, Snippet, repo } from './common'

const systems = [
  {name:'Apple HIG', title:'安全区与动态字体', detail:'为系统遮挡和文字放大留出空间。让一行放不下的操作可以自然堆叠。', icon:AppWindow, url:'https://developer.apple.com/design/human-interface-guidelines/layout'},
  {name:'Material Design 3', title:'窗口与窗格', detail:'根据应用窗口决定列表和详情是否并排。变窄后保留正在查看的内容。', icon:PanelLeft, url:'https://m3.material.io/foundations/layout/layout-overview/adaptive-design'},
  {name:'Microsoft Fluent 2', title:'4px 基础单位', detail:'从可见图形与文字的关系出发。图标自带留白时可用 2、6、10px 微调。', icon:Ruler, url:'https://fluent2.microsoft.design/layout'},
  {name:'IBM Carbon', title:'组件留白与档位', detail:'组件决定自己的内边距，兄弟元素之间的间距交给父级布局控制。', icon:Layers, url:'https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview'},
  {name:'Atlassian Design', title:'语义与密度', detail:'同一个数值可以对应不同用途。改变密度时，针对用途重新分配间距。', icon:Blocks, url:'https://atlassian.design/foundations/spacing/'},
  {name:'Ant Design', title:'24 栏栅格', detail:'给主内容和操作区分配跨度后，逐列量取净宽，检查按钮是否放得下。', icon:Grid2X2, url:'https://ant.design/components/grid-cn/'},
]
function SystemList({columns, gap, inset, guides = false}: {
  columns?: number, gap?: 12|16|24, inset?: 12|16|24, guides?: boolean
}) {
  const span = !columns ? [24,12,8] as const : columns === 1 ? 24 : columns === 2 ? 12 : 8
  return <Grid gap={gap}>
    {systems.map(({url, name, title, detail, icon: Icon}, i) =>
      <Grid.Item key={name} span={span}>
        <a className="system-link" href={url} target="_blank" rel="noreferrer">
          <Card className={'system system-' + i} inset={inset}>
            <Stack gap={12}>
              <Inline justify="space-between">
                <span className="system-icon"><Icon size={21} strokeWidth={1.8}/></span>
                {guides && <span className="col-label">{String(span)} / 24</span>}
              </Inline>
              <Stack gap={4}><strong>{name}</strong><span>{title}</span></Stack>
              <p>{detail}</p>
            </Stack>
          </Card>
        </a>
      </Grid.Item>
    )}
  </Grid>
}

export function Lab() {
  const [fixed, setFixed] = useState<number | null>(null)
  const [measured, setMeasured] = useState(0)
  const [rem, setRem] = useState(16)
  const [density, setDensity] = useState<Density>('comfortable')
  const [guides, setGuides] = useState(true)
  const board = useRef<HTMLDivElement>(null)
  const area = useRef<HTMLDivElement>(null)
  const [over, setOver] = useState(false)
  useEffect(() => {
    const observe = () => {
      if (!area.current || !board.current) return
      const value = board.current.getBoundingClientRect().width
      setMeasured(value)
      setOver(value > area.current.clientWidth + 1)
      setRem(parseFloat(getComputedStyle(document.documentElement).fontSize))
    }
    const ob = new ResizeObserver(observe)
    ob.observe(board.current!)
    ob.observe(area.current!)
    ob.observe(document.documentElement)
    window.addEventListener('resize', observe)
    observe()
    return () => {ob.disconnect(); window.removeEventListener('resize', observe)}
  }, [])
  const columns = measured >= 61 * rem ? 3 : measured >= 40 * rem ? 2 : 1
  const edge = [0,1,1.5,2][columns] * rem
  const gap = density === 'compact' ? columns === 3 ? 16 : 12 : columns === 3 ? 24 : 16
  const gutter = gap / 16 * rem
  const width = Math.max(0, measured - 2 * edge - (columns - 1) * gutter) / columns
  const change = (w: number | null) => {
    setFixed(w)
    if (w === null && area.current) area.current.scrollLeft = 0
  }
  const round = (n:number) => Math.round(n * 100) / 100
  return <div className="wrap subpage">
    <PageTitle title="布局实验室">拖动容器宽度，观察六个内容块如何重排。试着让窗口保持不动，只改变工作区。</PageTitle>
    <div className="lab-controls">
      <Slider label="容器宽度" value={fixed ?? Math.round(measured)} min={Math.min(280,Math.floor(measured))}
        max={1280} onChange={e => change(e.currentTarget.valueAsNumber)} format={n => n + ' px'}/>
      <Button size="sm" variant="secondary" onClick={() => change(null)} aria-pressed={fixed===null}>
        <MoveHorizontal size={17}/>适配
      </Button>
      <Segmented label="间距密度" value={density} onValueChange={setDensity} options={[
        {value:'comfortable',label:'舒适'},{value:'compact',label:'紧凑'},
      ]}/>
      <Switch label="显示标注" checked={guides} onChange={e => setGuides(e.currentTarget.checked)}/>
    </div>
    <div className="lab-measure" role="status"><strong>{columns} 栏</strong>
      <span>边距 {round(edge)} px</span><span>{columns === 1 ? '行' : '栏'}间距 {round(gutter)} px</span>
      <span>每栏 {round(width)} px</span>
    </div>
    {over && <p className="notice">模拟宽度超过当前工作区，可在预览内横向滚动，或点击“适配”恢复。</p>}
    <div className="lab-surface">
      <div ref={area} tabIndex={over ? 0 : undefined} className="lab-area" role="region" aria-label="布局预览">
        <div ref={board} className={'lab-board' + (guides ? ' with-guides' : '')} style={{width:fixed ?? '100%',padding:edge}}
          data-lu-density={density}>
          {guides && <div className="dimensions" aria-hidden="true" style={{gap:gutter,marginBottom:gutter}}>
            {Array.from({length:columns},(_,i) => <div key={i}><span>{round(width)} px</span></div>)}
          </div>}
          <SystemList columns={columns} gap={gap} inset={gap} guides={guides}/>
        </div>
      </div>
    </div>
    <div className="lab-math">
      <h2>什么时候可以多放一栏？</h2>
      <p>本例每项并排时至少需要 18rem。以舒适模式和 16px 根字号计算，双栏需要 640px，三栏需要 976px。紧凑模式保留切换点，缩小组间和组件内部的留白。</p>
      <Snippet caption="当前列宽计算" code={`(${round(measured)} − 2 × ${round(edge)} − ${columns - 1} × ${round(gutter)}) ÷ ${columns} ≈ ${round(width)} px`}/>
      <a className="text-link" href="./layout-lab.html" target="_blank" rel="noreferrer"><Ruler size={18}/>打开原版布局标尺并复制 CSS</a>
    </div>
  </div>
}

export function Foundations() {
  const [tab, setTab] = useState('tokens')
  return <div className="wrap subpage">
    <PageTitle title="设计规范">从内容的关系决定间距，用同一套名称连接设计稿和代码。</PageTitle>
    <Segmented label="规范目录" value={tab} onValueChange={setTab} options={[
      {value:'tokens',label:'间距令牌'}, {value:'systems',label:'六套指南'},
    ]}/>
    {tab === 'systems' ? <div className="system-index"><SystemList gap={24} inset={24}/>
      <a className="text-link" href={repo+'/blob/main/references/systems.md'} target="_blank" rel="noreferrer">
        <Layers size={17}/>查看平台差异与适用边界
      </a></div> :
      <div className="token-guide">
        <h2>从 0 到 64px</h2>
        <p>Layout UI 提供 12 个间距值，点击复制图标即可取得对应的 CSS 变量。使用时先确定用途，再选择合适的档位。</p>
        <div className="token-scale">{spacing.map(n =>
          <div className="token" key={n}>
            <div className="token-visual"><i style={{height:n}}/></div>
            <span>{n} px</span>
            <CopyAction text={`var(--lu-space-${n})`} title={`复制 ${n}px 变量`} small/>
          </div>)}
        </div>
        <h2>跨体系间距对照</h2>
        <p>以下 44 个令牌按参考尺寸排列。横向数值相同，实际用途仍需根据原项目确认。短横线表示该体系的公开间距表中没有这一档。</p>
        <div className="table-wrap" role="region" aria-label="间距令牌对照，窄屏可横向滚动" tabIndex={0}>
          <table><thead><tr>{['CSS px','Fluent 2','IBM Carbon','Atlassian'].map(s => <th key={s} scope="col">{s}</th>)}</tr></thead>
            <tbody>{aliases.map(([n,...names]) => <tr key={n}>
              <th scope="row">{n}</th>{names.map((name,i) => <td key={i}>
                {name === '—' ? name : <span className="token-alias"><code>{name}</code>
                  <CopyAction title={'复制 ' + name} text={name} small/></span>}
              </td>)}</tr>)}</tbody></table>
        </div>
      </div>}
  </div>
}
