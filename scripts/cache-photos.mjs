import {mkdir,writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {guides} from "../src/destination-data.js";
import {enrichGuide} from "../src/editorial.js";
import {mediaReference,allowedLicense,isWikimediaImage,commonsFileUrl} from "../src/attraction-media.js";
import {destinationsMedia,curatedPhotos,destKey,referenceKey} from "../src/photo-catalog.js";
const out=new URL("../public/media/",import.meta.url);await mkdir(out,{recursive:true});
const manifest={};const deadline=Date.now()+75000;
const refs=new Map(Object.entries(destinationsMedia).map(([n,r])=>[destKey(n),r]));
for(const [name,g] of Object.entries(guides))for(const p of enrichGuide(name,g).places){const r=mediaReference(p);if(r)refs.set(referenceKey(r),r)}
const headers={"User-Agent":"IslandAtlasTravelPreview/0.6.3 (https://github.com/infosloption-byte/travel-agency; Wikimedia image attribution cache)"};
async function request(url){if(Date.now()>deadline)throw Error("Photo cache time limit");const r=await fetch(url,{headers,signal:AbortSignal.timeout(Math.min(9000,Math.max(100,deadline-Date.now())))});if(!r.ok)throw Error("HTTP "+r.status);return r}
const api=async(host,p)=>(await request("https://"+host+"/w/api.php?"+new URLSearchParams({action:"query",format:"json",formatversion:"2",...p}))).json();
const clean=s=>String(s||"").replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&nbsp;/g," ").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g," ").trim();
const norm=s=>String(s||"").replaceAll("_"," ").toLowerCase();
const pageFor=(r,title)=>{const q=r.query||{};let name=title;for(const x of [...(q.normalized||[]),...(q.redirects||[])])if(norm(x.from)===norm(name))name=x.to;return q.pages?.find(p=>norm(p.title)===norm(name))};
const batches=(items,n)=>Array.from({length:Math.ceil(items.length/n)},(_,i)=>items.slice(i*n,(i+1)*n));
const articles=[...new Set([...refs.values()].map(r=>r.article).filter(Boolean))],articleFiles=new Map();
for(const group of batches(articles,20)){try{const r=await api("en.wikipedia.org",{titles:group.join("|"),redirects:"1",prop:"pageimages|pageprops",pilicense:"free",piprop:"name",ppprop:"disambiguation"});for(const a of group){const p=pageFor(r,a);if(p?.pageimage&&p.pageprops?.disambiguation===undefined&&!p.missing)articleFiles.set(a,p.pageimage)}}catch(e){console.log("Photo article batch:",e.message)}}
const files=[...new Set([...refs.values()].flatMap(r=>[r.file,articleFiles.get(r.article)]).filter(Boolean))],metadata=new Map(Object.entries(curatedPhotos));
for(const group of batches(files,20)){try{const r=await api("commons.wikimedia.org",{titles:group.map(x=>"File:"+x).join("|"),redirects:"1",prop:"imageinfo",iiprop:"url|extmetadata|mime",iiurlwidth:"640",iiextmetadatafilter:"Artist|LicenseShortName|LicenseUrl|Attribution"});for(const file of group){const p=pageFor(r,"File:"+file),i=p?.imageinfo?.[0],m=i?.extmetadata||{};const license=clean(m.LicenseShortName?.value),author=clean(m.Attribution?.value||m.Artist?.value);if(!i||!isWikimediaImage(i.thumburl)||!allowedLicense(license)||!author&&!/public domain|CC0|PDM/i.test(license))continue;metadata.set(file,{file,src:i.thumburl,author,license,licenseUrl:/^https:\/\/creativecommons\.org\//.test(m.LicenseUrl?.value||"")?m.LicenseUrl.value:"",source:commonsFileUrl(p.title||file)})}}catch(e){console.log("Photo metadata batch:",e.message)}}
const downloads=new Map();async function localizePhoto(meta){if(!downloads.has(meta.src))downloads.set(meta.src,(async()=>{try{const res=await request(meta.src),type=res.headers.get("content-type")?.split(";")[0],ext={"image/jpeg":"jpg","image/png":"png","image/webp":"webp"}[type];if(!ext)return meta;const bytes=Buffer.from(await res.arrayBuffer());if(bytes.length<100||bytes.length>3000000)return meta;const filename=createHash("sha256").update(meta.src).digest("hex").slice(0,20)+"."+ext;await writeFile(new URL(filename,out),bytes);return {...meta,src:"/media/"+filename,remote:meta.src}}catch{return meta}})());return downloads.get(meta.src)}
const jobs=[...refs.entries()].sort(([a],[b])=>Number(b.startsWith("destination:"))-Number(a.startsWith("destination:")));for(const group of batches(jobs,5))await Promise.all(group.map(async([key,r])=>{const m=metadata.get(r.file)||metadata.get(articleFiles.get(r.article));if(m)manifest[key]={...await localizePhoto(m),regional:!!r.regional}}));
await writeFile(new URL("catalog.json",out),JSON.stringify(manifest));console.log("Atlas media cache: "+Object.keys(manifest).length+"/"+refs.size+" photo references resolved; "+Object.values(manifest).filter(m=>m.src.startsWith("/media/")).length+" local references.");
