import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import { Plus, Minus } from 'lucide-react'
const questions=[
 ['What technologies do you work with?','I mainly work with React, JavaScript, Node.js, Express and MongoDB. I also use Git, Postman and deployment platforms such as Vercel and Render.'],
 ['Can you build both frontend and backend?','Yes. I can build responsive interfaces, REST APIs, database models and authentication as part of one connected application.'],
 ['Can you work with an existing project?','Yes. Share the current codebase, goals and issues so we can agree on a safe scope before making changes.'],
 ['Do you provide deployment support?','Yes. I can help configure environment variables and deploy the frontend, backend and database connection.'],
 ['How do we start?','Send a short message describing your idea, required features and target timeline. I will reply to discuss the next step.']
]
export default function FAQ(){const [active,setActive]=useState(0);return <section className="section container" id="faq"><div className="faq-grid"><div><SectionTitle eyebrow="FAQ" title={<>Good questions. <span className="gradient-text">Clear answers.</span></>} text="A few details to help you decide whether we're a good fit."/><a href="#contact" className="text-link">Have another question? Contact me ↗</a></div><div className="faq-list">{questions.map(([q,a],i)=><div className={`faq-item ${active===i?'open':''}`} key={q}><button onClick={()=>setActive(active===i?-1:i)}><span>{q}</span>{active===i?<Minus size={18}/>:<Plus size={18}/>}</button>{active===i&&<p>{a}</p>}</div>)}</div></div></section>}
