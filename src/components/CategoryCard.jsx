import {Link} from 'react-router-dom'; import {motion} from 'framer-motion'; import Visual from './Visual'
export default function CategoryCard({c}){
 return <motion.div whileHover={{y:-4}}><Link to={`/products?cat=${c.slug}`} className="group block overflow-hidden rounded-3xl bg-blush">
 <Visual cat={c.slug} alt={c.name} className="h-40 w-full"/><div className="p-5"><h3 className="text-xl font-bold">{c.name}</h3><p className="mt-1 text-sm text-maroon/70">{c.desc}</p><span className="mt-3 inline-block font-semibold text-red">Explore Products</span></div></Link></motion.div>}
