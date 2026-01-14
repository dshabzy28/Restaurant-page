import chocImg from "./assets/menu/choc.jpg";
import pastaImg from "./assets/menu/pasta.jpg"
import pizzaImg from "./assets/menu/pizza.png"
import quinoaImg from "./assets/menu/quinoa.jpg"
import shrimpImg from "./assets/menu/shrimp.jpg"
import steakImg from "./assets/menu/steak.jpg"

const data = [
    {Name:'RANDELL’s Signature Ribeye Steak', Description:`A perfectly grilled ribeye steak, seasoned with herbs and served with garlic butter and sautéed vegetables — juicy, tender, and full of flavor.`,Price:'₦14,500',image:steakImg},
    {Name:'Creamy Truffle Fettuccine', Description:`Al dente fettuccine tossed in a rich truffle-cream sauce with parmesan and a hint of black pepper — luxurious and aromatic..`,Price:'₦9,200',image:pastaImg},
    {Name:'Mediterranean Quinoa & Feta Salad', Description:`Fresh quinoa mixed with cherry tomatoes, cucumbers, olives, and crumbled feta, dressed in lemon vinaigrette — light and refreshing.`,Price:'₦6,800',image:quinoaImg},
    {Name:'Spicy Garlic Butter Prawns', Description:`Succulent prawns sautéed in spicy garlic butter sauce, served with seasonal greens and a wedge of lemon for zest.`,Price:'₦12,300',image:shrimpImg},
    {Name:'Wood-Fired Margherita Pizza', Description:`Classic Italian pizza topped with fresh mozzarella, basil, and tomato sauce — wood-fired for that perfect crispy crust.`,Price:'₦8,000',image:pizzaImg},
    {Name:'Decadent Chocolate Mousse', Description:`Rich, velvety chocolate mousse topped with whipped cream and dark chocolate shavings — the perfect sweet finish.`,Price:'₦5,000',image:chocImg}    
];

export function menu () {
    let html="";

    data.forEach((item)=>{
        html+=`
        <div class="menucss">
           <div class="menu-img">
                <img src="${item.image || './assets/menu/default.jpg'}" 
                alt="${item.Name}">
            </div>
            <h3>${item.Name}</h3>
            <p>${item.Description}</p>
            <span>${item.Price}</span>
        </div>
        `
    });

    const herosection = document.querySelector('.main');
    const menu = document.createElement('div');
    menu.className ="men";
    // console.log(menu.className)
    menu.innerHTML=html;
    herosection.append(menu);
};