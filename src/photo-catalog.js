// Destination-specific references: never reuse Galle lighthouse as Unawatuna.
export const destinationsMedia={
"Galle":{file:"Galle Fort with Clock Tower.jpg",article:"Galle"},
"Unawatuna":{file:"Unawatuna Beach.jpg",article:"Unawatuna"},
"Mirissa":{file:"Mirissa Beach.jpg",article:"Mirissa"},
"Bentota":{file:"Sri Lanka, Bentota, beach (1).JPG",article:"Bentota"},
"Colombo":{file:"ColomboBeachSriLanka.jpg",article:"Colombo"},
"Negombo":{article:"Negombo"},
"Trincomalee":{article:"Trincomalee"},
"Tangalle":{article:"Tangalle"},
"Hiriketiya":{article:"Hiriketiya"},
"Yala":{article:"Yala National Park"},
"Ella":{file:"Nine arch Sri Lanka.jpg",article:"Ella, Sri Lanka"},
"Sigiriya":{file:"Sigiriya lion rock aerial (29448590113).jpg",article:"Sigiriya"},
"Kandy":{article:"Kandy"},
"Nuwara Eliya":{article:"Nuwara Eliya"},
"Hatton":{article:"Hatton, Sri Lanka"}
};
const asset=(file,src,author,license,licenseUrl)=>({file,src,author,license,licenseUrl,source:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(file.replaceAll(" ","_"))});
export const curatedPhotos={
"Unawatuna Beach.jpg":asset("Unawatuna Beach.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Unawatuna_Beach.jpg/640px-Unawatuna_Beach.jpg","Kondephy","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"Mirissa Beach.jpg":asset("Mirissa Beach.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Mirissa_Beach.jpg/640px-Mirissa_Beach.jpg","Dan arndt","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"),
"Sri Lanka, Bentota, beach (1).JPG":asset("Sri Lanka, Bentota, beach (1).JPG","https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Sri_Lanka%2C_Bentota%2C_beach_%281%29.JPG/640px-Sri_Lanka%2C_Bentota%2C_beach_%281%29.JPG","Vincent van Zeijst","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"),
"Galle International Stadium.jpg":asset("Galle International Stadium.jpg","https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Galle_International_Stadium.jpg/640px-Galle_International_Stadium.jpg","Rudolph.A.furtado","CC0","https://creativecommons.org/publicdomain/zero/1.0/")
};
export const destKey=name=>"destination:"+name;
export const referenceKey=ref=>ref?.file?"file:"+ref.file:ref?.article?"article:"+ref.article:"";
