import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMinus, faPlus, faAward, faScroll, faFlag, faEnvelope, faDownload, faArrowUp, faLandmark, faCoins, faFileInvoiceDollar, faShieldHalved, faHandshake, faLaptopCode, faMapLocationDot, faUsers, faSitemap, faGlobe, faChartLine, faClipboardCheck, faChevronLeft, faChevronRight, faXmark } from '@fortawesome/free-solid-svg-icons'
const I={faMinus, faPlus, faAward, faScroll, faFlag, faEnvelope, faDownload, faArrowUp, faLandmark, faCoins, faFileInvoiceDollar, faShieldHalved, faHandshake, faLaptopCode, faMapLocationDot, faUsers, faSitemap, faGlobe, faChartLine, faClipboardCheck, faChevronLeft, faChevronRight, faXmark}
import { site, nav, navTargets, experience, expertise, boards, committees, contributions, awards, education, countries, trainings, social, gallery } from '../data/content.js'
import { Reveal, Section, SectionHeading } from './ui.jsx'

export const About=()=>(<Section id="about" white><SectionHeading eyebrow="About" title="A Career Dedicated to Public Service"/>
<div className="grid md:grid-cols-12 gap-12"><div className="md:col-span-7 space-y-5 text-ink text-[1.05rem]">
<Reveal as="p">Harisharan Pudasaini is a senior civil servant with more than 35 years in Nepal’s public service, spanning public finance, national budgeting, customs administration, development planning and diplomacy.</Reveal>
<Reveal as="p">He has held senior leadership positions as Joint Secretary at the National Planning Commission, Director General of the Department of Customs, Province Secretary of Bagmati Province and Consul General of Nepal in Guangzhou, China.</Reveal>
<Reveal as="p">At the Ministry of Finance he led preparation of the annual national budget. He later served as national focal person for e-procurement and national director of the ADB-funded e-procurement project, contributing to the modernization of public procurement, and has coordinated post-disaster needs assessments.</Reveal>
<Reveal as="p">He has served on the boards of seven public institutions, including Nepal Bank Limited and the Securities Board of Nepal, and is a lifetime board member of Sahid Adarsha Campus. He is a recipient of the Suprabal Jana Sewa Shree national decoration and the Outstanding Civil Service Award.</Reveal></div>
<Reveal className="md:col-span-5"><aside className="border-t-2 border-gold bg-paper p-7 space-y-6"><h3 className="font-serif text-xl text-navy">Profile</h3>
{[['Location','Kathmandu, Nepal'],['Languages','Nepali, Hindi, English'],['Expertise','Public finance · National budgeting · Customs administration · Development planning · Diplomacy']].map(([k,v])=><div key={k}><p className="text-xs tracking-[.2em] uppercase text-gold">{k}</p><p className="text-ink mt-1">{v}</p></div>)}</aside></Reveal></div></Section>)

