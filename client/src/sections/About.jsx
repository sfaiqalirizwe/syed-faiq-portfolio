import SectionTitle from '../components/SectionTitle'
import { CheckCircle2, Code2, Layers3, Rocket } from 'lucide-react'

const strengths = [
  [Code2, 'Frontend craft', 'Responsive interfaces with React and modern CSS.'],
  [Layers3, 'Backend thinking', 'Structured APIs, authentication and database design.'],
  [Rocket, 'Product mindset', 'Build for real workflows, not just screenshots.']
]
export default function About() {
  return <section className="section container" id="about">
    <SectionTitle eyebrow="A LITTLE ABOUT ME" title={<>Developer mindset. <span className="gradient-text">Product focus.</span></>} text="I enjoy turning ideas into useful digital products, combining clean interfaces with dependable backend systems."/>
    <div className="about-grid">
      <div className="about-art"><div className="about-avatar"><span>SF</span><small>FULL STACK<br/>DEVELOPER</small></div><div className="about-stamp">BUILD<br/>WITH<br/>PURPOSE</div></div>
      <div className="about-content">
        <span className="eyebrow">WHO I AM</span>
        <h3>Hey, I'm Faiq — I connect the dots between <span className="gradient-text">design and technology.</span></h3>
        <p>I'm a full stack web developer focused on building modern web experiences with React, Node.js, Express and MongoDB. I care about readable code, thoughtful user experiences and applications that solve real problems.</p>
        <div className="strength-list">{strengths.map(([Icon, title, desc]) => <div className="strength" key={title}><span className="strength-icon"><Icon size={19}/></span><div><b>{title}</b><small>{desc}</small></div><CheckCircle2 className="check" size={17}/></div>)}</div>
        <a className="text-link" href="#contact">Let's build something useful <span>↗</span></a>
      </div>
    </div>
  </section>
}
