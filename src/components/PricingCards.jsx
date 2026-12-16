import {Link} from 'react-router-dom'; import {Check} from 'lucide-react'; import {Reveal} from './Reveal'; import {inr} from '../data/products'
export default function PricingCards({product}){
 const pr=product.pricing
 return <div><div className="grid gap-6 md:grid-cols-2">{pr.tiers.map((t,i)=><Reveal key={t.name} delay={i*.1} className="h-full"><div className={`relative flex h-full flex-col rounded-3xl p-7 ${i?'bg-maroon text-white':'bg-white shadow-md'}`}>
 {i===1&&<span className="absolute -top-3 right-6 rounded-full bg-gold px-3 py-1 text-xs font-bold text-maroon">Your Brand</span>}
 <h3 className="text-xl font-bold">{t.name}</h3><p className={`mt-1 text-sm ${i?'text-white/70':'text-maroon/60'}`}>{t.desc}</p>
 <p className="mt-5 font-display text-5xl font-bold">{inr(t.price)}<span className="text-lg font-normal opacity-70"> / box</span></p>
 <ul className="mt-5 space-y-2 text-sm">{[`${pr.pieces} pieces per box`,`Minimum order quantity: ${t.moq.toLocaleString('en-IN')} boxes`,`Minimum order value: ${inr(t.minValue)}`].map(x=><li key={x} className="flex gap-2"><Check size={18} className={i?'text-gold':'text-eco'}/>{x}</li>)}</ul>
 <Link to={`/contact?product=${product.slug}&type=${i?'custom':'regular'}`} className={`${i?'btn bg-white text-red':'btn-red'} mt-6 self-start`}>Request a Quote</Link></div></Reveal>)}</div>
 <p className="mt-4 text-sm text-maroon/60">Wholesale (B2B) pricing per box. Please contact us to confirm current pricing, taxes and delivery.</p></div>}
