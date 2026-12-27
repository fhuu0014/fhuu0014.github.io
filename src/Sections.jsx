import {useState} from 'react'
import {ArrowUpRight, ArrowRight, ArrowLeft, ChevronDown, Rss} from 'lucide-react'
import Deck from './Deck'
import {photos, experience, projects} from './portfolio'
import {site, posts} from '../content.json'
import './sections.css'

export function About(){
  return <section className="biography">
    <div className="bioIntro">
      <h2>胡枫林 <span lang="en">Fenglin Hu</span></h2>
      <div>
        <p>我从机械电子工程转到了人工智能，现在是 Monash University 的硕士生。</p>
        <p>我在上海的施耐德电气实习。最近在想，今天花了半天才查明白的问题，能不能让下一位碰到它的同事在编辑器里问一句就找到答案？</p>
        <p>我把<a href="./notes/wiki-through-mcp/">团队的 Wiki</a> 接到了 Copilot 和 Codex 上。同事可以直接翻看以前的排查记录，也能让助手把这次的解法整理好，交给团队审核。</p>
        <p>下班后我在用 Go 写一个视频信息流。光是<a href="./notes/feed-cursor/">怎么翻到第二页</a>，就够我写一篇随笔了。</p>
        <a href={site.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight/></a>
      </div>
    </div>
    <div className="education">
      <h2>教育背景</h2>
      <div>
        <p><strong>Monash University</strong>人工智能硕士在读</p>
        <p><strong>四川轻化工大学</strong>机械电子工程学士</p>
      </div>
    </div>
  </section>
}

function Work({items,id,title}){
  const [open,setOpen]=useState(null)
  return <section className="workList" id={id}>
    <h2>{title}</h2>
    <div>{items.map((item,i)=>{
      const expanded=open===i
      const key=id+'-'+i
      return <article className="job" key={item.title}>
        <button aria-expanded={expanded} aria-controls={key} onClick={()=>setOpen(expanded?null:i)}>
          {item.logo&&<img src={item.logo} alt=""/>}
          <span className="subject">
            <strong>{item.role?item.org:item.title}</strong>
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
    })}</div>
  </section>
}

export function Experience(){
  return <>
    <Work id="internships" title="实习经历" items={experience}/>
    <Work id="projects" title="个人项目" items={projects}/>
  </>
}

export function Writing(){
  return <section className="archive">
    {posts.map(p=><a className="entry" key={p.slug} href={'./notes/'+p.slug+'/'}>
      <time dateTime={p.date}>{p.date.replaceAll('-','.')}</time>
      <div><h2>{p.title}</h2><p>{p.excerpt}</p></div>
      <span>{p.category}</span>
      <ArrowUpRight/>
    </a>)}
    <a className="subscribe" href="./feed.xml"><Rss/>订阅 RSS</a>
  </section>
}

export function Life(){
  return <section className="offHours">
    <div>
      <p>宝可梦配队我能想半天。最喜欢哪只？波加曼。</p>
      <p>翻了翻手机相册，有演唱会的大屏、唱片店里的《First Love》，还有一张大师球级单打四连胜的截图。</p>
      <small>左右拖动翻看，点击照片放大。</small>
    </div>
    <Deck photos={photos}/>
  </section>
}

export function Article({post}){
  const next=posts[(posts.indexOf(post)+1)%posts.length]
  return <section className="article">
    <a href="../../#writing"><ArrowLeft/> 返回随笔</a>
    <article>
      <small>{post.category}　 /　 <time dateTime={post.date}>{post.date}</time></small>
      <h1>{post.title}</h1>
      <p className="lead">{post.lead}</p>
      {post.sections.map(s=><section id={s.id} key={s.id}>
        <h2>{s.title}</h2>
        {s.paragraphs.map(p=><p key={p}>{p}</p>)}
      </section>)}
    </article>
    <a className="next" href={'../'+next.slug+'/'}><span>下一篇</span>{next.title} <ArrowRight/></a>
  </section>
}
