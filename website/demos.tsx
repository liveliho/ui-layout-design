import { useState } from 'react'
import {
  Alert, Avatar, Badge, Button, Card, Checkbox, Dialog, Grid, Inline, Input, Progress, Segmented,
  Select, Slider, Stack, Switch, Tabs, Tooltip,
} from '@liveliho/ui-layout-design'

export function ButtonDemo() {
  const [count, setCount] = useState(0)
  return <Inline gap={12} justify="center">
    <Button onClick={() => setCount(n => n + 1)}>
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
        strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="M8 2v12M2 8h12" /></svg>
      {count ? `已添加 ${count} 项` : '添加项目'}
    </Button>
    <Button variant="secondary" onClick={() => setCount(0)} disabled={count === 0}>重置</Button>
  </Inline>
}

export function GridDemo() {
  const rows = [[16, 8], [8, 8, 8], [6, 6, 6, 6]] as const
  return <Grid gap={8}>
    {rows.flat().map((span, i) =>
      <Grid.Item key={i} span={span}>
        <div style={{borderRadius: 5, background: 'var(--lu-info-bg)', color: 'var(--lu-info)',
          fontSize: 14, fontWeight: 650, lineHeight: '1.65rem', textAlign: 'center'}}>{span}</div>
      </Grid.Item>
    )}
  </Grid>
}

export function SwitchDemo() {
  return <Stack gap={8}>
    <Switch label="自动保存" defaultChecked />
    <Switch label="消息通知" />
  </Stack>
}

export function TabsDemo() {
  const data = [
    {value: 'week', label: '本周', bars: [22, 38, 26, 46, 34, 40, 51]},
    {value: 'month', label: '本月', bars: [42, 26, 50, 31, 43, 36, 56]},
    {value: 'year', label: '全年', bars: [20, 27, 36, 34, 48, 42, 58]},
  ]
  return <Tabs label="访问趋势" items={data.map(d => ({
    ...d, content: <div style={{display: 'flex', alignItems: 'end', height: 58, gap: 8}}
      role="img" aria-label={d.label + '访问量 ' + d.bars.join('、')}>
      {d.bars.map((h, i) => <span key={i} style={{
        height: h, flex: 1, borderRadius: '4px 4px 0 0',
        background: 'var(--lu-brand)', opacity: i === 6 ? 1 : .34,
      }} />)}
    </div>,
  }))} />
}

export function AvatarDemo() {
  return <Inline gap={12} justify="center">
    <Avatar name="林可" size={36} style={{color:'#5c3aa5', background:'#eee6ff'}} />
    <Avatar name="Sam Chen" size={44} />
    <Avatar name="夏禾" size={52} style={{color:'#106249', background:'#c9f1e3'}} />
    <Avatar name="Kai Yu" size={44} style={{color:'#914b14', background:'#ffe7cc'}} />
  </Inline>
}

export function SliderDemo() {
  const [gap, setGap] = useState(24)
  return <Stack gap={8}>
    <Slider label="列间距" min={4} max={48} step={4} value={gap}
      onChange={e => setGap(e.currentTarget.valueAsNumber)} format={n => n + ' px'} />
    <div style={{display: 'flex', gap}} aria-hidden="true">
      {[1, 2, 3].map(i => <span key={i} style={{background:'var(--lu-info-bg)',
        height:32, flex:1, borderRadius:6, border:'1px solid var(--lu-brand)'}} />)}
    </div>
  </Stack>
}

export function InputDemo() {
  const [name, setName] = useState('')
  return <Input label="项目名称" value={name} onChange={e => setName(e.currentTarget.value)}
    placeholder="输入项目名称" error={name.length > 20 ? '名称不能超过 20 个字符' : undefined}
    hint={`${name.length} / 20`} />
}

export function BadgeDemo() {
  return <Inline gap={8} justify="center">
    <Badge tone="success">已完成</Badge>
    <Badge tone="info">进行中</Badge>
    <Badge tone="warning">待审核</Badge>
  </Inline>
}

export function SegmentedDemo() {
  const [density, setDensity] = useState('standard')
  return <Segmented label="列表密度" value={density} onValueChange={setDensity}
    options={[
      {value:'tight', label:'紧凑'},
      {value:'standard', label:'标准'},
      {value:'relaxed', label:'宽松'},
    ]} />
}

export function CardDemo() {
  return <Card inset={16}>
    <Inline gap={12}>
      <Avatar name="Layout UI" />
      <Stack gap={4}>
        <strong style={{fontSize:'1rem'}}>Layout UI</strong>
        <span style={{fontSize:14, color:'var(--lu-muted)'}}>设计系统 · 18 个组件</span>
      </Stack>
    </Inline>
  </Card>
}

export function SelectDemo() {
  return <Select label="对齐方式" defaultValue="start">
    <option value="start">起始对齐</option>
    <option value="center">居中对齐</option>
    <option value="end">末尾对齐</option>
  </Select>
}

export function CheckboxDemo() {
  return <Stack gap={4}>
    <Checkbox label="导出组件样式" defaultChecked />
    <Checkbox label="包含设计令牌" />
  </Stack>
}

export function ProgressDemo() {
  const [done, setDone] = useState(12)
  return <Stack gap={12}>
    <Progress label="组件检查" value={done} max={18} />
    <Button variant="secondary" size="sm" onClick={() => setDone(n => n === 18 ? 0 : n + 1)}>
      {done === 18 ? '重新开始' : `检查下一项（${done}/18）`}
    </Button>
  </Stack>
}

export function DialogDemo() {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [draft, setDraft] = useState('')
  return <>
    <Button variant="secondary" onClick={() => {setDraft(value); setOpen(true)}}>
      {value || '编辑项目名称'}
    </Button>
    <Dialog open={open} onClose={() => setOpen(false)} title="编辑项目">
      <Stack>
        <Input label="项目名称" maxLength={20} value={draft}
          placeholder="输入项目名称" onChange={e => setDraft(e.currentTarget.value)} />
        <Inline justify="end">
          <Button variant="secondary" onClick={() => setOpen(false)}>取消</Button>
          <Button disabled={!draft.trim()} onClick={() => {setValue(draft.trim()); setOpen(false)}}>保存</Button>
        </Inline>
      </Stack>
    </Dialog>
  </>
}

export function AlertDemo() {
  return <Alert tone="success">
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="10" r="8" /><path d="m6 10 3 3 5-6" />
    </svg>
    所有更改已自动保存
  </Alert>
}

export function StackDemo() {
  return <Stack gap={12}>
    {['页眉', '内容区', '页脚'].map(label => <div key={label}
      style={{lineHeight:'1.625rem', fontSize:14, color:'var(--lu-info)', paddingInline:12,
        background:'var(--lu-info-bg)', borderRadius:5}}>{label}</div>)}
  </Stack>
}

export function InlineDemo() {
  return <Inline gap={8} justify="center">
    {['布局', '间距', '交互'].map(text => <Badge key={text} tone="info">{text}</Badge>)}
    <Badge>React</Badge>
  </Inline>
}

export function TooltipDemo() {
  return <Inline justify="center">
    <span style={{fontSize:15}}>容器宽度</span>
    <Tooltip label="解释容器宽度" content="扣除常驻侧栏后，内容实际可用的宽度。">
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none">
        <circle cx="10" cy="10" r="8" /><path d="M10 9v5M10 6.3v.1"/>
      </svg>
    </Tooltip>
  </Inline>
}
