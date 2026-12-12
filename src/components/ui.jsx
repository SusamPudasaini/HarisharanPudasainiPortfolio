import { useEffect, useRef, useState } from 'react'
import { motion, animate, useInView, useReducedMotion } from 'motion/react'
export const Reveal=({children,delay=0,className='',as='div'})=>{const M=motion[as];return <M className={className} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.6,delay,ease:'easeOut'}}>{children}</M>}
export const SectionHeading=({eyebrow,title,light,center})=>(<Reveal className={`mb-12 md:mb-16 ${center?'text-center':''}`}><p className="text-xs tracking-[.25em] uppercase text-gold mb-4">{eyebrow}</p><h2 className={`font-serif text-3xl md:text-5xl leading-tight max-w-3xl ${center?'mx-auto':''} ${light?'text-white':'text-navy'}`}>{title}</h2><div className={`h-px w-16 bg-gold mt-6 ${center?'mx-auto':''}`}/></Reveal>)
export const Section=({id,children,dark,white})=>(<section id={id} className={`py-20 md:py-28 ${dark?'bg-navy text-white':white?'bg-white':''}`}><div className="mx-auto max-w-6xl px-5 md:px-8">{children}</div></section>)
export function Counter({to,suffix=''}){const ref=useRef(null);const inView=useInView(ref,{once:true});const rm=useReducedMotion();const[n,setN]=useState(0)
useEffect(()=>{if(!inView)return;if(rm){setN(to);return}const c=animate(0,to,{duration:1.6,ease:'easeOut',onUpdate:v=>setN(Math.round(v))});return()=>c.stop()},[inView,to,rm])
return <span ref={ref}>{n}{suffix}</span>}
