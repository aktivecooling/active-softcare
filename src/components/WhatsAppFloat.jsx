import {motion} from 'framer-motion'; import {MessageCircle,Phone,Mail} from 'lucide-react'; import {company as c} from '../data/company'
const items=[{l:'Chat on WhatsApp',I:MessageCircle,href:`https://wa.me/${c.whatsapp}?text=${encodeURIComponent('Hello AKTIVE SoftCare, I would like to know more about your tissue products.')}`,bg:'bg-[#25D366]',pulse:true},
{l:'Call Us',I:Phone,href:`tel:${c.phone}`,bg:'bg-red'},{l:'Email Us',I:Mail,href:`mailto:${c.email}`,bg:'bg-maroon'}]
export default function WhatsAppFloat(){
 return <div className="fixed right-0 top-1/2 z-50 -translate-y-1/2"><motion.aside aria-label="Quick contact" initial={{x:80,opacity:0}} animate={{x:0,opacity:1}} transition={{delay:1,type:'spring',stiffness:120}} className="flex flex-col gap-2">
 {items.map(({l,I,href,bg,pulse})=><a key={l} href={href} aria-label={l} target={pulse?'_blank':undefined} rel="noreferrer" className={`relative flex h-12 w-12 items-center overflow-hidden rounded-l-2xl text-white shadow-lg transition-all duration-300 hover:w-48 focus-visible:w-48 ${bg}`}>
 {pulse&&<span className="absolute left-0 h-12 w-12 animate-ping rounded-full bg-white/30"/>}
 <span className="relative grid h-12 w-12 shrink-0 place-items-center"><I size={22}/></span><span className="whitespace-nowrap pr-4 text-sm font-semibold">{l}</span></a>)}</motion.aside></div>}
