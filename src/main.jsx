import {useState,useEffect,useLayoutEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowUp, ArrowUpRight, ArrowLeft, ArrowRight, ArrowDown, X, Menu, Copy, Check, Mail, MessageCircle, Rss} from 'lucide-react'
import {site,posts} from '../content.json'
import './style.css'
import River from './River'
import {About, Experience, Writing, Life, Article} from './Sections'

const slug=location.pathname.match(/\/notes\/([^/]+)(?:\/index.html|\/)?$/)?.[1]
const post=posts.find(p=>p.slug===slug)
const home=post?'../../':'./'

const sections=[
  {id:'about',title:'关于我',en:'About',View:About},
  {id:'experience',title:'实习与项目',en:'Experience',View:Experience},
  {id:'writing',title:'随笔',en:'Writing',View:Writing},
  {id:'life',title:'相册',en:'Life',View:Life}
]
const number=i=>String(i+1).padStart(2,'0')

function Github(){
  return <a className="github" href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub 个人主页">
    <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.38-1.34-1.75-1.34-1.75-1.09-.74.09-.73.09-.73 1.2.08 1.84 1.23 1.84 1.23 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18a4.65 4.65 0 0 1 1.24 3.22c0 4.61-2.81 5.62-5.49 5.92.43.38.81 1.11.81 2.24v3.32c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"/></svg><span>GitHub</span>
  </a>
}

function Header({contact,current,cover}){
  const [open,setOpen]=useState(false)
  const trigger=useRef(null)
  function dismiss(){
    setOpen(false)
    trigger.current?.focus()
  }
  return <header onKeyDown={e=>{if(e.key==='Escape')dismiss()}}>
    <div className="wrap bar">
      {!cover&&<a className="back" href={home}><ArrowLeft/>首页</a>}
      <nav className={open?'open':''} id="menu">
        {sections.map(s=><a href={home+'#'+s.id} key={s.id} onClick={()=>setOpen(false)} aria-current={current===s?'page':undefined}>{s.title}</a>)}
      </nav>
      <div className="actions"><Github/>
        <button onClick={()=>{setOpen(false);contact()}}>联系我 <ArrowUpRight/></button>
        <button className="menu" ref={trigger} aria-expanded={open} aria-controls="menu" aria-label="导航菜单" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </div>
  </header>
}

function Home(){
  return <main>
    <section className="hero">
      <River/>
      <div className="wrap intro">
        <h1>胡枫林 <span lang="en">Fenglin Hu</span></h1>
        <p>在 Monash University 读人工智能硕士。<br/>最近在施耐德电气做 AI 知识库。</p>
        <div className="links">
          <a href="#experience">实习与项目 <ArrowDown/></a>
          <a href="#writing">读随笔 <ArrowRight/></a>
        </div>
      </div>
    </section>
    <div className="wrap inside resume" id="experience" tabIndex={-1}>
      <Experience/>
    </div>
  </main>
}

function Contact({dialog}){
  const [feedback,setFeedback]=useState('')
  async function copy(value,label){
    try{await navigator.clipboard.writeText(value);setFeedback(label+'已复制')}
    catch{setFeedback('请选中文字复制')}
  }
  return <dialog ref={dialog} onClose={()=>setFeedback('')} aria-label="联系我" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
    <div className="contact"><button className="close" aria-label="关闭" onClick={()=>dialog.current.close()}><X/></button>
    <h2>联系我</h2>
    {[[MessageCircle,'微信',site.wechat],[Mail,'邮箱',site.email]].map(([Icon,label,value])=>
      <div key={label} className="method"><Icon/><div><small>{label}</small>{label==='邮箱'?<a href={'mailto:'+value}>{value}</a>:value}</div>
      <button aria-label={'复制'+label} onClick={()=>copy(value,label)}>{feedback===label+'已复制'?<Check/>:<Copy/>}</button></div>)}
    <div role="status">{feedback}</div></div>
  </dialog>
}


function App(){
  const dialog=useRef()
  const [hash,setHash]=useState(()=>location.hash.slice(1))
  const id=post?'writing':hash==='projects'?'experience':hash
  const current=sections.find(s=>s.id===id)
  const cover=!current||current.id==='experience'
  const title=current?.title
  useEffect(()=>{
    const update=()=>setHash(location.hash.slice(1))
    window.addEventListener('hashchange',update)
    return ()=>window.removeEventListener('hashchange',update)
  },[])
  useLayoutEffect(()=>{
    if(!post)document.title=title?title+' | 胡枫林':'胡枫林 · Fenglin Hu'
    const target=document.getElementById(hash)
    if(target){
      target.scrollIntoView({behavior:cover&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant'})
      if(target.id==='experience')target.focus({preventScroll:true})
    }else window.scrollTo(0,0)
    if(!post&&!target)document.querySelector('main h1')?.focus({preventScroll:true})
  },[hash,title,cover])
  return <div className={cover?'book cover':'book'}>
    <Header cover={cover} current={current} contact={()=>dialog.current.showModal()}/>
    {cover?<Home/>:<main key={post?.slug||id} className="wrap inside">
      {post?<Article post={post}/>:<>
        <div className="pageTitle">
          <small>{number(sections.indexOf(current))}<b>/</b>{current.en}</small>
          <h1 tabIndex={-1}>{title}</h1>
        </div>
        <current.View/>
      </>}
    </main>}
    <footer className="wrap"><span>© {site.since} 胡枫林</span>
      <a href={home+'feed.xml'} aria-label="订阅 RSS"><Rss/>RSS</a>
      <button aria-label="回到顶部" onClick={()=>scrollTo(0,0)}><ArrowUp/></button>
    </footer>
    <Contact dialog={dialog}/>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>)
