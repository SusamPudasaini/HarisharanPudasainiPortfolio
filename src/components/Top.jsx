import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faXmark, faDownload, faArrowDown } from '@fortawesome/free-solid-svg-icons'
import { site, nav, navTargets, stats } from '../data/content.js'
import { Counter } from './ui.jsx'
const Btn=({href,children,solid,icon,...p})=>(<a href={href} {...p} className={`inline-flex items-center gap-2 px-6 py-3 text-sm tracking-wide transition-colors duration-300 ${solid?'bg-navy text-white hover:bg-gold':'border border-navy/30 text-navy hover:border-gold hover:text-gold'}`}>{children}{icon&&<FontAwesomeIcon icon={icon} className="text-xs"/>}</a>)
export function Navbar(){const[s,setS]=useState(false);const[o,setO]=useState(false)
useEffect(()=>{const f=()=>setS(window.scrollY>40);f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[])
return(<header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${s||o?'bg-navy shadow-lg py-3':'bg-transparent py-5'}`}>
<nav aria-label="Primary" className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between">
<a href="#home" className={`text-xs md:text-sm tracking-[.3em] ${s||o?'text-white':'text-navy'}`}>HARISHARAN test PUDASAINI</a>
<ul className="hidden lg:flex items-center gap-4">{nav.map(n=><li key={n}><a href={'#'+navTargets[n]} className={`relative text-sm group ${s?'text-white/85':'text-navy'}`}>{n}<span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full"/></a></li>)}
<li><a href={site.cv} download className="whitespace-nowrap border border-gold text-gold bg-transparent hover:bg-gold hover:text-navy px-4 py-2 text-sm transition-colors">Download CV</a></li></ul>
<button className={`lg:hidden p-2 ${s||o?'text-white':'text-navy'}`} aria-label={o?'Close menu':'Open menu'} aria-expanded={o} onClick={()=>setO(!o)}><FontAwesomeIcon icon={o?faXmark:faBars} size="lg"/></button></nav>
<AnimatePresence>{o&&<motion.ul initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="lg:hidden overflow-hidden bg-navy px-5">{nav.map(n=><li key={n}><a onClick={()=>setO(false)} href={'#'+navTargets[n]} className="block py-3 text-white/90 border-b border-white/10">{n}</a></li>)}<li className="py-4"><a href={site.cv} download className="text-gold">Download CV</a></li></motion.ul>}</AnimatePresence></header>)}
export function Hero(){const f=(d)=>({initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{duration:.8,delay:d,ease:'easeOut'}})
return(<section id="home" className="relative pt-32 md:pt-40 overflow-hidden">
<div aria-hidden className="absolute right-0 top-0 h-full w-1/3 bg-navy/[.04] hidden md:block"/>
<div className="relative mx-auto max-w-6xl px-5 md:px-8 grid md:grid-cols-12 gap-12 items-center">
<div className="md:col-span-7">
<motion.p {...f(.1)} className="text-xs tracking-[.25em] text-gold mb-6">PUBLIC SERVICE | LEADERSHIP | GOVERNANCE</motion.p>
<motion.h1 {...f(.2)} className="font-serif text-5xl md:text-7xl text-navy leading-[1.05]">Harisharan Pudasaini</motion.h1>
<motion.p {...f(.3)} className="font-serif italic text-xl md:text-2xl text-slate mt-4">Public Administration &amp; Governance Leader</motion.p>
<motion.p {...f(.4)} className="mt-8 text-lg text-ink max-w-xl">A distinguished public servant with over 35 years of experience in Nepal’s public administration, public finance, national budgeting, customs administration, development planning and international diplomacy.</motion.p>
<motion.p {...f(.5)} className="mt-4 text-slate max-w-xl">Dedicated to strengthening public institutions, advancing effective governance, facilitating economic development and contributing to national progress.</motion.p>
<motion.div {...f(.6)} className="mt-9 flex flex-wrap gap-4"><Btn solid href={site.cv} download icon={faDownload}>Download CV</Btn><Btn href="#experience" icon={faArrowDown}>Explore Experience</Btn></motion.div></div>
<motion.div {...f(.3)} className="md:col-span-5 relative max-w-sm mx-auto md:max-w-none w-full">
<div aria-hidden className="absolute -right-4 -bottom-4 h-full w-full border border-gold"/>
<img src="/portrait.jpg" alt="Portrait of Harisharan Pudasaini" fetchPriority="high" className="relative w-full aspect-[4/5] object-cover object-[50%_28%] bg-navy/10"/></motion.div></div>
<div className="relative mx-auto max-w-6xl px-5 md:px-8 mt-20 md:mt-24"><dl className="grid grid-cols-2 md:grid-cols-4 border-t border-navy/15">{stats.map(([n,s,l],i)=><motion.div key={l} initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{delay:i*.1}} className="py-8 pr-4 md:border-r border-navy/10 last:border-0 md:pl-6 first:pl-0"><dt className="order-2 text-xs tracking-wide text-slate mt-1">{l}</dt><dd className="font-serif text-4xl md:text-5xl text-navy"><Counter to={n} suffix={s}/></dd></motion.div>)}</dl></div><div className="h-16"/></section>)}
