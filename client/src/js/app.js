import { Hero } from "./components/Hero";
import { Destination } from "./components/Destination";
import { Culture } from "./components/Culture";
import { Gallery } from "./components/Gallery";
import { Map } from "./components/Map";
import { Timeline } from "./components/Timeline";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";

document.querySelector("#app").innerHTML = `
    ${Navbar()}
    ${Hero()}
    ${Destination()}
    ${Culture()}
    ${Gallery()}
    ${Map()}
    ${Timeline()}
    ${Footer()}
`;