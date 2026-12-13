export const destinationNames=["Negombo","Colombo","Bentota","Trincomalee","Galle","Unawatuna","Mirissa","Tangalle","Hiriketiya","Yala","Ella","Sigiriya","Kandy","Nuwara Eliya","Hatton"];
export const primaryLinks=[["/","Home"],["/tours","Multi-day tours"],["/experiences?q=Loris","Loris walk"],["/bundles","Travel bundles"],["/hotels","Hotels"],["/experiences?q=Tuk-tuk","Tuk-tuk tours"],["/tours?q=Ramayana","Ramayana trail"],["/destinations","Destinations"]];
export const categoryLinks=[["/deals","All deals"],["/experiences?q=Safari","Safari"],["/vehicles?mode=Airport+transfer&q=Airport+pickup","Airport pickup"],["/vehicles?mode=Airport+transfer","Airport transfer"],["/experiences?q=City","City tour"],["/experiences?q=Dining","Dining"],["/vehicles?mode=One-way+ride","Taxi"],["/experiences","Activities"]];
export const newInventory=[
{id:"nav-d13",kind:"destinations",title:"Unawatuna",location:"Unawatuna",tag:"Coast",price:0,unit:"",photo:"galle",description:"Quiet southern bays and beach walks.",active:true},
{id:"nav-d14",kind:"destinations",title:"Tangalle",location:"Tangalle",tag:"Coast",price:0,unit:"",photo:"",description:"A coastal base for exploring the south.",active:true},
{id:"nav-d15",kind:"destinations",title:"Hiriketiya",location:"Hiriketiya",tag:"Coast",price:0,unit:"",photo:"",description:"A small coastal town with a scenic bay.",active:true},
{id:"nav-e9",kind:"experiences",title:"Loris night walk (demo)",location:"Sigiriya",tag:"Wildlife",price:35,unit:"person",photo:"sigiriya",description:"A guided nocturnal wildlife walk; loris sightings are not guaranteed.",active:true},
{id:"nav-e10",kind:"experiences",title:"Tuk-tuk city tour (demo)",location:"Colombo",tag:"Culture",price:25,unit:"person",photo:"",description:"A sample city tour by tuk-tuk, with local stops.",active:true}
];
export const extraSlides=[
{id:"hill",photo:"ella",heading:"Into the emerald hills.",body:"Ride through tea country, misty mountains and unforgettable views.",cta:"Explore the highlands",link:"/destinations?q=Ella"},
{id:"coast",photo:"galle",heading:"Follow the golden coast.",body:"Historic streets, warm ocean breezes and days made for slowing down.",cta:"Discover the coast",link:"/destinations?q=Galle"},
{id:"tea",photo:"tea",heading:"Take the scenic route.",body:"Make every mile an adventure with a journey designed around you.",cta:"Find your transport",link:"/vehicles"}
];
export const firstSlide=s=>({id:"first",photo:s.heroPhoto||"sigiriya",heading:s.heroHeading||"Find your kind of island.",body:s.heroBody||"Ancient wonders, wild landscapes and golden shores. Design a Sri Lankan journey as unique as you are.",cta:s.heroCTA||"Create my itinerary",link:"/planner"});
export const slidesFor=s=>[firstSlide(s),...(Array.isArray(s.heroSlides)?s.heroSlides:extraSlides).filter(x=>x&&x.photo&&x.heading&&x.link?.startsWith("/")&&!x.link.startsWith("//"))];
