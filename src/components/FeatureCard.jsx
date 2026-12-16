import {motion} from 'framer-motion'; import {Reveal} from './Reveal'
export default function FeatureCard({icon:Icon,title,text,delay=0}){
 return <Reveal delay={delay} className="h-full"><motion.div whileHover={{y:-6}} className="h-full rounded-3xl bg-white p-6 shadow-sm transition-shadow hover:shadow-xl hover:shadow-red/10">
 <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blush text-red"><Icon size={24}/></span><h3 className="mt-4 text-xl font-bold">{title}</h3>{text&&<p className="mt-1 text-maroon/70">{text}</p>}</motion.div></Reveal>}
