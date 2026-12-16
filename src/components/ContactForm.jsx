import {useState} from 'react'; import {useSearchParams} from 'react-router-dom'; import {products} from '../data/products'
const base={name:'',company:'',email:'',phone:'',product:'',type:'General Inquiry',message:''}
const TYPES=['General Inquiry','Product Information','Bulk / Commercial','Custom Branding / Printing','Other']
const f="w-full rounded-xl border border-maroon/15 bg-white px-4 py-3 focus:border-red focus:outline-none"
export default function ContactForm(){
 const [sp]=useSearchParams(); const t=sp.get('type')
 const [v,setV]=useState({...base,product:products.find(p=>p.slug===sp.get('product'))?.name||'',type:t==='custom'?'Custom Branding / Printing':t==='regular'?'Bulk / Commercial':'General Inquiry'})
 const [err,setErr]=useState({}),[done,setDone]=useState(false)
 const set=k=>e=>setV({...v,[k]:e.target.value})
 const submit=e=>{e.preventDefault();const x={}
  if(v.name.trim().length<2)x.name='Please enter your name.'
  if(!/^\S+@\S+\.\S+$/.test(v.email))x.email='Enter a valid email.'
  if(v.phone&&!/^[+\d\s-]{7,15}$/.test(v.phone))x.phone='Enter a valid phone number.'
  if(v.message.trim().length<10)x.message='Message should be at least 10 characters.'
  setErr(x); setDone(false); if(!Object.keys(x).length){setDone(true);setV(base)}}
 const field=(k,label,input)=><label className="block"><span className="mb-1 block text-sm font-semibold">{label}</span>{input}{err[k]&&<span className="text-sm text-red">{err[k]}</span>}</label>
 const txt=(k,label,type='text')=>field(k,label,<input type={type} className={f} value={v[k]} onChange={set(k)}/>)
 return <form onSubmit={submit} noValidate className="grid gap-4 rounded-3xl bg-white p-6 shadow-md md:grid-cols-2">
 {txt('name','Full Name *')}{txt('company','Company Name')}{txt('email','Email *','email')}{txt('phone','Phone Number','tel')}
 {field('product','Interested Product',<select className={f} value={v.product} onChange={set('product')}><option value="">Select a product</option>{products.map(p=><option key={p.slug}>{p.name}</option>)}</select>)}
 {field('type','Inquiry Type',<select className={f} value={v.type} onChange={set('type')}>{TYPES.map(x=><option key={x}>{x}</option>)}</select>)}
 <div className="md:col-span-2">{field('message','Message *',<textarea rows="4" className={f} value={v.message} onChange={set('message')}/>)}</div>
 <div className="md:col-span-2"><button className="btn-red">Send Inquiry</button>
 {done&&<p role="status" className="mt-4 rounded-xl bg-eco/10 p-4 text-eco">Thank you! Demo only: this form is not connected to an email or backend service, so nothing was sent.</p>}</div></form>}
