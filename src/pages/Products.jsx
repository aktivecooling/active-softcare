import {useState,useMemo} from 'react'; import {useSearchParams} from 'react-router-dom'; import {Helmet} from 'react-helmet-async'; import {Search} from 'lucide-react'
import ProductGrid from '../components/ProductGrid'; import PageHeader from '../components/PageHeader'; import {categories,products} from '../data/products'
export default function Products(){
 const [sp,setSp]=useSearchParams(); const cat=sp.get('cat')||'all'; const [q,setQ]=useState('')
 const items=useMemo(()=>products.filter(p=>(cat==='all'||p.category===cat)&&(p.name+p.short+p.tags.join()).toLowerCase().includes(q.toLowerCase())),[cat,q])
 const chip=a=>`rounded-full px-4 py-2 text-sm font-semibold ${a?'bg-red text-white':'bg-white hover:bg-blush'}`
 return <><PageHeader title="Explore Our Tissue Collection." sub="Discover quality tissue products designed for everyday comfort, hygiene, and convenience." cat="facial"/><section className="wrap py-14"><Helmet><title>Products | AKTIVE SoftCare</title><meta name="description" content="Browse AKTIVE SoftCare tissue products."/></Helmet>
 <div className="relative max-w-md"><Search className="absolute left-4 top-3.5 text-maroon/40" size={18}/><input aria-label="Search products" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products" className="w-full rounded-full border border-maroon/15 bg-white py-3 pl-11 pr-4"/></div>
 <div className="my-6 flex flex-wrap gap-2"><button className={chip(cat==='all')} onClick={()=>setSp({})}>All Products</button>{categories.map(c=><button key={c.slug} className={chip(cat===c.slug)} onClick={()=>setSp({cat:c.slug})}>{c.name}</button>)}</div>
 <ProductGrid items={items}/></section></>}
