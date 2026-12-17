import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, X, ExternalLink } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { projects } from '../data/portfolio'

const filters = ['All','Full Stack','React','API']
export default function Projects() {
  const [filter,setFilter]=useState('All')
  const [selected,setSelected]=useState(null)
  const visible=useMemo(()=>filter==='All'?projects:projects.filter(p=>p.category===filter),[filter])
  return <section className="section container" id="projects">
    <SectionTitle eyebrow="SELECTED WORK" title={<>A few things I've <span className="gradient-text">built.</span></>} text="A mix of full-stack products, backend systems and frontend experiences."/>
    <div className="project-toolbar"><div className="filter-tabs">{filters.map(f=><button key={f} onClick={()=>setFilter(f)} className={filter===f?'active':''}>{f}</button>)}</div><span className="project-count">0{visible.length} PROJECTS</span></div>
    <div className="project-grid">{visible.map((p,i)=><motion.article layout key={p.id} className="project-card" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}}>
      <button className="project-image" onClick={()=>setSelected(p)} aria-label={`View ${p.title} details`}><img src={p.image} alt="" loading="lazy"/><span className="image-overlay">View case study <ArrowUpRight size={17}/></span><span className="project-number">0{i+1}</span></button>
      <div className="project-info"><div className="project-meta"><span>{p.category}</span><span>2025 — 2026</span></div><h3>{p.title}</h3><p>{p.description}</p><div className="tag-list">{p.stack.slice(0,4).map(s=><span key={s}>{s}</span>)}</div><button className="project-link" onClick={()=>setSelected(p)}>Explore project <ArrowUpRight size={16}/></button></div>
    </motion.article>)}</div>
    <AnimatePresence>{selected&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelected(null)}><motion.div className="project-modal" initial={{y:24,scale:.97}} animate={{y:0,scale:1}} exit={{y:18}} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}><X/></button><img src={selected.image} alt="" className="modal-image"/><span className="eyebrow">{selected.category} CASE STUDY</span><h2>{selected.title}</h2><p>{selected.description}</p><div className="modal-columns"><div><h4>The challenge</h4><p>{selected.problem}</p></div><div><h4>The solution</h4><p>{selected.solution}</p></div></div><h4>Key features</h4><ul className="feature-list">{selected.features.map(x=><li key={x}>{x}</li>)}</ul><div className="tag-list">{selected.stack.map(x=><span key={x}>{x}</span>)}</div><div className="modal-actions"><a className="btn btn-gradient" href={selected.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15}/></a><a className="btn btn-outline" href={selected.github} target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a></div></motion.div></motion.div>}</AnimatePresence>
  </section>
}
