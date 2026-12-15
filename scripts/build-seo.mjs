import {readFile,writeFile,mkdir} from "node:fs/promises";
import {publicPages,previewOrigin,pageMetadata,alternateLinks,schemaFor} from "../src/seo-data.js";
const root=new URL("../dist/",import.meta.url),template=await readFile(new URL("index.html",root),"utf8");
const origin=previewOrigin; // Keep preview noindex until real launch and content review.
const esc=v=>String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const pages=publicPages();
for(const p of pages){const m=pageMetadata(p.path,origin),json=JSON.stringify(schemaFor(p,origin)).replace(/</g,"\\u003c");
 const fallback='<main><h1>'+esc(p.title)+'</h1><p>'+esc(p.description)+'</p><p>Island Atlas frontend preview. No real reservations or payment.</p>'+p.sections.filter(x=>x[1]).map(([h,b])=>'<section><h2>'+esc(h)+'</h2><p>'+esc(b)+'</p></section>').join("")+(p.sources||[]).map(([name,url])=>'<p><a href="'+esc(url)+'">'+esc(name)+'</a></p>').join('')+'<nav>'+((p.links||[]).concat([["Destinations","/destinations"],["Travel information","/travel-information"]])).map(([name,url])=>'<a href="'+esc(url)+'">'+esc(name)+'</a> ').join("")+'</nav></main>';
 const head=alternateLinks(p,origin).map(a=>'<link rel="alternate" hreflang="'+a.lang+'" href="'+esc(a.url)+'"/>').join('')+'<link rel="canonical" href="'+esc(m.url)+'"/><meta property="og:type" content="website"/><meta property="og:title" content="'+esc(m.title)+'"/><meta property="og:description" content="'+esc(m.description)+'"/><meta property="og:url" content="'+esc(m.url)+'"/><meta name="twitter:card" content="summary"/><script type="application/ld+json">'+json+'</script>';
 const html=template.replace('<html lang="en">','<html lang="'+(p.lang||"en")+'">').replace(/<title>[^]*?<\/title>/,'<title>'+esc(m.title)+'</title>').replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/,'<meta name="description" content="'+esc(m.description)+'"/>').replace("</head>",head+"</head>").replace('<div id="root"></div>','<div id="root">'+fallback+'</div>');
 const folder=new URL(p.path.replace(/^\//,"")+(p.path==="/"?"":"/"),root);await mkdir(folder,{recursive:true});await writeFile(new URL("index.html",folder),html);
}
await writeFile(new URL("sitemap.xml",root),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(p=>'<url><loc>'+esc(origin+p.path)+'</loc></url>').join("")+'</urlset>');
await writeFile(new URL("robots.txt",root),"User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /account\nDisallow: /checkout\nDisallow: /cart\nDisallow: /quotes\nDisallow: /trip/\nDisallow: /calendar\nSitemap: "+origin+"/sitemap.xml\n# Preview pages retain noindex. Robots rules are not security.\n");
await writeFile(new URL("llms.txt",root),"# Island Atlas\n\n> Sri Lanka travel information and planning frontend preview. No live inventory, real reservations, payments or AI model.\n\n## Public pages\n"+pages.map(p=>"- ["+p.title+"]("+origin+p.path+"): "+p.description).join("\n")+"\n");
await writeFile(new URL("llms-full.txt",root),"# Island Atlas — frontend preview\n\n"+pages.map(p=>"## "+p.title+"\n"+origin+p.path+"\n"+p.description+"\n"+p.sections.filter(x=>x[1]).map(([h,b])=>h+"\n"+b).join("\n")).join("\n\n"));
console.log("SEO preview: "+pages.length+" static public pages, sitemap and llms.txt. Indexing remains disabled.");
