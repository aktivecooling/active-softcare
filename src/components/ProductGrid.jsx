import ProductCard from './ProductCard'; import {Reveal} from './Reveal'
export default function ProductGrid({items}){
 if(!items.length) return <p className="py-16 text-center text-maroon/70">No products match your search.</p>
 return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((p,i)=><Reveal key={p.slug} delay={(i%3)*.08} className="h-full"><ProductCard p={p}/></Reveal>)}</div>}
