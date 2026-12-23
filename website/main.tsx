import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Github, Moon, Sun } from 'lucide-react'
import '@liveliho/ui-layout-design/styles.css'
import './site.css'
import { Guide, InstallModal, Mark, repo, version, release, packagePage, skillZip } from './common'
import { Gallery } from './Gallery'
import { Foundations, Lab } from './Explore'

const pages = [
  ['components', '组件库'], ['lab', '布局实验室'], ['foundations', '设计规范'], ['guide', '使用指南'],
] as const
const currentRoute = () => location.hash.slice(1) || 'components'
function readTheme() {
  try {
    const saved = localStorage.getItem('layout-ui-theme')
    if (saved === 'dark' || saved === 'light') return saved
  } catch { /* Local storage is optional in offline files. */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [route,setRoute] = useState(currentRoute)
  const section = pages.find(([id]) => id === route.split('/')[0]) ?? pages[0]
  const [theme, setTheme] = useState(readTheme)
  const dark = theme === 'dark'
  const switchTitle = dark ? '切换为浅色' : '切换为深色'
  const [install,setInstall] = useState(false)
  const main = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const navigate = () => {
      setRoute(currentRoute())
      setInstall(false)
      window.scrollTo(0,0)
      main.current?.focus({preventScroll:true})
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  useEffect(() => {
    document.title = (section[0] === 'components' ? '布局与间距组件库' : section[1]) + ' · Layout UI'
  }, [section])
  useEffect(() => {document.documentElement.dataset.luTheme = theme}, [theme])
  function changeTheme() {
    const next = dark ? 'light' : 'dark'
    setTheme(next)
    try {localStorage.setItem('layout-ui-theme',next)} catch { /* Memory-only mode. */ }
  }
  return <>
    <button className="skip" onClick={() => main.current?.focus()}>跳到主要内容</button>
    <header className="topbar">
      <div className="wrap topbar-inner">
        <Mark/>
        <nav aria-label="主导航">{pages.map(([key,title]) =>
          <a href={'#'+key} key={key} aria-current={key === section[0] ? 'page' : undefined}>{title}</a>
        )}</nav>
        <div className="top-actions">
          <button type="button" className="icon-button theme-button" title={switchTitle}
            aria-label={switchTitle} onClick={changeTheme}>
            {dark ? <Sun size={20}/> : <Moon size={20}/>}
          </button>
          <a className="gh-link" aria-label="GitHub 仓库" href={repo} target="_blank" rel="noreferrer">
            <Github size={20}/><span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
    <main tabIndex={-1} ref={main}>
      {section[0] === 'lab' ? <Lab/> : section[0] === 'foundations' ? <Foundations/> :
        section[0] === 'guide' ? <Guide key={route} initial={route === 'guide/react' ? 'React' : 'Skill'}/> :
        <Gallery install={() => {
          trigger.current = document.activeElement as HTMLElement
          setInstall(true)
        }}/>}
    </main>
    <footer className="footer">
      <div className="wrap footer-inner">
        <div><Mark/><span>{version}</span></div>
        <nav aria-label="相关资源">
          <a download href={skillZip}>下载 Skill</a>
          <a href={release} target="_blank" rel="noreferrer">Releases</a>
          <a href={packagePage} target="_blank" rel="noreferrer">Packages</a>
          <a href="./notices.txt" target="_blank" rel="noreferrer">第三方许可</a>
        </nav>
      </div>
    </footer>
    {install && <InstallModal onClose={() => {
      setInstall(false)
      requestAnimationFrame(() => trigger.current?.focus())
    }}/>}
  </>
}
createRoot(document.getElementById('root')!).render(<App/>)
