import ProductArt from './ProductArt'
// Real photo if `src` is set (see data/products.js), else an illustrated product graphic.
export default function Visual({src,alt='',className='',cat='hero'}){
  if(src) return <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`}/>
  return <div role={alt?'img':undefined} aria-label={alt||undefined} aria-hidden={!alt} className={`group relative grid place-items-center overflow-hidden bg-gradient-to-br from-blush via-cream to-blush ${className}`}>
  <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/60"/><span className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-red/10"/><ProductArt cat={cat}/></div>}
