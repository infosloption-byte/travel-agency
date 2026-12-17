import {calculateLine,reviewCart,addDays} from "./phase2.js";
export function addPlanningDestination(ids,id){return ids.includes(id)?ids:[...ids,id]}
export function planningDestinations(ids,catalog){return ids.map(id=>catalog.find(x=>x.id===id&&x.kind==="destinations")).filter(Boolean)}
export function cartCount(cart,ids,catalog){return cart.length+planningDestinations(ids,catalog).length}
export function quickServiceLines(item,bundle,form,catalog,idFactory=()=>crypto.randomUUID()){const items=bundle?bundle.items.map(id=>catalog.find(x=>x.id===id)):[item];if(!items.length)throw Error("Listing no longer available.");const days=Number(form.days||1);if(bundle&&(!Number.isInteger(days)||days<1||days>21))throw Error("Choose 1–21 days.");return items.map(x=>({...calculateLine(x,{...form,days,end:bundle?addDays(form.date,days):form.end}),id:idFactory(),...(bundle?{bundleId:bundle.id}:{})}))}
export function validateQuickAdd(cart,lines,catalog){const reviewed=reviewCart([...cart,...lines],catalog).slice(cart.length);const bad=reviewed.find(l=>l.error);if(bad)throw Error(bad.error);return reviewed}
