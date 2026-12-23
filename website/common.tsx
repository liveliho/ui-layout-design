import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, Copy, Package, SquareTerminal, BookOpen, Box, Github } from 'lucide-react'
import { Button, Dialog, Inline, Segmented } from '@liveliho/ui-layout-design'
import {name as packageName, version as packageVersion} from '../package.json'

export const version = 'v' + packageVersion
export const repo = 'https://github.com/liveliho/ui-layout-design'
export const release = repo + '/releases/tag/' + version
export const skillZip = './downloads/ui-layout-design-' + version + '.zip'
export const artifact = `liveliho-ui-layout-design-${packageVersion}.tgz`
export const packagePage = 'https://github.com/liveliho/ui-layout-design/packages'
const tarUrl = `${repo}/releases/download/${version}/${artifact}`
const project = 'git clone ' + repo + '.git .agents/skills/ui-layout-design'
const personal = 'git clone ' + repo + '.git "$HOME/.agents/skills/ui-layout-design"'
const quickStart = 'npm install ' + tarUrl
const registry = 'npm login --auth-type=legacy --scope=@liveliho --registry=https://npm.pkg.github.com\nnpm install ' + packageName + '@' + packageVersion
const reference = 'import { Grid, Button } from \'@liveliho/ui-layout-design\'\nimport \'@liveliho/ui-layout-design/styles.css\'\n\nexport function Example() {\n  return (\n    <Grid gap={16}>\n      {[1, 2, 3].map(n => (\n        <Grid.Item key={n} span={[24, 12, 8]}>\n          <Button onClick={() => console.log(n)}>项目 {n}</Button>\n        </Grid.Item>\n      ))}\n    </Grid>\n  )\n}'
const prompt = '$ui-layout-design 评审当前页面。保留现有组件和主题，按容器宽度调整栅格与间距，验证 320px 窄屏、侧栏展开和文字放大后的布局。'

export function Mark() {
  return <a className="mark" href="#components" aria-label="Layout UI 组件库首页">
    <img src="./ruler.svg" width="34" height="34" alt="" />
    <span>Layout UI</span>
  </a>
}

export function CopyAction({text, title = '复制', small = false}: {text: string, title?: string, small?: boolean}) {
  const [done, setDone] = useState(false)
  const [fallback, setFallback] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setDone(true)
      clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setDone(false), 2000)
    } catch {
      setFallback(true)
    }
  }
  return <>
    <button type="button" className={'copy-action' + (done ? ' copied' : '')}
      aria-label={done ? '已复制' : title} title={done ? '已复制' : title} onClick={copy}>
      {done ? <Check size={16}/> : <Copy size={16}/>}
      {!small && <span aria-live="polite">{done ? '已复制' : title}</span>}
    </button>
    {fallback && <Dialog open title="手动复制" description="当前浏览器不支持直接写入剪贴板，请复制下方内容。" onClose={() => setFallback(false)}>
      <textarea className="fallback-text" readOnly value={text} aria-label="待复制的内容" autoFocus onFocus={e => e.currentTarget.select()}/>
    </Dialog>}
  </>
}

