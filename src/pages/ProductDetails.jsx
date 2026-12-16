import {useParams,Link,Navigate} from 'react-router-dom'; import {Helmet} from 'react-helmet-async'
import Visual from '../components/Visual'; import ProductCard from '../components/ProductCard'; import PricingCards from '../components/PricingCards'; import {products,categories} from '../data/products'
export default function ProductDetails(){
 const {slug}=useParams(); const p=products.find(x=>x.slug===slug); if(!p) return <Navigate to="/products" replace/>
 const cat=categories.find(c=>c.slug===p.category)?.name; const related=[...products.filter(x=>x.category===p.category&&x.slug!==slug),...products.filter(x=>x.category!==p.category&&x.slug!==slug)].slice(0,3)
 return <div className="wrap py-14"><Helmet><title>{p.name} | AKTIVE SoftCare</title><meta name="description" content={p.short}/><meta property="og:title" content={p.name}/></Helmet>
 <div className="grid gap-10 md:grid-cols-2"><div><Visual cat={p.category} src={p.image} alt={p.name} className="h-96 w-full rounded-3xl"/><div className="mt-3 grid grid-cols-4 gap-3">{[0,1,2,3].map(i=><Visual key={i} cat={p.category} src={p.gallery[i]} alt={`${p.name} view ${i+1}`} className="h-20 w-full rounded-xl"/>)}</div></div>
 <div><p className="font-semibold text-coral">{cat}</p><h1 className="text-4xl font-bold md:text-5xl">{p.name}</h1><p className="mt-3 text-lg text-maroon/75">{p.short}</p>
 <ul className="mt-5 list-disc pl-5">{Object.values(p.features).map(f=><li key={f}>{f}</li>)}</ul>
 {p.variants.length>0&&<p className="mt-4"><strong>Variants:</strong> {p.variants.join(' · ')}</p>}
 <Link to={`/contact?product=${p.slug}`} className="btn-red mt-8">Contact for Product Information</Link></div></div>
 {p.pricing&&<><h2 className="mt-16 mb-6 text-3xl font-bold">Wholesale Pricing</h2><PricingCards product={p}/></>}
 <h2 className="mt-16 text-3xl font-bold">Product Description</h2><p className="mt-2 max-w-3xl text-maroon/75">{p.description}</p>
 <h2 className="mt-12 text-3xl font-bold">Key Features</h2><div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{Object.entries(p.features).map(([k,v])=><div key={k} className="rounded-2xl bg-white p-4"><h3 className="font-bold text-red">{k}</h3><p className="text-sm">{v}</p></div>)}</div>
 <h2 className="mt-12 text-3xl font-bold">Technical Specifications</h2><div className="mt-4 overflow-x-auto rounded-2xl bg-white"><table className="w-full text-left"><tbody>{Object.entries(p.specs).map(([k,v])=><tr key={k} className="border-b last:border-0"><th className="w-1/3 p-4 font-semibold">{k}</th><td className="p-4 text-maroon/70">{v}</td></tr>)}</tbody></table></div>
 <h2 className="mt-12 text-3xl font-bold">Applications</h2><div className="mt-4 flex flex-wrap gap-3">{p.apps.map(a=><span key={a} className="rounded-full bg-blush px-4 py-2">{a}</span>)}</div>
 <h2 className="mt-12 text-3xl font-bold">Related Products</h2><div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map(r=><ProductCard key={r.slug} p={r}/>)}</div>
 <div className="mt-14 rounded-3xl bg-maroon p-8 text-center text-white"><h2 className="text-2xl font-bold">Need specifications or a quote?</h2><Link to={`/contact?product=${p.slug}`} className="btn-red mt-4">Contact Us</Link></div></div>}
