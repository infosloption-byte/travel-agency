import {travelTopics} from "./travel-info.js";
export const topicLanguages=["en","de","fr","ru"];
export const localizedTopicPath=(key,lang="en")=>(lang==="en"?"":"/"+lang)+"/travel-information/"+key;
export function topicRoute(path){const m=path.match(/^\/(?:(de|fr|ru)\/)?travel-information\/([^/]+)\/?$/);return m&&travelTopics.some(t=>t.key===m[2])?{lang:m[1]||"en",key:m[2]}:null}
