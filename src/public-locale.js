export const publicLanguages=["en","de","fr","ru"];
const roots=new Set(["/","/destinations","/hotels","/vehicles","/tours","/experiences","/deals","/journal","/bundles","/map","/drivers","/about","/help","/travel-information"]);
export function supportsLocale(path){return roots.has(path)||/^\/destination\/[a-z0-9-]+(?:\/place\/[a-z0-9-]+)?$/.test(path)||/^\/listing\/[a-z0-9-]+$/.test(path)}
export function localizedPublicPath(path,lang="en"){return lang!=="en"&&publicLanguages.includes(lang)&&supportsLocale(path)?"/"+lang+(path==="/"?"":path):path}
export function publicLocale(path){const m=path.match(/^\/(de|fr|ru)(\/.*)?$/);const base=(m?.[2]||"/").replace(/\/$/,"")||"/";return m&&supportsLocale(base)?{lang:m[1],path:base}:null}
export function localeLink(to,lang){if(typeof to!=="string"||!to.startsWith("/")||to.startsWith("//"))return to;const m=to.match(/^([^?#]*)(.*)$/);return localizedPublicPath(m[1],lang)+m[2]}
