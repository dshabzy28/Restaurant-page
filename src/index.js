import "./style.css";
import icon from "./assets/randell.png"

const imageContainer = document.querySelector('.head-left');
const img = document.createElement('img');

img.src = icon;
img.height=100;
imageContainer.appendChild(img);
// document.body.appendChild(img);

console.log("CSS is working ✔");

console.log("JS is connected ✔");
