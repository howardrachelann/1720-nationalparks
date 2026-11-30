//Importy the JSON formatted data
import { parks } from "../data/parks.mjs";

const destination = document.querySelector("#allparks");

parks.forEach((park) => {
    const parkcard = document.createElement("div");

    //Park Photo and Name
    const parksection = document.createElement("section");
    const parkname = document.createElement("h2");
    const parkphoto = document.createElement("img");
    parkname.innerText = park.name;
    parkphoto.src = `images/${park.photo}`;
    parkphoto.width= "600";
    parkphoto.height = "400";
    parkphoto.alt = park.name;
    parkphoto.loading = "lazy";
    parksection.appendChild(parkphoto);
    parksection.appendChild(parkname);



    //Park Description
    const parkdec = document.createElement("p");
    parkdec.innerText = park.description;

    //Park Address
    const parkaddress = document.createElement("p");
    parkaddress.innerHTML = `<span>ADDRESS:</span> ${park.address}`;

    //Park Established
    const parkest = document.createElement("p");
    parkest.innerHTML = `<span>ESTABLISHED:</span> ${park.established}`;

    //Park Size
    const parksize = document.createElement("p");
    parksize.innerHTML = `<span>PARK SIZE:</span> ${park.size_sq_mi} sq miles`;

    //Park Rating
    const parkrating = document.createElement("p");
    parkrating.classList.add("rating");
    switch(park.rating) {
        case 5:
            parkrating.innerHTML = "&#9733; &#9733; &#9733; &#9733; &#9733;"
            break;
        case 4:
            parkrating.innerHTML = "&#9733; &#9733; &#9733; &#9733; &#9734;"
            break;
        case 3:
            parkrating.innerHTML = "&#9733; &#9733; &#9733; &#9734; &#9734;"
            break;
        case 2:
            parkrating.innerHTML = "&#9733; &#9733; &#9734; &#9734; &#9734;"
            break;
        case 1:
            parkrating.innerHTML = "&#9733; &#9734; &#9734; &#9734; &#9734;"
            break;
        default:
            parkrating.innerHTML = "Could not find a rating"
    }

    //Park Web Link
    const parkurl = document.createElement("a");
    parkurl.innerText="Learn More";
    parkurl.href = park.url;
    parkurl.target = "_blank";
    parkurl.rel = "noopener";

    //Build Each Card
    parkcard.appendChild(parksection);
    parkcard.appendChild(parkdec);
    parkcard.appendChild(parkaddress);
    parkcard.appendChild(parkest);
    parkcard.appendChild(parksize);
    parkcard.appendChild(parkrating);
    parkcard.appendChild(parkurl);

    destination.appendChild(parkcard);



})