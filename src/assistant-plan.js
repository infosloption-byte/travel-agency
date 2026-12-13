import {createPlan} from "./planner.js";
import {guides} from "./destination-data.js";
import {enrichGuide} from "./editorial.js";
export const assistantDefaults={days:7,travelers:2,budget:1200,interest:"Balanced",pace:"Relaxed",start:"",stops:[],places:[]};
const bound=(v,min,max,fallback)=>Math.max(min,Math.min(max,Math.floor(Number(v)||fallback)));
export function interpretRequest(input,previous=assistantDefaults,names=Object.keys(guides)){
 const q=String(input).toLowerCase();const next={...previous};
 const duration=q.match(/\b(\d+)\s*[- ]?\s*days?\b/);const week=q.match(/\b(\d+)\s*weeks?\b/);const people=q.match(/\b(\d+)\s*(?:travelers|travellers|people|persons|adults|guests)\b/);const money=q.match(/(?:usd\s*|\$\s*)(\d[\d,]*(?:\.\d+)?)/)||q.match(/\b(\d[\d,]*(?:\.\d+)?)\s*(?:usd|dollars)\b/);
 if(duration||week)next.days=bound(duration?duration[1]:Number(week[1])*7,2,21,7);if(people)next.travelers=bound(people[1],1,9,2);if(money)next.budget=Math.max(1,Number(money[1].replaceAll(",",""))||1200);
 const interests=[["Wildlife",/\b(wildlife|safari|leopards?|elephants?)\b/],["Coast",/\b(beach|beaches|surf|coast|ocean)\b/],["Heritage",/\b(history|heritage|temple|temples|culture|cultural)\b/],["Nature",/\b(hiking|mountains?|tea|nature|waterfalls?)\b/]].filter(([,re])=>re.test(q));
 if(interests.length)next.interest=interests.length>1?"Balanced":interests[0][0];
 if(/\b(relaxed|slow|relaxing)\b/.test(q))next.pace="Relaxed";else if(/\b(active|fast-paced|adventure)\b/.test(q))next.pace="Active";
 const found=names.map(name=>({name,index:q.indexOf(name.toLowerCase())})).filter(x=>x.index>=0).sort((a,b)=>a.index-b.index).map(x=>x.name);
 if(found.length)next.stops=[...new Set(found)];
 return next;
}
export function buildAssistantPlan(form,catalog,overrides={}){
 const available=catalog.filter(x=>x.active!==false);const names=[...new Set(available.filter(x=>x.kind==="destinations").map(x=>x.location))];const count=bound(form.days,2,21,7),travelers=bound(form.travelers,1,9,2),budget=Math.max(1,Number(form.budget)||1200);const chosen=[...new Set(form.stops||[])].filter(n=>names.includes(n));const validPlaces=(form.places||[]).filter(x=>names.includes(x.destination)&&enrichGuide(x.destination,guides[x.destination],overrides[x.destination])?.places.some(p=>p.id===x.id));const mustVisit=[...new Set([...chosen,...validPlaces.map(x=>x.destination)])];
 if(mustVisit.length>count)return {error:"Choose fewer destinations or increase your trip length."};
 if(!names.length)return {error:"No active destinations."};
 const base=createPlan({...form,days:count,travelers,budget,catalog:available});const stops=mustVisit.length?mustVisit:[...new Set(base.days.map(d=>d.location))];
 if(!stops.length)return {error:"No active destinations."};
 const cheapest=(kind,location)=>available.filter(x=>x.kind===kind&&x.location===location).sort((a,b)=>a.price-b.price)[0];const car=available.filter(x=>x.kind==="vehicles"&&x.unit==="day"&&x.capacity>=travelers).sort((a,b)=>a.price-b.price)[0];
 const unpriced=[];const remaining=new Map();for(const n of stops){const g=enrichGuide(n,guides[n],overrides[n]);const list=g?.places||[];const requested=validPlaces.filter(x=>x.destination===n).map(x=>list.find(p=>p.id===x.id)).filter(Boolean);remaining.set(n,{requested,optional:list.filter(p=>!requested.some(x=>x.id===p.id))});}
 const rows=Array.from({length:count},(_,i)=>{const index=Math.min(stops.length-1,Math.floor(i*stops.length/count));const location=stops[index];const bucket=remaining.get(location);const nextIndex=Math.min(stops.length-1,Math.floor((i+1)*stops.length/count));const lastAtStop=i===count-1||nextIndex!==index;const preferred=bucket.requested.splice(0,lastAtStop?bucket.requested.length:1);const extra=preferred.length?[]:bucket.optional.splice(0,form.pace==="Active"?2:1);const attractions=[...preferred,...extra];const hotel=i===count-1?null:cheapest("hotels",location);const hotelCost=hotel?hotel.price*Math.ceil(travelers/2):0;const carCost=car?.price||0;if(i<count-1&&!hotel)unpriced.push(location+" · accommodation");if(!car)unpriced.push("transport");if(attractions.length)unpriced.push("attraction admission and activities");const schedule=[{part:"Morning",text:attractions[0]?.name||"Explore at your own pace"},{part:"Afternoon",text:attractions.slice(1).map(p=>p.name).join(" · ")||"Local discovery and flexible time"},{part:"Evening",text:i===count-1?"Departure preparation":"Rest and local dining"}];return {day:i+1,location,activity:attractions.map(p=>p.name).join(" · ")||"Explore at your own pace",attractionIds:attractions.map(p=>p.id),hotel:i===count-1?"Departure day":hotel?.title||"Stay not priced",vehicle:car?.title||"Transport not priced",hotelCost,carCost,cost:hotelCost+carCost,schedule};});
 const hotelTotal=rows.reduce((a,d)=>a+d.hotelCost,0),transportTotal=rows.reduce((a,d)=>a+d.carCost,0);return {days:rows,total:hotelTotal+transportTotal,hotelTotal,transportTotal,unpriced:[...new Set(unpriced)],budget,travelers,start:form.start||"",interest:form.interest,pace:form.pace,warning:"Sample schedule only. Road times, arrival and departure hours, attraction fees, meals, availability and supplier charges are not verified. Some days may need reordering."};
}
