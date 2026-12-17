import {transportFor} from "./transport.js";
export const vehicleSources={
  "Economy sedan": {
    "id": "sedan",
    "file": "Toyota Prius.jpg",
    "author": "Michael Pereckas",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_Prius.jpg"
  },
  "Premium sedan": {
    "id": "premium",
    "file": "Toyota Camry Front.jpg",
    "author": "Arad Mojtahedi",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_Camry_Front.jpg"
  },
  "Family MPV": {
    "id": "mpv",
    "file": "Toyota NOAH G (DBA-ZRR80G) front.jpg",
    "author": "Tokumeigakarinoaoshima",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_NOAH_G_(DBA-ZRR80G)_front.jpg"
  },
  "Passenger van": {
    "id": "van",
    "file": "Toyota Hiace (fifth generation) (Grand Cabin) (front).jpg",
    "author": "Two hundred percent",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_Hiace_(fifth_generation)_(Grand_Cabin)_(front).jpg"
  },
  "Premium SUV": {
    "id": "suv",
    "file": "Toyota Land Cruiser Prado Front.JPG",
    "author": "Ominae",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_Land_Cruiser_Prado_Front.JPG"
  },
  "Minibus": {
    "id": "minibus",
    "file": "Toyota Coaster.jpg",
    "author": "Bidgee",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Toyota_Coaster.jpg"
  }
};
export function vehicleSource(item){return vehicleSources[transportFor(item).category]||vehicleSources["Economy sedan"]}
export function vehicleImageCandidates(item,manifest={}){const config=transportFor(item),source=vehicleSource(item),fallback={src:"/vehicle-media/"+source.id+".svg",kind:"illustration"};return [...(config.gallery||[]).filter(g=>/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(g.src)).map(g=>({src:g.src,kind:"upload",caption:g.caption})),...(manifest[source.id]?.src==="/vehicle-media/"+source.id+".jpg"?[{...source,src:manifest[source.id].src,kind:"reference"}]:[]),fallback]}
