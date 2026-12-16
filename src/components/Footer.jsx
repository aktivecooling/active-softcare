import {Link} from 'react-router-dom'; import Logo from './Logo'; import {company} from '../data/company'; import {categories} from '../data/products'
export default function Footer(){
 return <footer className="bg-maroon text-white/80"><div className="wrap grid gap-10 py-14 md:grid-cols-4">
 <div><Link to="/" aria-label="AKTIVE SoftCare home" className="inline-block rounded-2xl bg-white p-3"><Logo className="h-16"/></Link><p className="mt-4 font-hand text-2xl text-gold">{company.tagline}</p><p className="mt-2 text-sm">{company.description}</p></div>
 <div><h3 className="mb-3 text-lg text-white">Quick Links</h3>{[['/','Home'],['/about','About Us'],['/products','Products'],['/sustainability','Sustainability'],['/faq','FAQ'],['/contact','Contact']].map(([t,l])=><Link key={t} to={t} className="block py-1 hover:text-white">{l}</Link>)}</div>
 <div><h3 className="mb-3 text-lg text-white">Categories</h3>{categories.map(c=><Link key={c.slug} to={`/products?cat=${c.slug}`} className="block py-1 text-sm hover:text-white">{c.name}</Link>)}</div>
 <div><h3 className="mb-3 text-lg text-white">Contact</h3><p className="text-sm">{company.phone}<br/>{company.email}<br/>{company.address}</p><div className="mt-3 flex gap-4 text-sm">{company.social.map(s=><a key={s.label} href={s.url} className="underline">{s.label}</a>)}</div></div></div>
 <p className="border-t border-white/10 py-5 text-center text-sm">© {new Date().getFullYear()} {company.name}. All rights reserved.</p></footer>}
