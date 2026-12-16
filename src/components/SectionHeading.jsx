import {Reveal} from './Reveal'
export default function SectionHeading({title,sub,center=true,light}){
 return <Reveal className={`mb-12 max-w-2xl ${center?'mx-auto text-center':''}`}><h2 className={`text-3xl font-bold md:text-5xl ${light?'text-white':''}`}>{title}</h2><span className={`mt-4 block h-1 w-16 rounded bg-gradient-to-r from-red to-gold ${center?'mx-auto':''}`}/>{sub&&<p className={`mt-4 text-lg ${light?'text-white/80':'text-maroon/70'}`}>{sub}</p>}</Reveal>}
