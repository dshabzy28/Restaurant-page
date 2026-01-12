const data ={
    resturant:`Randell's Resturant`,
    first:'RANDELL’s DINING is a refined culinary destination created for those who appreciate exceptional food served in an atmosphere of elegance. Every detail of our restaurant is thoughtfully designed to deliver a memorable experience, from our stylish interiors to the warm, attentive service that makes every guest feel valued. We believe dining should be more than a meal—it should be an experience.',
    second:'Guided by our motto, “Where Dining Meets Luxury,” we blend premium ingredients, expertly crafted dishes, and a sophisticated ambiance to redefine modern dining. Whether you’re celebrating a special occasion or enjoying a quiet meal, RANDELL’s DINING offers the perfect balance of comfort, taste, and luxury.'
};

export function about () {
    let html;

    html=`
    <div class="aboutcss">
        <h1>${data.resturant}</h1>
        <p>${data.first}</p>
        <p>${data.second}</p>
    </div>
    `
    const herosection = document.querySelector('.main');
    const about = document.createElement('div');
    about.className ="abut";
    console.log(about.className);
    about.innerHTML=html;
    herosection.append(about);
};