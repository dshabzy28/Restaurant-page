const data ={
    email : 'randell@gmail.com',
    phone : '+1234567890',
    address :'123 heaven road',
    text:"CONTACT US"
};


export function contact () {
    let html;

    html=`
    <div class="contactcss">
        <div class="head">${data.text}</div>
        <div>${data.email}</div>
        <div>${data.phone}</div>
        <div>${data.address}</div>
    </div>
    `
    const herosection = document.querySelector('.main');
    const contact = document.createElement('div');
    contact.className ="cont";
    console.log(contact.className)
    contact.innerHTML=html;
    herosection.append(contact);
};
