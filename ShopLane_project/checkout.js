console.log('checkout')



let items = localStorage.getItem('cartItems') || []
items = JSON.parse(items);
console.log(items);
const totalItems = document.getElementById('cart-count');
const cardContainer = document.getElementById('card-container');
const cardItemLeft = document.getElementById('card-item-left')
const cardItemRight = document.getElementById('card-item-right')
console.log(cardContainer);
if(items.length > 0){
    items.forEach((item)=>{
        const card =document.createElement('div');
        card.classList.add('item-card');
        card.innerHTML = `
                <div class="item-image">
                <img src="${item.preview}" class="item-image" style="width:100px;height: 150px;"/>
                </div>
                <div class="item-detail">
                 <h5 class="item-name">${item.name}</h5>
                <p id="quantity"> 0</p>
                 <p class="item-price" style="margin-top: 20px">Amount Rs: ${item.price}</p>
                </div>
           
        `;
        cardItemLeft.appendChild(card);    
    })
}else{
    console.log('items not found')
}
  items = JSON.parse(localStorage.getItem('cartItems')) || [];
  totalItems.innerText = `${items.length}`
