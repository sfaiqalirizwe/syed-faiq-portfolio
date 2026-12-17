import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Terminal, ArrowDownRight } from 'lucide-react'

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
}

export default function Hero() {
  return <section className="hero editorial-hero section" id="home">
    <div className="editorial-hero-grid container">
      <motion.div className="editorial-copy" initial="hidden" animate="show" variants={reveal}>
        <div className="editorial-kicker"><span className="pulse-dot"/> AVAILABLE FOR SELECT PROJECTS <span className="kicker-rule"/></div>
        <p className="editorial-overline">FULL STACK DEVELOPER <span> / </span> WEB APPLICATION BUILDER</p>
        <h1>Building ideas<br/>into <em>reliable</em><br/>digital products<span className="hero-period">.</span></h1>
        <p className="editorial-description">I'm Syed Faiq Ali. I build full stack app specilized in backend systems and complete web applications with a focus on clean architecture, useful features and thoughtful user experiences.</p>
        <div className="hero-actions editorial-actions">
          <a href="#projects" className="btn btn-gradient">Explore selected work <ArrowUpRight size={17}/></a>
          <a href="#contact" className="editorial-text-link">Have a project in mind? <ArrowUpRight size={15}/></a>
        </div>
        <div className="editorial-socials">
          <a href={import.meta.env.VITE_GITHUB_URL || 'https://github.com/sfaiqalirizwee-ui'} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a>
          <a href={import.meta.env.VITE_LINKEDIN_URL || 'https://linkedin.com/in/sfaiqali'} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>
          <span>HYDERABAD, PAKISTAN · AVAILABLE WORLDWIDE</span>
        </div>
      </motion.div>

      <motion.div className="editorial-visual" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .85, delay: .18 }}>
        <div className="visual-index"><span>01 — 04</span><span>THE DEVELOPER</span></div>
        <div className="editorial-code-card">
          <div className="editorial-code-top"><span><Terminal size={15}/> CURRENT FOCUS</span><span className="code-live"><i/> BUILDING</span></div>
          <div className="editorial-code-body">
            <span className="code-line-number">01</span><p><b>const</b> developer = {'{'}</p>
            <span className="code-line-number">02</span><p>&nbsp; name: <i>'Syed Faiq Ali'</i>,</p>
            <span className="code-line-number">03</span><p>&nbsp; focus: <i>'full stack backend developer'</i>,</p>
            <span className="code-line-number">04</span><p>&nbsp; runtime: <i>'Node.js'</i>,</p>
            <span className="code-line-number">05</span><p>&nbsp; database: <i>'MongoDB'</i>,</p>
            <span className="code-line-number">06</span><p>&nbsp; mindset: <i>'Build. Learn. Improve.'</i></p>
            <span className="code-line-number">07</span><p>{'}'};</p>
          </div>
          <div className="editorial-code-bottom"><span>CRAFTED WITH CURIOSITY</span><ArrowUpRight size={17}/></div>
        </div>
        <div className="visual-caption"><span>01.</span> FROM CONCEPT TO DEPLOYMENT</div>
        <div className="visual-stamp">SF<span>®</span></div>
      </motion.div>
    </div>
    <div className="editorial-bottom container">
      <div><small>WHAT I BUILD</small><b>APIs · WEB APPS · AI INTEGRATIONS</b></div>
      <a href="#about">SCROLL TO EXPLORE <ArrowDownRight size={16}/></a>
      <div className="editorial-bottom-note">GOOD SOFTWARE IS BUILT<br/>WITH INTENTION.</div>
    </div>
  </section>
}
