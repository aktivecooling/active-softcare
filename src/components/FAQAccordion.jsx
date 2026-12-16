import {useState} from 'react'; import {motion,AnimatePresence} from 'framer-motion'; import {ChevronDown} from 'lucide-react'
export default function FAQAccordion({items}){
 const [open,setOpen]=useState(0)
 return <div className="space-y-3">{items.map(f=><div key={f.id} className="rounded-2xl bg-white shadow-sm">
 <button aria-expanded={open===f.id} onClick={()=>setOpen(open===f.id?null:f.id)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-lg font-bold">{f.q}<ChevronDown className={`shrink-0 transition ${open===f.id?'rotate-180':''}`}/></button>
 <AnimatePresence initial={false}>{open===f.id&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden"><p className="px-5 pb-5 text-maroon/75">{f.a}</p></motion.div>}</AnimatePresence></div>)}</div>}
