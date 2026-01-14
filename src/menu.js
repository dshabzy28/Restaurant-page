const data = [
    {Name:'RANDELL’s Signature Ribeye Steak', Description:`A perfectly grilled ribeye steak, seasoned with herbs and served with garlic butter and sautéed vegetables — juicy, tender, and full of flavor.`,Price:'₦14,500',image:"./assets/menu/choc.jpg"},
    {Name:'Creamy Truffle Fettuccine', Description:`Al dente fettuccine tossed in a rich truffle-cream sauce with parmesan and a hint of black pepper — luxurious and aromatic..`,Price:'₦9,200',image:''},
    {Name:'Mediterranean Quinoa & Feta Salad', Description:`Fresh quinoa mixed with cherry tomatoes, cucumbers, olives, and crumbled feta, dressed in lemon vinaigrette — light and refreshing.`,Price:'₦6,800',image:''},
    {Name:'Spicy Garlic Butter Prawns', Description:`Succulent prawns sautéed in spicy garlic butter sauce, served with seasonal greens and a wedge of lemon for zest.`,Price:'₦12,300',image:''},
    {Name:'Wood-Fired Margherita Pizza', Description:`Classic Italian pizza topped with fresh mozzarella, basil, and tomato sauce — wood-fired for that perfect crispy crust.`,Price:'₦8,000',image:''},
    {Name:'Decadent Chocolate Mousse', Description:`Rich, velvety chocolate mousse topped with whipped cream and dark chocolate shavings — the perfect sweet finish.`,Price:'₦5,000',image:''}    
];

export function menu () {
    let html="";

    data.forEach((data)=>{
        html+=`
        <div class="menucss">
            <img>
            <div>${data.Name}</div>
            <div>${data.Description}</div>
            <div>${data.Price}</div>    
            <div><img src="${data.image}"></div>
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