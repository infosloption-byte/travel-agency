import {distanceKm,guidePath,guides} from "./destination-data.js";
import {enrichGuide,attractionPath} from "./editorial.js";
export const mapCategories=[["all","All places","map"],["visit","Places to visit","landmark"],["nature","Beaches & nature","tree"],["culture","Culture & heritage","landmark"],["stay","Places to stay","bed"],["eat","Places to eat","utensils"],["transport","Transport","bus"],["essentials","Essentials","cross"],["shopping","Shopping","bag"]];
const point=(id,name,type,lat,lon,source,description="Mapped reference, not an Island Atlas booking listing.")=>({id,name,type,lat,lon,source,description});
export const mappedReferences={
Galle:[point("ref-galle-hotel","Galle Fort Hotel","stay",6.02663,80.21754,"https://mapcarta.com/W137626644"),point("ref-galle-dutch","Dutch Hospital Shopping Precinct","eat",6.02687,80.21948,"https://mapcarta.com/N3090168490","Historic shopping and dining precinct. Confirm individual venue hours."),point("ref-galle-market","Dutch Hospital Shopping Precinct","shopping",6.02687,80.21948,"https://mapcarta.com/N3090168490","Shopping and dining precinct."),point("ref-galle-station","Galle railway station","transport",6.035,80.214,"https://www.railway.gov.lk/","Approximate station reference point.")],
Colombo:[point("ref-col-hotel","Galle Face Hotel","stay",6.92012,79.84614,"https://mapcarta.com/39162148"),point("ref-col-dutch","Dutch Hospital precinct","eat",6.93384,79.84427,"https://mapcarta.com/N3925543306","Approximate precinct reference for restaurants and shops."),point("ref-col-mall","One Galle Face","shopping",6.92778,79.84472,"https://en.wikipedia.org/wiki/One_Galle_Face","Shopping and dining complex."),point("ref-col-market","Pettah Market","shopping",6.938,79.854,"https://www.srilanka.travel/","Approximate market district reference.")],
Unawatuna:[point("ref-una-hotel","Thaproban Beach House","stay",6.0092,80.2453,"https://mytriv.com/en/hotel/unawatuna-thaproban-beach-house"),point("ref-una-dining","Thaproban Beach House restaurant","eat",6.0092,80.2453,"https://thaprobanbeachhouse.com/","Hotel dining location; confirm opening times.")],
};
export const validPoint=p=>p&&typeof p.lat==="number"&&typeof p.lon==="number"&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180;
export const categoryNames=Object.fromEntries(mapCategories.map(([id,label])=>[id,label]));
const queryText={all:"",visit:"tourist attractions",nature:"beaches and nature attractions",culture:"heritage attractions",stay:"hotels and guesthouses",eat:"restaurants and cafes",transport:"train stations and bus stations",essentials:"pharmacies hospitals ATMs",shopping:"markets and shops"};
export const googleSearch=(name,kind="all")=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent([queryText[kind]||"",name,"Sri Lanka"].filter(Boolean).join(" "));
export const googlePoint=(p,name)=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(p.name+", "+name+", Sri Lanka");
export const googleDirections=(a,b)=>"https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(a.lat+","+a.lon)+"&destination="+encodeURIComponent(b.lat+","+b.lon)+"&travelmode=driving";
export function pointsFor(name,guide,catalog=[]){
 if(!guide)return [];
 const results=(guide.places||[]).filter(validPoint).map(p=>({...p,type:"visit",tags:["visit",...( ["Beach","Nature","Wildlife","Adventure"].includes(p.category)?["nature"]:[]),...(["Heritage","Culture"].includes(p.category)?["culture"]:[])],path:attractionPath(name,p.id),kind:"attraction"}));
 const external=guide.mapPoints??mappedReferences[name]??[];
 for(const p of external.filter(validPoint)){if(!p.name||!categoryNames[p.type]||p.type==="all")continue;const same=results.find(x=>x.name===p.name&&Math.abs(x.lat-p.lat)<.00001&&Math.abs(x.lon-p.lon)<.00001);if(same){same.tags=[...new Set([...same.tags,p.type])];continue}results.push({...p,tags:[p.type],kind:"reference"});}
 for(const x of catalog.filter(x=>x.active&&x.location===name&&x.kind==="hotels"&&validPoint(x))){results.push({id:"listing-"+x.id,name:x.title,lat:x.lat,lon:x.lon,description:x.description,type:"stay",tags:["stay"],kind:"listing",path:"/listing/"+x.id});}
 return results;
}
export const filterPoints=(points,kind)=>kind==="all"?points:points.filter(x=>x.tags.includes(kind));
export function nearbyTrips(name,guide,catalog,overrides={}){
 if(!validPoint(guide))return [];
 return [...new Set(guide.editorial?.dayTrips||[])].filter(n=>n!==name).flatMap(n=>{
 const item=catalog.find(x=>x.active&&x.kind==="destinations"&&x.location===n),g=enrichGuide(n,guides[n],overrides[n]);if(!item||!validPoint(g))return [];
 const km=distanceKm(guide,g);
 // Broad planning interval, NOT a road route or ETA. Explicit distance and assumed pace.
 const low=Math.max(10,Math.floor(km*1.2/45*60/5)*5),high=Math.max(low+10,Math.ceil(km*1.7/25*60/5)*5);
 return [{name:n,item,guide:g,km,low,high,path:guidePath(n),directions:googleDirections(guide,g)}];}).sort((a,b)=>a.km-b.km);
}
