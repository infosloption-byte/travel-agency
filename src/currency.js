export const currencyCodes=["USD","EUR","GBP","RUB","LKR","AUD","CAD","INR","CNY","JPY","CHF"];
export const languageOptions=[{value:"en",label:"English"},{value:"de",label:"Deutsch"},{value:"fr",label:"Français"},{value:"ru",label:"Русский"}];
const locales={en:"en-US",de:"de-DE",fr:"fr-FR",ru:"ru-RU"};
let current={currency:"USD",rate:1,locale:"en-US"};
export function validRate(r){return typeof r==="number"&&Number.isFinite(r)&&r>0}
export function configureCurrency(currency,rates={},lang="en"){const rate=currency==="USD"?1:rates?.[currency];current={currency:currencyCodes.includes(currency)&&validRate(rate)?currency:"USD",rate:currencyCodes.includes(currency)&&validRate(rate)?rate:1,locale:locales[lang]||"en-US"}}
export const displayCurrency=()=>current.currency;
export function formatMoney(usd){const amount=Number(usd||0);return new Intl.NumberFormat(current.locale,{style:"currency",currency:current.currency,currencyDisplay:"code",maximumFractionDigits:2}).format((Number.isFinite(amount)?amount:0)*current.rate)}
export function displayInput(usd){if(usd===""||usd===null||usd===undefined)return "";const n=Number(usd);return Number.isFinite(n)?String(Math.round(n*current.rate*100)/100):""}
export function baseInput(value){if(value==="")return "";const n=Number(value);return Number.isFinite(n)?String(n/current.rate):""}
export function parseRates(data,now=Date.now()){if(data?.result!=="success"||data.base_code!=="USD"||!Number.isFinite(data.time_last_update_unix))throw Error("Invalid exchange rates");const updated=data.time_last_update_unix*1000;if(updated>now+3600000||now-updated>7*86400000)throw Error("Exchange rates too old");return {rates:{USD:1,...Object.fromEntries(currencyCodes.filter(c=>c!=="USD"&&validRate(data.rates?.[c])).map(c=>[c,data.rates[c]]))},updated,expires:Number(data.time_next_update_unix||0)*1000,fetched:now}}
export function sriLankaTime(date=new Date(),lang="en"){return new Intl.DateTimeFormat(locales[lang]||"en-GB",{timeZone:"Asia/Colombo",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(date)}
export function weatherLabel(code){if(code===0)return "Clear";if(code===1||code===2)return "Partly cloudy";if(code===3)return "Cloudy";if(code===45||code===48)return "Fog";if(code>=95)return "Thunderstorms";if(code>=71&&code<=77||code===85||code===86)return "Snow";if(code>=51&&code<=82)return "Rain";return "Weather"}
