import {motion,useReducedMotion} from 'framer-motion'
const Defs=()=><defs>
<linearGradient id="p" x1="0" x2="1"><stop offset="0" stopColor="#F2CFC7"/><stop offset=".45" stopColor="#fff"/><stop offset="1" stopColor="#EDC4BB"/></linearGradient>
<linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0566B"/><stop offset="1" stopColor="#D3122F"/></linearGradient>
<linearGradient id="k" x1="0" x2="1"><stop offset="0" stopColor="#E8CBA0"/><stop offset=".5" stopColor="#CFA06C"/><stop offset="1" stopColor="#B98A55"/></linearGradient></defs>
const Label=({x,y,w=140,h=64,s=1})=><g><rect x={x} y={y} width={w} height={h} rx="12" fill="#fff" opacity=".96"/>
<text x={x+w/2} y={y+h*.5} textAnchor="middle" fontFamily="Georgia,serif" fontWeight="700" fontSize={20*s} fill="#D3122F">AKTIVE</text>
<text x={x+w/2} y={y+h*.78} textAnchor="middle" fontFamily="Georgia,serif" fontStyle="italic" fontSize={14*s} fill="#3E0812">SoftCare</text></g>
const Roll=({x,y,w,h,band='#D3122F',paper='url(#p)',top='#fff',core='#CFA06C'})=>{const ry=w*.2;return <g>
<ellipse cx={x+w/2} cy={y+h} rx={w/2} ry={ry} fill={paper}/><rect x={x} y={y} width={w} height={h} fill={paper}/>
{band&&<rect x={x} y={y+h*.42} width={w} height={h*.14} fill={band}/>}
<ellipse cx={x+w/2} cy={y} rx={w/2} ry={ry} fill={top} stroke="#E2B5AB"/><ellipse cx={x+w/2} cy={y} rx={w*.17} ry={ry*.5} fill={core}/></g>}
const Carton=({x,y,w=110,h=70})=><g><rect x={x} y={y} width={w} height={h} fill="url(#k)"/>
<polygon points={`${x},${y} ${x+25},${y-22} ${x+w+25},${y-22} ${x+w},${y}`} fill="#E8CBA0"/>
<polygon points={`${x+w},${y} ${x+w+25},${y-22} ${x+w+25},${y+h-22} ${x+w},${y+h}`} fill="#B98A55"/>
<rect x={x} y={y+h*.35} width={w} height="14" fill="#D3122F"/><text x={x+w/2} y={y+h*.35+11} textAnchor="middle" fontFamily="Georgia,serif" fontWeight="700" fontSize="10" fill="#fff">AKTIVE SoftCare</text></g>
const Facial=()=><g>
<polygon points="70,120 120,85 340,85 290,120" fill="#F0566B"/><polygon points="150,112 185,94 270,94 235,112" fill="#8E0B20"/>
<path d="M170 108 C160 60 190 50 200 78 C210 45 245 55 235 100 Z" fill="#fff" stroke="#EBC2B9"/>
<polygon points="290,120 340,85 340,200 290,235" fill="#A60C25"/><rect x="70" y="120" width="220" height="115" rx="8" fill="url(#r)"/><Label x={110} y={145}/></g>
const Toilet=()=><g><Roll x={95} y={150} w={95} h={85}/><Roll x={195} y={150} w={95} h={85}/><Roll x={145} y={72} w={95} h={85}/></g>
const Kitchen=()=><g><Roll x={110} y={60} w={90} h={170} band="#F0566B"/><Roll x={210} y={90} w={85} h={140}/></g>
const Pocket=()=><g><g transform="rotate(-8 150 160)"><path d="M125 72 C118 38 152 38 152 70Z" fill="#fff" stroke="#EBC2B9"/><rect x="95" y="70" width="110" height="165" rx="14" fill="url(#r)"/><Label x={105} y={125} w={90} h={56} s={.8}/></g>
<g transform="rotate(9 270 170)"><rect x="215" y="90" width="105" height="150" rx="14" fill="#fff" stroke="#EBC2B9"/><rect x="215" y="90" width="105" height="34" rx="14" fill="#D3122F"/><Label x={222} y={140} w={90} h={56} s={.8}/></g></g>
const Napkins=()=><g>{[42,28,14,0].map((d,i)=><g key={d}>
<polygon points={`90,${150+d} 200,${200+d} 200,${214+d} 90,${164+d}`} fill="#F3C6BD"/><polygon points={`200,${200+d} 310,${150+d} 310,${164+d} 200,${214+d}`} fill="#EBB5AB"/>
<polygon points={`90,${150+d} 200,${200+d} 310,${150+d} 200,${100+d}`} fill={i%2?'#FFD9D2':'#fff'} stroke="#EBC2B9"/></g>)}
<polygon points="200,125 250,150 200,175 150,150" fill="#F0566B" opacity=".85"/><circle cx="200" cy="150" r="9" fill="#E8A200"/></g>
const Jumbo=()=><Roll x={110} y={75} w={180} h={140} band="#3E0812"/>
const Industrial=()=><Roll x={120} y={75} w={160} h={130} paper="url(#k)" top="#EBD3B0" band="#3E0812" core="#8E0B20"/>
const Bulk=()=><g><Carton x={60} y={170}/><Carton x={205} y={170}/><Carton x={130} y={100}/></g>
const HeroArt=()=><g><g transform="translate(150 15) scale(.78)"><Kitchen/></g><g transform="translate(-35 45) scale(.82)"><Facial/></g>
<g transform="translate(95 135) scale(.5)"><Toilet/></g><g transform="translate(215 150) scale(.5)"><Pocket/></g></g>
const ART={facial:Facial,toilet:Toilet,kitchen:Kitchen,pocket:Pocket,napkins:Napkins,jumbo:Jumbo,industrial:Industrial,bulk:Bulk,hero:HeroArt}
export default function ProductArt({cat='hero'}){
 const reduce=useReducedMotion(); const Art=ART[cat]||HeroArt
 return <motion.svg viewBox="0 0 400 300" aria-hidden="true" className="relative h-full w-full p-3 transition-transform duration-500 group-hover:scale-105" animate={reduce?undefined:{y:[0,-7,0]}} transition={{repeat:Infinity,duration:5.5,ease:'easeInOut'}}>
 <Defs/><ellipse cx="200" cy="268" rx="150" ry="13" fill="#3E0812" opacity=".12"/><Art/></motion.svg>}