function ExpItem({e}){const[o,setO]=useState(false);const rest=e.pts.slice(1)
return(<Reveal className="relative pl-7 md:pl-10 pb-6"><span aria-hidden className={`absolute -left-[7px] top-7 h-3.5 w-3.5 rounded-full border-2 ${e.key?'bg-gold border-gold':'bg-paper border-slate'}`}/>
<div className={`bg-white p-5 md:p-7 border ${e.key?'border-gold/50 shadow-sm':'border-navy/10'}`}>
<button onClick={()=>setO(!o)} aria-expanded={o} className="w-full text-left flex justify-between gap-4 items-start cursor-pointer"><span><span className="block text-xs tracking-[.15em] uppercase text-gold">{e.p}</span><span className={`block font-serif text-navy mt-1 ${e.key?'text-2xl':'text-xl'}`}>{e.t}</span><span className="block text-sm text-slate mt-1">{e.o} · {e.l}</span></span>
{rest.length>0&&<FontAwesomeIcon icon={o?I.faMinus:I.faPlus} className="text-gold mt-2 shrink-0"/>}</button>
<p className="mt-4 text-ink text-[.95rem]">{e.pts[0]}</p>
<AnimatePresence initial={false}>{o&&<motion.ul initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden list-disc pl-5 space-y-2 text-[.95rem] text-slate marker:text-gold">{rest.map(p=><li key={p} className="first:mt-3">{p}</li>)}</motion.ul>}</AnimatePresence></div></Reveal>)}
export function Experience(){const[all,setAll]=useState(false);const lead=experience.filter(e=>e.key),early=experience.filter(e=>!e.key)
return(<Section id="experience"><SectionHeading eyebrow="Professional Experience" title="Three Decades of Progressive Leadership"/>
<div className="border-l border-navy/20 ml-1">{lead.map((e,i)=><ExpItem key={i} e={e}/>)}
<AnimatePresence initial={false}>{all&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>{early.map((e,i)=><ExpItem key={i} e={e}/>)}</motion.div>}</AnimatePresence></div>
<button onClick={()=>setAll(!all)} aria-expanded={all} className="mt-6 ml-8 border border-navy/30 px-6 py-3 text-sm text-navy hover:border-gold hover:text-gold transition-colors">{all?'Hide earlier career':'Show earlier career (1989 – 2016)'}</button></Section>)}

export const Expertise=()=>(<Section id="expertise" white><SectionHeading eyebrow="Areas of Expertise" title="Disciplines Built Over a Public Service Career"/>
<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-navy/10 border border-navy/10">{expertise.map(([ic,l],i)=><motion.div key={l} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:(i%4)*.07}} whileHover={{backgroundColor:'#F8F8F6'}} className="bg-white p-7 min-h-[150px]"><FontAwesomeIcon icon={I[ic]} className="text-gold text-lg"/><p className="mt-5 font-serif text-lg text-navy leading-snug">{l}</p></motion.div>)}</div></Section>)

const Grid=({items})=>(<ul className="grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10">{items.map(([a,b],i)=><motion.li key={a+b} initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{delay:(i%2)*.08}} className="bg-navy p-6"><p className="text-xs tracking-[.15em] uppercase text-gold">{b}</p><p className="font-serif text-xl mt-2">{a}</p></motion.li>)}</ul>)
export const Leadership=()=>(<Section id="leadership" dark><SectionHeading light eyebrow="Institutional Leadership" title="Board Memberships and Institutional Governance"/>
<Grid items={boards}/><Reveal className="mt-16"><h3 className="font-serif text-2xl mb-6">Selection Committee Memberships</h3></Reveal><Grid items={committees}/></Section>)

export const Contributions=()=>(<Section id="contributions"><SectionHeading eyebrow="Major Contributions" title="Leadership Highlights"/>
<div className="grid md:grid-cols-2 gap-x-16 gap-y-12">{contributions.map(([t,d],i)=><Reveal key={t} delay={(i%2)*.1} className="border-t border-navy/15 pt-6"><span className="font-serif text-gold text-3xl">{String(i+1).padStart(2,'0')}</span><h3 className="font-serif text-2xl text-navy mt-3">{t}</h3><p className="mt-3 text-slate">{d}</p></Reveal>)}</div></Section>)

export const Awards=()=>(<Section id="achievements" white><SectionHeading eyebrow="Awards and Recognition" title="Honours and Distinctions"/>
<div className="grid md:grid-cols-3 gap-6">{awards.map(([y,t,d],i)=><Reveal key={t} delay={i*.1}><article className="h-full border border-gold/40 p-8 relative bg-paper"><FontAwesomeIcon icon={i<2?I.faAward:I.faScroll} className="text-gold text-2xl"/><p className="font-serif text-gold text-4xl mt-5">{y}</p><h3 className="font-serif text-xl text-navy mt-2">{t}</h3><p className="text-sm text-slate mt-3">{d}</p></article></Reveal>)}</div></Section>)

export const Education=()=>(<Section id="education"><SectionHeading eyebrow="Education" title="Education and Professional Qualifications"/>
<div className="grid md:grid-cols-12 gap-12"><ol className="md:col-span-7 divide-y divide-navy/10 border-y border-navy/10">{education.map(([y,t,u])=><Reveal as="li" key={t} className="py-5 flex gap-6"><span className="font-serif text-gold text-xl w-14 shrink-0">{y}</span><span><span className="block font-serif text-xl text-navy">{t}</span><span className="text-sm text-slate">{u}</span></span></Reveal>)}</ol>
<Reveal className="md:col-span-5"><div className="bg-navy text-white p-8"><p className="text-xs tracking-[.2em] uppercase text-gold">Professional License · 2003</p><h3 className="font-serif text-2xl mt-3">‘B’ Class Registered Auditor</h3><p className="mt-3 text-white/75 text-sm">Institute of Chartered Accountants of Nepal (ICAN)</p><p className="mt-4 text-sm">Certificate of Practice No. B-2926<br/>Membership No. 7485</p></div></Reveal></div></Section>)

export const International=()=>(<Section id="international" white><SectionHeading eyebrow="International Exposure" title="28 Countries Visited"/>
<div className="grid md:grid-cols-12 gap-10"><ul className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3">{countries.map((c,i)=><motion.li key={c} initial={{opacity:0}} whileInView={{opacity:1}} viewport={{once:true}} transition={{delay:(i%6)*.04}} className={`py-2 border-b text-[.95rem] ${c==='China'?'border-gold text-navy font-medium':'border-navy/10 text-slate'}`}>{c}</motion.li>)}</ul>
<Reveal className="md:col-span-4"><div className="border-t-2 border-gold bg-paper p-7"><FontAwesomeIcon icon={I.faFlag} className="text-gold"/><h3 className="font-serif text-xl text-navy mt-4">Consul General, Guangzhou</h3><p className="text-xs tracking-[.15em] uppercase text-gold mt-1">Nov 2019 – Nov 2023</p><p className="text-sm text-slate mt-3">Served Nepali citizens and promoted trade, tourism, investment and educational and cultural exchanges between Nepal and China.</p></div></Reveal></div>
<p className="mt-8 text-xs text-slate">Countries listed are those visited over the course of a career; not all visits were official diplomatic assignments.</p></Section>)

export function Trainings(){const[all,setAll]=useState(false);const list=all?trainings:trainings.slice(0,6)
return(<Section id="trainings"><SectionHeading eyebrow="Professional Development" title="Selected Trainings and Seminars"/>
<ul className="divide-y divide-navy/10 border-y border-navy/10">{list.map(([y,t,w])=><li key={t+w} className="py-4 grid md:grid-cols-12 gap-1 md:gap-6"><span className="md:col-span-1 font-serif text-gold">{y||'—'}</span><span className="md:col-span-6 text-navy">{t}</span><span className="md:col-span-5 text-sm text-slate">{w}</span></li>)}</ul>
<button onClick={()=>setAll(!all)} aria-expanded={all} className="mt-6 border border-navy/30 px-6 py-3 text-sm text-navy hover:border-gold hover:text-gold transition-colors">{all?'Show fewer':'Show all trainings'}</button></Section>)}

export const SocialWork=()=>(<Section id="social" white><SectionHeading eyebrow="Community" title="Social Work and Community Engagement"/>
<div className="grid md:grid-cols-3 gap-8">{social.map(([d,t,n])=><Reveal key={t} className="border-l-2 border-gold pl-5"><p className="text-xs tracking-[.15em] uppercase text-gold">{d}</p><h3 className="font-serif text-lg text-navy mt-2">{t}</h3>{n&&<p className="text-sm text-slate mt-1">{n}</p>}</Reveal>)}</div></Section>)

export function Gallery(){
const[filter,setFilter]=useState('All moments')
const[selected,setSelected]=useState(null)
const categories=['All moments',...new Set(gallery.map(photo=>photo.category))]
const visible=filter==='All moments'?gallery:gallery.filter(photo=>photo.category===filter)
const selectedIndex=selected?visible.findIndex(photo=>photo.src===selected.src):-1
const moveSelected=(direction)=>{if(visible.length)setSelected(visible[(selectedIndex+direction+visible.length)%visible.length])}
useEffect(()=>{if(!selected)return
const previousOverflow=document.body.style.overflow
document.body.style.overflow='hidden'
const onKeyDown=(event)=>{if(event.key==='Escape')setSelected(null);if(event.key==='ArrowRight')moveSelected(1);if(event.key==='ArrowLeft')moveSelected(-1)}
window.addEventListener('keydown',onKeyDown)
return()=>{document.body.style.overflow=previousOverflow;window.removeEventListener('keydown',onKeyDown)}
},[selected,visible])
return(<Section id="gallery" white><SectionHeading eyebrow="Gallery" title="Moments from a life in public service"/>
<div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><p className="max-w-2xl text-slate">A few snapshots from public service, international visits, and time spent with communities. Select any photograph to take a closer look.</p><p className="shrink-0 text-xs tracking-[.16em] uppercase text-gold">{visible.length} {visible.length===1?'photograph':'photographs'}</p></div>
<div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">{categories.map(category=><button key={category} type="button" onClick={()=>setFilter(category)} aria-pressed={filter===category} className={`border px-4 py-2 text-sm transition-colors ${filter===category?'border-navy bg-navy text-white':'border-navy/20 text-navy hover:border-gold hover:text-gold'}`}>{category}</button>)}</div>
<motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
<AnimatePresence mode="popLayout">{visible.map((photo,index)=><motion.article key={photo.src} layout initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.96}} transition={{duration:.25,delay:index%3*.04}} className="group">
<button type="button" onClick={()=>setSelected(photo)} aria-label={`View ${photo.title}`} className="relative block w-full overflow-hidden bg-navy/5 text-left">
<img src={encodeURI(photo.src)} alt={photo.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"/>
<span className="absolute inset-0 flex items-end bg-gradient-to-t from-navy/85 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"><span className="text-sm tracking-wide text-white">View photograph <FontAwesomeIcon icon={I.faChevronRight} className="ml-2 text-xs text-gold"/></span></span>
</button>
<div className="border-b border-navy/10 px-1 py-4"><p className="text-[.68rem] tracking-[.18em] uppercase text-gold">{photo.category}</p><h3 className="mt-1 font-serif text-lg leading-snug text-navy">{photo.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate">{photo.description}</p></div>
</motion.article>)}</AnimatePresence></motion.div>
<AnimatePresence>{selected&&<motion.div key="gallery-lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={event=>{if(event.target===event.currentTarget)setSelected(null)}} className="fixed inset-0 z-[60] flex items-center justify-center bg-[#07101e]/95 p-4 md:p-8" role="dialog" aria-modal="true" aria-label={selected.title}>
<button type="button" onClick={()=>setSelected(null)} aria-label="Close photograph" className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-white/30 text-white transition-colors hover:border-gold hover:text-gold"><FontAwesomeIcon icon={I.faXmark}/></button>
{visible.length>1&&<><button type="button" onClick={()=>moveSelected(-1)} aria-label="Previous photograph" className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 bg-navy/50 text-white transition-colors hover:border-gold hover:text-gold md:left-6"><FontAwesomeIcon icon={I.faChevronLeft}/></button><button type="button" onClick={()=>moveSelected(1)} aria-label="Next photograph" className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/30 bg-navy/50 text-white transition-colors hover:border-gold hover:text-gold md:right-6"><FontAwesomeIcon icon={I.faChevronRight}/></button></>}
<motion.figure key={selected.src} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="flex max-h-full w-full max-w-5xl flex-col items-center"><img src={encodeURI(selected.src)} alt={selected.alt} className="max-h-[72vh] max-w-full object-contain"/><figcaption className="mt-5 max-w-2xl text-center"><p className="text-[.68rem] tracking-[.2em] uppercase text-gold">{selected.category} · {selectedIndex+1} / {visible.length}</p><h3 className="mt-2 font-serif text-2xl text-white">{selected.title}</h3><p className="mt-2 text-sm text-white/70">{selected.description}</p></figcaption></motion.figure>
</motion.div>}</AnimatePresence>
</Section>)
}

export const Contact=()=>(<Section id="contact" dark><SectionHeading light eyebrow="Contact" title="Get in Touch"/>
<div className="grid md:grid-cols-2 gap-10 items-end"><div className="space-y-6"><div><p className="text-xs tracking-[.2em] uppercase text-gold">Name</p><p className="font-serif text-2xl">{site.name}</p></div><div><p className="text-xs tracking-[.2em] uppercase text-gold">Location</p><p>Kathmandu, Nepal</p></div>
<div><p className="text-xs tracking-[.2em] uppercase text-gold">Email</p><a className="hover:text-gold break-all" href={'mailto:'+site.email}>{site.email}</a></div><div><p className="text-xs tracking-[.2em] uppercase text-gold">Telephone</p><a className="hover:text-gold" href={site.phoneHref}>{site.phone}</a></div></div>
<div className="flex flex-wrap gap-4"><a href={'mailto:'+site.email} className="bg-gold text-navy px-6 py-3 text-sm hover:bg-white transition-colors"><FontAwesomeIcon icon={I.faEnvelope} className="mr-2"/>Send an Email</a><a href={site.cv} download className="border border-white/40 px-6 py-3 text-sm hover:border-gold hover:text-gold transition-colors"><FontAwesomeIcon icon={I.faDownload} className="mr-2"/>Download CV</a></div></div></Section>)

export const Footer=()=>(<footer className="bg-[#0A1424] text-white/70 py-12"><div className="mx-auto max-w-6xl px-5 md:px-8 grid md:grid-cols-3 gap-8 text-sm">
<div><p className="tracking-[.25em] text-white">HARISHARAN PUDASAINI</p><p className="mt-2">Public Administration &amp; Governance Leader</p></div>
<ul className="flex flex-wrap gap-x-5 gap-y-2">{nav.map(n=><li key={n}><a className="hover:text-gold" href={'#'+navTargets[n]}>{n}</a></li>)}</ul>
<div className="md:text-right"><a className="hover:text-gold" href={'mailto:'+site.email}>{site.email}</a><p className="mt-2">© {new Date().getFullYear()} Harisharan Pudasaini</p><a href="#home" className="inline-block mt-3 text-gold hover:text-white"><FontAwesomeIcon icon={I.faArrowUp} className="mr-2"/>Back to top</a></div></div></footer>)
