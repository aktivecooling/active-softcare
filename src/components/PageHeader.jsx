import {motion} from 'framer-motion'; import Visual from './Visual'
export default function PageHeader({title,sub,cat}){
 return <section className="relative overflow-hidden bg-gradient-to-br from-blush via-cream to-blush">
 <motion.span className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/60" animate={{scale:[1,1.1,1]}} transition={{repeat:Infinity,duration:7}}/>
 <div className="wrap relative grid items-center gap-6 py-12 md:grid-cols-[1.4fr_1fr] md:py-16"><div>
 <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="text-4xl font-bold md:text-6xl">{title}</motion.h1>
 <motion.p initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.15,duration:.6}} className="mt-3 max-w-xl text-lg text-maroon/70">{sub}</motion.p></div>
 <Visual cat={cat} className="hidden h-56 rounded-[2rem] md:grid"/></div></section>}
