import {guides,guidePath} from "./destination-data.js";
import {enrichGuide} from "./editorial.js";
import {pointsFor,validPoint,mapCategories} from "./destination-map-data.js";
export const explorerCategories=[{value:"destination",label:"Destinations"},{value:"all",label:"All mapped places"},...mapCategories.filter(([v])=>v!=="all").map(([value,label])=>({value,label}))];
export function islandPoints(catalog,overrides={}){
 const out=[];
 for(const item of catalog.filter(x=>x.kind==="destinations"&&x.active)){const name=item.location,g=enrichGuide(name,guides[name],overrides[name]);if(!validPoint(g))continue;
 out.push({id:"dest:"+name,name,title:item.title,lat:g.lat,lon:g.lon,type:"destination",tags:["destination"],destination:name,destinationTag:item.tag,description:g.overview||item.description,path:guidePath(name),itemId:item.id,region:g.region});
 for(const p of pointsFor(name,g,catalog)){out.push({...p,id:name+":"+p.id,destination:name,destinationTag:item.tag,region:g.region,parentId:item.id});}
 }
 return out;
}
export function filterIslandPoints(points,{category="destination",destination="All",tag="All",query="",savedOnly=false,favorites=[]}={}){
 const q=query.trim().toLowerCase();return points.filter(p=>(category==="all"||p.tags.includes(category))&&(destination==="All"||p.destination===destination)&&(tag==="All"||p.destinationTag===tag)&&(!q||[p.name,p.destination,p.description,p.region,p.destinationTag].join(" ").toLowerCase().includes(q))&&(!savedOnly||favorites.includes(p.itemId||p.parentId)));
}
