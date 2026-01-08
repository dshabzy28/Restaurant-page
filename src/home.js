export function hero () {
    const herosection = document.querySelector('.main');
    const mainText = document.createElement('div');
    mainText.className ="main-text";

    const span1 = document.createElement('span');
    const span2 = document.createElement('span');

    span1.className ="span1";
    span2.className ="span2";

    span1.textContent =`RANDELL's DINING`;
    span2.textContent = 'Where Dining Meets Luxury';

    mainText.append(span1,span2);
    herosection.append(mainText);

    console.log('hello')
};
