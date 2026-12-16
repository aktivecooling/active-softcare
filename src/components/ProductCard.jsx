import {Link} from 'react-router-dom'; import {motion} from 'framer-motion'; import Visual from './Visual'; import {categories,inr} from '../data/products'
export default function ProductCard({p}){
 const cat=categories.find(c=>c.slug===p.category)?.name, t=p.pricing?.tiers[0]
 return <motion.article whileHover={{y:-4}} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-md shadow-maroon/5">
 <div className="relative"><Visual cat={p.category} src={p.image} alt={p.name} className="h-52 w-full"/>{p.badges[0]&&<span className="absolute left-3 top-3 rounded-full bg-red px-3 py-1 text-xs font-semibold text-white">{p.badges[0]}</span>}</div>
 <div className="flex flex-1 flex-col p-5"><p className="text-sm font-semibold text-coral">{cat}</p><h3 className="text-xl font-bold">{p.name}</h3><p className="mt-1 text-maroon/70">{p.short}</p>
 {t&&<p className="mt-3 font-semibold text-red">{inr(t.price)} / box <span className="font-normal text-maroon/60">· {p.pricing.pieces} pcs · MOQ {t.moq.toLocaleString('en-IN')} boxes</span></p>}
 <div className="mt-3 flex flex-wrap gap-2">{p.tags.map(x=><span key={x} className="rounded-full bg-blush px-3 py-1 text-xs">{x}</span>)}</div>
 <Link to={`/products/${p.slug}`} className="btn-red mt-5 self-start">View Details</Link></div></motion.article>}
