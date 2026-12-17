import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Lenis from 'lenis'
import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Stack from './sections/Stack'
import Projects from './sections/Projects'
import Architecture from './sections/Architecture'
import Services from './sections/Services'
import Process from './sections/Process'
import Pricing from './sections/Pricing'
import Blog from './sections/Blog'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'
import Admin from './pages/Admin'

function Home(){
 const [theme,setTheme]=useState(localStorage.getItem('portfolio-theme')||'dark')
 const {scrollYProgress}=useScroll()
 const scaleX=useSpring(scrollYProgress,{stiffness:100,damping:30,restDelta:.001})
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('portfolio-theme',theme)},[theme])
 useEffect(()=>{const lenis=new Lenis({duration:1.1,smoothWheel:true});let raf;const tick=t=>{lenis.raf(t);raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return()=>{cancelAnimationFrame(raf);lenis.destroy()}},[])
 return <div className="site-shell"><motion.div className="scroll-progress" style={{scaleX}}/><Navbar theme={theme} setTheme={setTheme}/><main><Hero/><About/><Stack/><Projects/><Architecture/><Services/><Process/><Pricing/><Blog/><FAQ/><Contact/></main><Footer/><div className="cursor-glow"/></div>
}
export default function App(){return <Routes><Route path="/" element={<Home/>}/><Route path="/admin" element={<Admin/>}/></Routes>}
