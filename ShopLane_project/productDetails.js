console.log('form product details js file')

// get preview and detail container
const previewImg = document.getElementById('previwe-section')
const prodctDetailSection = document.getElementById('product-detail-section')
const totalItems = document.getElementById('cart-count');


// url or api link
const productDetailUrl = 'https://5d76bf96515d1a0014085cf9.mockapi.io/product'
const param = new URLSearchParams(window.location.search);
const productId = param.get('id')
console.log(productId)


// fetch data
const productDetails = async ()=>{
    const res = await fetch(`https://5d76bf96515d1a0014085cf9.mockapi.io/product/${productId}`);
    const data = await res.json();
    console.log(data)
    showDetails(data)
    addToCart(data);
}   

productDetails();


// show detail function
const showDetails = (product) =>{
let previewImage =    document.getElementById('product-image'); // dom element
 previewImage.src = product.preview;
        document.getElementById('product-name').textContent = product.name;
        document.getElementById('product-brand').textContent = product.brand;
        document.getElementById('product-price').textContent = `Price: Rs ${product.price}`;
        document.getElementById('product-description').textContent = product.description;
        let  imageContainer = document.getElementById('small-image-container')
        product.photos.forEach((photo, index )=> {
            console.log(photo)
          let image = document.createElement('img')
          image.classList.add('small-image')
          image.src += photo
          imageContainer.appendChild(image)
          image.addEventListener('click',(e)=>{
            previewImage.src = photo
          })
        });   
}

function addToCart(data){
 
  const addToCartBtn = document.getElementById('add-to-cart-btn')
  addToCartBtn.addEventListener('click',(e)=>{

    // to get items form the local storage 
    let items = JSON.parse(localStorage.getItem('cartItems')) || [];
    console.log(items);

    // add new item to the array
    items.push(data);

    // //  Save updated array back to localStorage
    localStorage.setItem('cartItems',JSON.stringify(items))

    // items in the cart  
    console.log(`Items in cart: ${items.length}`);
     totalItems.innerText = `${items.length}`

  })
  let items = JSON.parse(localStorage.getItem('cartItems')) || [];
  totalItems.innerText = `${items.length}`
}



// localStorage.clear()


