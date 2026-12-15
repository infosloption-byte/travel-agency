import {travelerNotices} from "./traveler.js";
export const defaultPreferences={bookings:true,quotes:true,email:false,sms:false};
export function mergeHistory(history,bookings,quotes,stamp=new Date().toISOString()){
 const next=[...history];const latest=new Map();for(const n of next)if(!latest.has(n.subject))latest.set(n.subject,n);
 for(const user of new Set([...bookings,...quotes].map(x=>x.user).filter(Boolean)))for(const n of travelerNotices(bookings,quotes,user)){
 const subject=user+":"+n.id.split(":").slice(0,2).join(":");const previous=latest.get(subject);if(previous?.signature===n.id)continue;
 const item={...n,signature:n.id,subject,user,id:n.id+":"+stamp+":"+next.length,recorded:stamp};next.unshift(item);latest.set(subject,item);
 }return next.length===history.length?history:next;
}
export function notificationsFor(history,user,prefs={}){return history.filter(n=>n.user===user&&(n.kind==="Quotation"?prefs.quotes!==false:prefs.bookings!==false))}
export function dashboardData(bookings,plans,user,today){const my=bookings.filter(b=>b.user===user),trips=plans.filter(p=>p.user===user),active=my.filter(b=>["Requested","Confirmed"].includes(b.status));const upcoming=active.filter(b=>b.date>=today).sort((a,b)=>a.date.localeCompare(b.date));const dated=trips.filter(p=>p.start&&p.start>=today).sort((a,b)=>a.start.localeCompare(b.start));const next=[upcoming[0]?.date,dated[0]?.start].filter(Boolean).sort()[0];return {trips,upcoming,dated,total:active.reduce((n,b)=>n+(Number(b.amount)||0),0),requested:my.filter(b=>b.status==="Requested").length,confirmed:my.filter(b=>b.status==="Confirmed").length,days:next?Math.round((Date.parse(next)-Date.parse(today))/86400000):null,next}}
