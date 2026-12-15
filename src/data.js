import {fourthJournalNote} from "./homepage.js";
import {destinationTours} from "./destination-data.js";
import {newInventory} from "./navigation-data.js";
const commons=(name)=>"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(name)+"?width=1400";
export const photos={sigiriya:commons("Sigiriya lion rock aerial (29448590113).jpg"),ella:commons("Nine arch Sri Lanka.jpg"),tea:commons("Tea plantation in Sri Lanka.jpg"),galle:commons("Lighthouse Galle, Sri Lanka.jpg")};
export const credits=[["Sigiriya lion rock aerial (29448590113).jpg","CC BY 2.0"],["Nine arch Sri Lanka.jpg","Janith Pramuditha · CC BY-SA 4.0"],["Tea plantation in Sri Lanka.jpg","Sureshkumar1213 · CC BY-SA 4.0"],["Lighthouse Galle, Sri Lanka.jpg","Samal Nadeeshan · CC BY-SA 4.0"]];
export const categories={destinations:"Destinations",hotels:"Stays",vehicles:"Transfers",tours:"Tours",experiences:"Experiences"};
const item=(id,kind,title,location,tag,price,unit,photo,description,extra={})=>({id,kind,title,location,tag,price,unit,photo,description,active:true,...extra});
export const inventory=[
item("d1","destinations","Sigiriya","Sigiriya","Heritage",0,"","sigiriya","Ancient rock citadel, forest trails and sunrise views."),
item("d2","destinations","Ella","Ella","Nature",0,"","ella","Mountain trails, tea slopes and the Nine Arch Bridge."),
item("d3","destinations","Galle","Galle","Coast",0,"","galle","Ramparts, ocean breezes and old-town lanes."),
item("d4","destinations","Hatton","Hatton","Nature",0,"","tea","Tea country, cool air and rolling green hills."),
item("d5","destinations","Kandy","Kandy","Heritage",0,"","","Lakeside walks, sacred sites and cultural heritage."),
item("d6","destinations","Mirissa","Mirissa","Coast",0,"","","Sunset shores and quiet coastal mornings."),
item("d7","destinations","Yala","Yala","Wildlife",0,"","","Explore the landscapes of the dry zone on a guided safari."),
item("d8","destinations","Negombo","Negombo","Coast",0,"","","A gentle arrival near the international airport."),
item("d9","destinations","Trincomalee","Trincomalee","Coast",0,"","","East coast beaches and ocean adventures."),
item("d10","destinations","Colombo","Colombo","City",0,"","","Markets, galleries and modern island life."),
item("d11","destinations","Nuwara Eliya","Nuwara Eliya","Nature",0,"","","Highland gardens and Ceylon tea."),
item("d12","destinations","Bentota","Bentota","Coast",0,"","","River escapes and long sandy beaches."),
item("h1","hotels","Rock View Retreat (demo)","Sigiriya","Boutique",65,"night","sigiriya","A peaceful base near the cultural triangle. Illustrative stay.",{oldPrice:82}),
item("h2","hotels","Hill Country Hideaway (demo)","Ella","Boutique",48,"night","ella","A relaxed mountain escape. Illustrative stay.",{oldPrice:60}),
item("h3","hotels","Fort House (demo)","Galle","Premium",115,"night","galle","An atmospheric coastal base. Illustrative stay."),
item("h4","hotels","Tea Valley Lodge (demo)","Hatton","Budget",32,"night","tea","Simple rooms in the highlands. Illustrative stay."),
item("h5","hotels","Lake Garden Stay (demo)","Kandy","Budget",40,"night","","An easy base for a cultural visit."),
item("v1","vehicles","Comfort sedan","Islandwide","Sedan",45,"day","","Up to 3 passengers · air-conditioned · private driver",{capacity:3,oldPrice:55}),
item("v2","vehicles","Family MPV","Islandwide","MPV",65,"day","","Up to 5 passengers · luggage space",{capacity:5}),
item("v3","vehicles","Private van","Islandwide","Van",85,"day","","Up to 9 passengers · group journeys",{capacity:9}),
item("v4","vehicles","Airport pickup","Negombo","Sedan",25,"transfer","","Up to 3 passengers · airport meet and greet",{capacity:3,oldPrice:30}),
item("v5","vehicles","Premium SUV","Islandwide","SUV",95,"day","","Up to 3 passengers · premium comfort",{capacity:3}),
item("t1","tours","The island essentials","Sigiriya","Culture",480,"person","sigiriya","7 days · heritage, hills and the southern coast",{days:7,route:["Sigiriya","Kandy","Ella","Galle"]}),
item("t2","tours","Tea trails & slow living","Ella","Nature",260,"person","tea","4 days · tea gardens and mountain mornings",{days:4,route:["Kandy","Hatton","Ella"],oldPrice:310}),
item("t3","tours","Coast to countryside","Galle","Coast",390,"person","galle","6 days · southern coastline and highlands",{days:6,route:["Galle","Mirissa","Ella"]}),
item("t4","tours","Wild Sri Lanka","Yala","Wildlife",550,"person","","8 days · wildlife, heritage and coast",{days:8,route:["Sigiriya","Ella","Yala","Galle"]}),
item("t5","tours","Sacred island trail","Kandy","Culture",360,"person","","5 days · Ramayana-inspired cultural journey",{days:5,route:["Sigiriya","Kandy","Nuwara Eliya"]}),
item("e1","experiences","Sunrise at Pidurangala","Sigiriya","Adventure",18,"person","sigiriya","A guided early morning walk.",{oldPrice:25}),
item("e2","experiences","Tea estate experience","Hatton","Culture",22,"person","tea","Discover the craft behind Ceylon tea."),
item("e3","experiences","Galle heritage walk","Galle","Culture",20,"person","galle","Explore fort lanes and maritime history."),
item("e4","experiences","Yala safari","Yala","Wildlife",65,"person","","A sample guided jeep safari.",{oldPrice:80}),
item("e5","experiences","Surf lesson","Mirissa","Adventure",30,"person","","A beginner-friendly coastal experience."),
item("e6","experiences","Ella guided hike","Ella","Adventure",25,"person","ella","A scenic hillside walking experience."),
item("e7","experiences","Colombo food & city walk","Colombo","Dining",35,"person","","Sample street food and city heritage."),
item("e8","experiences","Nocturnal nature walk","Sigiriya","Wildlife",35,"person","","A responsible guided nature walk; sightings not guaranteed.")
 ,...newInventory,...destinationTours];
export const articles=[{title:"Your first week on the island",body:"Start with a few slower days, then choose heritage, highlands and coast. Leave room for road journeys and weather changes.",photo:"sigiriya"},{title:"A slower way through tea country",body:"Make time for estate visits, small towns and train journeys. Check schedules and transport before departure.",photo:"tea"},{title:"A guide to the southern coast",body:"Explore historic streets and coastal towns. Confirm seasonal sea conditions before swimming or water activities.",photo:"galle"},fourthJournalNote];
export const seedDrivers=[{id:"p1",name:"Sample driver A",vehicle:"Sedan",languages:"English, Sinhala",status:"Available"},{id:"p2",name:"Sample driver B",vehicle:"Van",languages:"English, Sinhala",status:"Available"}];