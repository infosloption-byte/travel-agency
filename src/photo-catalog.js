import {verifiedPhotos} from "./verified-photo-seeds.js";
// Destination-specific references: never reuse Galle lighthouse as Unawatuna.
export const destinationsMedia={
"Galle":{file:"Galle Fort with Clock Tower.jpg"},
"Unawatuna":{file:"Unawatuna Beach.jpg",article:"Unawatuna"},
"Mirissa":{file:"Mirissa Beach.jpg",article:"Mirissa"},
"Bentota":{file:"Sri Lanka, Bentota, beach (1).JPG",article:"Bentota"},
"Colombo":{file:"ColomboBeachSriLanka.jpg"},
"Negombo":{file:"Negombo Beach.jpg"},
"Trincomalee":{file:"Nilaveli Beach.jpg"},
"Tangalle":{file:"Tangalle Beach.jpg"},
"Hiriketiya":{file:"Dickwella beach.jpg",regional:true},
"Yala":{file:"An Elephant in Yala National Park, Sri Lanka.jpg"},
"Ella":{file:"Nine arch Sri Lanka.jpg"},
"Sigiriya":{file:"Sigiriya lion rock aerial (29448590113).jpg"},
"Kandy":{file:"The Kandy lake.jpg"},
"Nuwara Eliya":{file:"Gregory lake.png"},
"Hatton":{file:"The Maussakelle Reservoir, Hatton, Sri lanka.jpg"}
};
const asset=(file,src,author,license,licenseUrl)=>({file,src,author,license,licenseUrl,source:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(file.replaceAll(" ","_"))});
export const curatedPhotos={
...verifiedPhotos,
"Galle Fort with Clock Tower.jpg":asset("Galle Fort with Clock Tower.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Galle_Fort_with_Clock_Tower.jpg/960px-Galle_Fort_with_Clock_Tower.jpg","Sylvia Berger","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"Galle-Clock Tower (1).jpg":asset("Galle-Clock Tower (1).jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Galle-Clock_Tower_(1).jpg/960px-Galle-Clock_Tower_(1).jpg","Ji-Elle","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"),
"Groote Kerk Galle.jpg":asset("Groote Kerk Galle.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Groote_Kerk_Galle.jpg/960px-Groote_Kerk_Galle.jpg","PhilipNalangan","CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"),
"Maritime Museum Galle.jpg":asset("Maritime Museum Galle.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Maritime_Museum_Galle.jpg/960px-Maritime_Museum_Galle.jpg","PhilipNalangan","CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"),
"Meeran Mosque, Galle Fort 0740.jpg":asset("Meeran Mosque, Galle Fort 0740.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Meeran_Mosque%2C_Galle_Fort_0740.jpg/960px-Meeran_Mosque%2C_Galle_Fort_0740.jpg","G41rn8","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"Lighthouse Galle, Sri Lanka.jpg":asset("Lighthouse Galle, Sri Lanka.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Lighthouse_Galle%2C_Sri_Lanka.jpg/960px-Lighthouse_Galle%2C_Sri_Lanka.jpg","Samal Nadeeshan","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"ColomboBeachSriLanka.jpg":asset("ColomboBeachSriLanka.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/ColomboBeachSriLanka.jpg/960px-ColomboBeachSriLanka.jpg","Rehman Abubakr","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"Negombo Beach.jpg":asset("Negombo Beach.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Negombo_Beach.jpg/960px-Negombo_Beach.jpg","Uthpala97","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"Nilaveli Beach.jpg":asset("Nilaveli Beach.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Nilaveli_Beach.jpg/960px-Nilaveli_Beach.jpg","Dulakshi","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"Tangalle Beach.jpg":asset("Tangalle Beach.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Tangalle_Beach.jpg/960px-Tangalle_Beach.jpg","Dilantha Lokugeeganage","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"Dickwella beach.jpg":asset("Dickwella beach.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Dickwella_beach.jpg/960px-Dickwella_beach.jpg","Shamilapathirana","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"An Elephant in Yala National Park, Sri Lanka.jpg":asset("An Elephant in Yala National Park, Sri Lanka.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/An_Elephant_in_Yala_National_Park%2C_Sri_Lanka.jpg/960px-An_Elephant_in_Yala_National_Park%2C_Sri_Lanka.jpg","Richard Mortel","CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"),
"Nine arch Sri Lanka.jpg":asset("Nine arch Sri Lanka.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Nine_arch_Sri_Lanka.jpg/960px-Nine_arch_Sri_Lanka.jpg","Janith Pramuditha","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"Sigiriya lion rock aerial (29448590113).jpg":asset("Sigiriya lion rock aerial (29448590113).jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Sigiriya_lion_rock_aerial_(29448590113).jpg/960px-Sigiriya_lion_rock_aerial_(29448590113).jpg","dronepicr","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"),
"The Kandy lake.jpg":asset("The Kandy lake.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/The_Kandy_lake.jpg/960px-The_Kandy_lake.jpg","Sleepyartz","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"Gregory lake.png":asset("Gregory lake.png","https://upload.wikimedia.org/wikipedia/commons/3/34/Gregory_lake.png","Pjohoofanasterix","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"The Maussakelle Reservoir, Hatton, Sri lanka.jpg":asset("The Maussakelle Reservoir, Hatton, Sri lanka.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/The_Maussakelle_Reservoir%2C_Hatton%2C_Sri_lanka.jpg/960px-The_Maussakelle_Reservoir%2C_Hatton%2C_Sri_lanka.jpg","DSemini","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),

"Unawatuna Beach.jpg":asset("Unawatuna Beach.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Unawatuna_Beach.jpg/640px-Unawatuna_Beach.jpg","Kondephy","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"Mirissa Beach.jpg":asset("Mirissa Beach.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Mirissa_Beach.jpg/640px-Mirissa_Beach.jpg","Dan arndt","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"Sri Lanka, Bentota, beach (1).JPG":asset("Sri Lanka, Bentota, beach (1).JPG","https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Sri_Lanka%2C_Bentota%2C_beach_%281%29.JPG/640px-Sri_Lanka%2C_Bentota%2C_beach_%281%29.JPG","Vincent van Zeijst","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"),
"Galle International Stadium.jpg":asset("Galle International Stadium.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Galle_International_Stadium.jpg/640px-Galle_International_Stadium.jpg","Rudolph.A.furtado","CC0","https://creativecommons.org/publicdomain/zero/1.0/")
};
export const destKey=name=>"destination:"+name;
export const referenceKey=ref=>ref?.file?"file:"+ref.file:ref?.article?"article:"+ref.article:"";
