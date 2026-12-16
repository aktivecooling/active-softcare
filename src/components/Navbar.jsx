import {useState} from 'react'; import {motion} from 'framer-motion'; import {NavLink,Link} from 'react-router-dom'; import {Menu,X} from 'lucide-react'; import Logo from './Logo'
const links=[['/','Home'],['/about','About Us'],['/products','Products'],['/sustainability','Sustainability'],['/faq','FAQ'],['/contact','Contact']]
export default function Navbar(){
 const [o,setO]=useState(false)
 const cls=({isActive})=>`font-semibold transition hover:text-red ${isActive?'text-red':''}`
 return <><div className="bg-red px-4 py-2 text-center text-sm font-medium text-white">AKTIVE SoftCare – Premium Tissue Solutions for Everyday Comfort</div>
 <header className="sticky top-0 z-40 bg-white shadow-sm"><div className="wrap flex items-center justify-between py-2">
 <Link to="/" aria-label="AKTIVE SoftCare home"><Logo/></Link>
 <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">{links.slice(0,5).map(([to,l])=><NavLink key={to} to={to} end={to==='/'} className={cls}>{({isActive})=><span className="relative">{l}{isActive&&<motion.span layoutId="nav-ul" className="absolute -bottom-1 left-0 h-0.5 w-full bg-red"/>}</span>}</NavLink>)}<Link to="/contact" className="btn-red !py-2">Contact Us</Link></nav>
 <button className="lg:hidden" aria-label="Toggle menu" aria-expanded={o} onClick={()=>setO(!o)}>{o?<X/>:<Menu/>}</button></div>
 {o&&<nav className="border-t bg-white px-5 pb-5 lg:hidden">{links.map(([to,l])=><NavLink key={to} to={to} end={to==='/'} onClick={()=>setO(false)} className={({isActive})=>`block py-3 font-semibold ${isActive?'text-red':''}`}>{l}</NavLink>)}</nav>}</header></>}
