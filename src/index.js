import "./style.css";
import "./contact.css";
import "./about.css";
import "./menu.css";
import { hero } from "./home.js";
import { contact } from "./contact.js";
import { about } from "./about.js";
import { menu } from "./menu.js";

import icon from "./assets/randell.png"

//icon image
const imageContainer = document.querySelector('.head-left');
const img = document.createElement('img');

img.src = icon;
img.height=100;
imageContainer.appendChild(img);
//
hero();

function clearMain () {
    const main = document.querySelector('.main');
    main.innerHTML="";
}

const hom = document.querySelector('.home');
hom.addEventListener('click',()=>{
    clearMain()
    hero();
});

const cont = document.querySelector('.contact');
cont.addEventListener('click',()=>{
    clearMain();
    contact();
});

const abou = document.querySelector('.about');
abou.addEventListener('click',()=>{
    clearMain()
    about();
});

const men = document.querySelector('.menu');
men.addEventListener('click',()=>{
    clearMain();
    menu();
});