function highlight(code: string) {
  return code.split(/(\b(?:export|function|const|from|import|return|as|true|false|let)\b|'[^'\n]*'|"[^"\n]*"|\b\d+\b|\b[A-Z][A-Za-z0-9.]+\b)/g)
    .map((part,i) => i % 2 === 0 ? part : <span key={i} className={
      /^['"]/.test(part) ? 'str' : /^\d/.test(part) ? 'num' : /^[A-Z]/.test(part) ? 'tag' : 'kw'
    }>{part}</span>)
}

export function Snippet({code, caption = 'TSX'}: {code: string, caption?: string}) {
  return <div className="snippet">
    <div><span>{caption}</span><CopyAction text={code} title="复制代码"/></div>
    <pre tabIndex={0} aria-label={caption + ' 内容'}><code>{caption === 'TSX' ? highlight(code) : code}</code></pre>
  </div>
}

export function PageTitle({title, children}: {title: string, children: ReactNode}) {
  return <div className="page-title"><h1>{title}</h1><p>{children}</p></div>
}

export function InstallSteps({start = 'Skill'}: {start?: string}) {
  const [mode, setMode] = useState(start)
  const [scope, setScope] = useState('project')
  return <div className="install-steps">
    <Segmented label="选择安装内容" value={mode} onValueChange={setMode}
      options={[{value:'Skill', label:<><SquareTerminal size={17}/>设计 Skill</>},{value:'React',label:<><Box size={17}/>React 组件</>}]}/>
    {mode === 'Skill' ? <div className="prose">
      <h3>安装到 Codex</h3>
      <p>在项目根目录执行下方命令。如需跨项目使用，可选个人目录。</p>
      <div className="choice-row">
        <button type="button" aria-pressed={scope==='project'} onClick={() => setScope('project')}>当前项目</button>
        <button type="button" aria-pressed={scope==='user'} onClick={() => setScope('user')}>个人目录</button>
      </div>
      <Snippet caption={scope === 'project' ? '终端' : 'macOS / Linux'} code={scope === 'project' ? project : personal}/>
      <p>也可以下载 ZIP，将解压后的 <code>ui-layout-design</code> 文件夹放进项目的 <code>.agents/skills/</code> 目录。</p>
      <Inline gap={12}>
        <a href={skillZip} className="text-link" download><Package size={17}/>下载 Skill 压缩包</a>
        <a href={repo + '/blob/main/SKILL.md'} className="text-link" target="_blank" rel="noreferrer"><BookOpen size={17}/>查看 SKILL.md</a>
      </Inline>
      <h3>输入第一条指令</h3>
      <p>在 Codex 里输入 <code>$ui-layout-design</code>，然后描述目标。若列表未刷新，重新打开 Codex。</p>
      <Snippet caption="示例指令" code={prompt}/>
    </div> : <div className="prose">
      <h3>安装 React 组件</h3>
      <p>需要 React 与 React DOM 18.2 及以上的 18.x 版本，或 19.x。以下命令使用公开 Release 的安装包，无需登录 GitHub。</p>
      <Snippet caption="npm" code={quickStart}/>
      <details><summary>通过 GitHub Packages 安装</summary>
        <p>为 <code>@liveliho</code> 配置 npm 源。按 npm 提示在本地终端登录，使用有读取权限的 GitHub 账号与具备 <code>read:packages</code> 权限的令牌。请勿将令牌写入项目。</p>
        <Snippet caption="终端" code={registry}/>
      </details>
      <h3>引入样式和组件</h3>
      <p>全局引入一次样式表。这个例子在容器变宽时，从一栏扩展到两栏、三栏。</p>
      <Snippet code={reference}/>
      <h3>调整主题与密度</h3>
      <p>在任意父节点使用 <code>data-lu-theme="dark"</code> 或 <code>data-lu-density="compact"</code>，即可单独调整该区域。默认是浅色、舒适模式。</p>
    </div>}
  </div>
}

export function Guide({initial}: {initial: string}) {
  return <div className="wrap subpage">
    <PageTitle title="使用指南">让 Codex 评审界面，或将 React 组件直接接入项目。</PageTitle>
    <div className="guide-layout">
      <InstallSteps start={initial}/>
      <aside className="resources"><h2>版本与资源</h2>
        <a href={release} target="_blank" rel="noreferrer"><Package/>发布记录 · {version}</a>
        <a href={packagePage} target="_blank" rel="noreferrer"><Box/>GitHub Packages</a>
        <a href={repo} target="_blank" rel="noreferrer"><Github/>源代码</a>
        <a href={repo + '/blob/main/references/recipes.md'} target="_blank" rel="noreferrer"><BookOpen/>场景示例</a>
        <a href={skillZip} download><Package/>下载设计 Skill</a>
      </aside>
    </div>
  </div>
}

export function InstallModal({onClose}: {onClose: () => void}) {
  return <Dialog className="install-modal" open onClose={onClose} title="安装 Layout UI">
    <InstallSteps/>
    <div className="modal-foot"><Button size="sm" variant="secondary" onClick={onClose}>完成</Button></div>
  </Dialog>
}
