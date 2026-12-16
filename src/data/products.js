export const inr=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n)
export const categories=[
 {slug:'facial',name:'Facial Tissues',desc:'Gentle, soft tissues for everyday comfort.'},
 {slug:'toilet',name:'Toilet Tissues',desc:'Soft, reliable rolls for every home.'},
 {slug:'kitchen',name:'Kitchen Towels',desc:'Absorbent towels for kitchen clean-ups.'},
 {slug:'pocket',name:'Pocket Tissues',desc:'Compact packs for on-the-go freshness.'},
 {slug:'napkins',name:'Paper Napkins',desc:'Table-ready napkins for homes and eateries.'},
 {slug:'jumbo',name:'Jumbo Tissue Rolls',desc:'Large-format rolls for high-use spaces.'},
 {slug:'industrial',name:'Industrial Tissue Products',desc:'Heavy-duty rolls for workplaces.'},
 {slug:'bulk',name:'Bulk & Commercial Tissue Products',desc:'Supply solutions for businesses.'}]
// Drop photos into src/assets/products named <slug>.jpg (main) and <slug>-2.jpg, <slug>-3.jpg ... (gallery).
const imgs=import.meta.glob('../assets/products/*.{jpg,jpeg,png,webp}',{eager:true,import:'default'})
const find=n=>Object.entries(imgs).find(([k])=>k.split('/').pop().replace(/\.\w+$/,'')===n)?.[1]||null
const TBC='To be confirmed'
const baseSpecs={'Product Material':TBC,Ply:TBC,GSM:TBC,'Sheet Dimensions':TBC,'Sheet Count':TBC,'Roll Length':TBC,Embossing:TBC,Colour:TBC,'Packaging Type':TBC,'Available Variants':TBC}
const mk=(slug,name,cat,short,tags,apps,badges=[],extra={})=>({slug,name,category:cat,short,tags,apps,badges,image:find(slug),gallery:[2,3,4].map(n=>find(`${slug}-${n}`)).filter(Boolean),
 description:`${short} Full product description to be provided by AKTIVE SoftCare.`,
 features:{Softness:'Soft feel',Absorbency:'Absorbent',Strength:'Reliable strength',Hygiene:'Hygienically packed',Convenience:'Easy to use'},
 specs:baseSpecs,variants:[],pricing:standardPricing,...extra})
const H='Homes',O='Offices',Ho='Hotels',R='Restaurants',C='Commercial Facilities',I='Industrial Applications'
// FACIAL TISSUE PRICING – edit here. (Note: check the minimum order values against MOQ x price.)
const standardPricing={pieces:80,tiers:[
 {name:'Regular Product',desc:'Standard AKTIVE SoftCare packaging.',price:100,moq:5000,minValue:50000},
 {name:'Customised Branding / Printing',desc:'Your logo, brand name or design on the packaging.',price:200,moq:5000,minValue:100000}]}
const facialPricing={pieces:80,tiers:[
 {name:'Regular Product',desc:'Standard AKTIVE SoftCare packaging.',price:100,moq:5000,minValue:50000},
 {name:'Customised Branding / Printing',desc:'Your logo, brand name or design on the packaging.',price:200,moq:5000,minValue:100000}]}
export const products=[
 mk('facial-tissue-box','Facial Tissue Box','facial','Soft box tissues for everyday comfort. 80 pieces per box, available with your own branding.',['Soft','80 pcs / box','Custom branding'],[H,O,Ho],['Custom Branding Available'],
  {pricing:facialPricing,variants:['Regular','Customised Branding / Printing'],
   specs:{...baseSpecs,'Sheet Count':'80 pieces per box','Packaging Type':'Box','Available Variants':'Regular; Customised branding / printing'}}),
 mk('premium-toilet-roll','Premium Toilet Tissue Roll','toilet','Comfortable, dependable toilet rolls.',['Soft','Hygienic'],[H,O,Ho,C]),
 mk('kitchen-paper-towels','Kitchen Paper Towels','kitchen','Absorbent towels for spills and clean-ups.',['Absorbent','Strong'],[H,R,C]),
 mk('pocket-tissue-pack','Pocket Tissue Pack','pocket','Handy packs to carry anywhere.',['Compact','Portable'],[H,O]),
 mk('paper-napkins','Paper Napkins','napkins','Neat napkins for the table.',['Convenient'],[H,R,Ho]),
 mk('jumbo-tissue-roll','Jumbo Tissue Roll','jumbo','Large rolls for busy washrooms.',['High capacity'],[O,Ho,C],['Commercial Use']),
 mk('industrial-tissue-roll','Industrial Tissue Roll','industrial','Sturdy tissue for workshop use.',['Durable'],[I,C],['Commercial Use']),
 mk('bulk-commercial-supply','Bulk Commercial Supply','bulk','Bulk tissue supply for businesses.',['Bulk','Custom'],[Ho,R,C,I],['Commercial Use'])]
