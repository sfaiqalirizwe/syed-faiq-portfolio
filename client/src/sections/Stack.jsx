import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import { Code2, Database, Cloud, Server, GitBranch, Braces, ShieldCheck, CreditCard } from 'lucide-react'

const groups = {
  Frontend: [['React.js','UI library'],['JavaScript','ES6+'],['HTML5','Structure'],['CSS3','Styling'],['Tailwind CSS','Utility CSS']],
  Backend: [['Node.js','Runtime'],['Express.js','API framework'],['REST APIs','Architecture'],['JWT','Authentication'],['Postman','API testing']],
  Database: [['MongoDB','NoSQL'],['Mongoose','ODM'],['PostgreSQL','SQL basics']],
  Tools: [['Git & GitHub','Version control'],['Stripe','Payments'],['Vercel','Frontend deploy'],['Render','Backend deploy']]
}
const icons = [Code2, Braces, Server, Database, ShieldCheck, Cloud, GitBranch, CreditCard]
export default function Stack() {
  const [active, setActive] = useState('Frontend')
  return <section className="section container" id="stack">
    <SectionTitle eyebrow="MY TOOLKIT" title={<>Tools I use to <span className="gradient-text">build & ship.</span></>} text="A practical stack for building complete, maintainable web applications."/>
    <div className="stack-panel">
      <div className="stack-tabs">{Object.keys(groups).map(x => <button key={x} className={active===x?'active':''} onClick={()=>setActive(x)}>{x}</button>)}</div>
      <div className="skill-grid">{groups[active].map(([name,desc],i)=>{const Icon=icons[(i+Object.keys(groups).indexOf(active)*2)%icons.length];return <div className="skill-card" key={name}><span className="skill-icon"><Icon size={22}/></span><b>{name}</b><small>{desc}</small></div>})}</div>
      <div className="stack-foot"><span className="pulse-dot"/> Always learning, always improving <span className="stack-foot-line"/></div>
    </div>
  </section>
}
