import { useState } from 'react'
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react'

const links = [['Home', '#home'], ['About', '#about'], ['Stack', '#stack'], ['Projects', '#projects'], ['Services', '#services'], ['Contact', '#contact']]

export default function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false)
  return <header className="nav-wrap editorial-nav-wrap">
    <nav className="nav container editorial-nav">
      <a href="#home" className="brand editorial-brand"><span className="brand-mark">SF.</span><span>SYED FAIQ ALI<small>BACKEND DEVELOPER</small></span></a>
      <div className={`nav-links ${open ? 'show' : ''}`}>
        {links.map(([label, href], index) => <a key={label} href={href} onClick={() => setOpen(false)}><small>0{index + 1}</small>{label}</a>)}
        <a className="mobile-hire" href="#contact" onClick={() => setOpen(false)}>Start a project <ArrowUpRight size={15}/></a>
      </div>
      <div className="nav-actions">
        <button className="icon-btn editorial-theme-btn" aria-label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}</button>
        <a className="btn btn-small btn-gradient desktop-hire" href="#contact">LET'S TALK <ArrowUpRight size={15}/></a>
        <button className="icon-btn menu-btn" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </nav>
  </header>
}
