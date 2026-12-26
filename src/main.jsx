import {useState, useEffect, useRef} from 'react'
import {createRoot} from 'react-dom/client'
import { ArrowUp, ArrowUpRight, ArrowRight, ArrowLeft, ChevronDown, X, Menu, Copy, Check, Mail, MessageCircle, Rss } from 'lucide-react'
import Deck from './Deck'
import Bund from './Bund'
import {photos, experience, projects} from './portfolio'
import {site, posts} from '../content.json'
import './style.css'

const slug=location.pathname.match(/\/notes\/([^/]+)(?:\/index.html|\/)?$/)?.[1]
const post=posts.find(p=>p.slug===slug)
const home=post?'../../':'./'
const nav=[['home','首页'],['experience','经历'],['projects','项目'],['writing','随笔'],['life','生活']]

function Github(){
  return <a className="github" href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub 个人主页">
    <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.38-1.34-1.75-1.34-1.75-1.09-.74.09-.73.09-.73 1.2.08 1.84 1.23 1.84 1.23 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18a4.65 4.65 0 0 1 1.24 3.22c0 4.61-2.81 5.62-5.49 5.92.43.38.81 1.11.81 2.24v3.32c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"/></svg>
  </a>
}

function Header({contact}){
  const [open,setOpen]=useState(false)
  const [active,setActive]=useState(post?'writing':'home')
  useEffect(()=>{
    if(post)return
    function update(){
      const section=nav.filter(([id])=>document.getElementById(id).getBoundingClientRect().top<innerHeight*.36).at(-1)
      setActive(innerHeight+scrollY>=document.documentElement.scrollHeight-3?'life':section?.[0]||'home')
    }
    update()
    window.addEventListener('scroll',update,{passive:true})
    return ()=>window.removeEventListener('scroll',update)
  },[])
  return <header onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}><div className="wrap bar">
    <nav className={open?'open':''}>{nav.map(([id,label])=><a key={id} aria-current={active===id?'location':undefined} onClick={()=>setOpen(false)} href={home+'#'+id}>{label}</a>)}</nav>
    <div className="actions"><Github/><button onClick={()=>{setOpen(false);contact()}}>联系我 <ArrowUpRight/></button>
    <button className="menu" aria-expanded={open} aria-label="导航菜单" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
  </div></header>
}


function Hero(){
  return <section className="hero" id="home">
    <Bund/>
    <div className="wrap">
      <h1>胡枫林 <span>Fenglin Hu</span></h1>
      <p>Monash University 人工智能硕士在读，<br/>目前在施耐德电气上海团队实习。</p>
      <p>常用 Python 和 Go，<span>最近在学模型服务和分布式系统。</span></p>
    </div>
  </section>
}

function Work({items,id,title}){
  const [open,setOpen]=useState(null)
  return <section className="section wrap" id={id}>
    <h2>{title}</h2>
    {items.map((item,i)=>{
      const expanded=open===i
      const key=id+'-'+i
      return <article className="job" key={item.title}>
        <button aria-expanded={expanded} aria-controls={key} onClick={()=>setOpen(expanded?null:i)}>
          {item.logo&&<img src={item.logo} alt=""/>}
          <span className="subject">
            <strong>{item.logo?item.org:item.title}</strong>
            {item.role&&<span>{item.role}</span>}
          </span>
          <time>{item.date}</time>
          <ChevronDown/>
          <span className="summary">{item.summary}{item.result}</span>
        </button>
        <div className="details" id={key} inert={!expanded}>
          <div>
            {item.details.map(([label,text])=><div key={label}><h3>{label}</h3><p>{text}</p></div>)}
            {item.note&&<a href={'./notes/'+item.note+'/'}>读这篇随笔 <ArrowRight/></a>}
          </div>
        </div>
      </article>
    })}
  </section>
}

function Education(){
  return <section className="section wrap education">
    <h2>教育背景</h2>
    <p><strong>Monash University</strong>人工智能硕士在读</p>
    <p><strong>四川轻化工大学</strong>机械电子工程学士</p>
  </section>
}

function Writing(){
  return <section id="writing" className="section wrap">
    <h2>随笔<a href="./feed.xml" aria-label="订阅 RSS"><Rss/></a></h2>
    {posts.map(p=><a className="entry" key={p.slug} href={'./notes/'+p.slug+'/'}>
      <time>{p.date.replaceAll('-','.')}</time><span>{p.title}</span><ArrowUpRight/>
    </a>)}
  </section>
}

function Life(){
  return <section id="life"><div className="wrap">
    <div><h2>工作以外</h2>
      <p>喜欢打宝可梦对战。配队的时候会算属性克制、挑招式，但要问最喜欢哪一只，还是波加曼。</p>
      <p>平时也去看电影、听现场。这里放了几张手机里的照片。</p>
    </div>
    <Deck photos={photos}/>
  </div></section>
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

function Article(){
  const next=posts[(posts.indexOf(post)+1)%posts.length]
  return <main className="article wrap">
    <a href="../../#writing"><ArrowLeft/> 返回随笔</a>
    <article><small>{post.category}　 /　 {post.date}</small><h1>{post.title}</h1><p className="lead">{post.lead}</p>
      {post.sections.map(s=><section id={s.id} key={s.id}><h2>{s.title}</h2>{s.paragraphs.map(p=><p key={p}>{p}</p>)}</section>)}
    </article>
    <a className="next" href={'../'+next.slug+'/'}>下一篇　{next.title} <ArrowRight/></a>
  </main>
}
function App(){
  const dialog=useRef()
  const contact=()=>dialog.current.showModal()
  useEffect(()=>{
    const anchor=location.hash.slice(1)
    if(anchor)document.getElementById(anchor)?.scrollIntoView({behavior:'instant'})
  },[])
  return <>
    <Header contact={contact}/>
    {post?<Article/>:<main><Hero/>
      <Work id="experience" title="实习经历" items={experience}/>
      <Work id="projects" title="个人项目" items={projects}/>
      <Education/><Writing/><Life/>
    </main>}
    <footer><div className="wrap"><span>© {site.since} 胡枫林</span><a href={home+'#writing'}>随笔</a><Github/><a href={home+'feed.xml'} aria-label="订阅 RSS"><Rss/></a><a href="#root" aria-label="回到顶部"><ArrowUp/></a></div></footer>
    <Contact dialog={dialog}/>

  </>
}

createRoot(document.getElementById('root')).render(<App/>)
