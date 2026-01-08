import "./style.css";
import { hero } from "./home.js";

import icon from "./assets/randell.png"

//icon image
const imageContainer = document.querySelector('.head-left');
const img = document.createElement('img');

img.src = icon;
img.height=100;
imageContainer.appendChild(img);
//

hero();

