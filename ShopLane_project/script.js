// const totalItems = document.getElementById('cart-count');
// let items = JSON.parse(localStorage.getItem('cartItems')) || [];
//   totalItems.innerText = `${items.length}`


  //  carrousal function 
function carrousal() {
    const images = [
        './Assets/images/img1.png',
        './Assets/images/img2.png',
        './Assets/images/img3.png',
        './Assets/images/img4.png',


    ];

    let currentIndex = 0;
    const imgElement = document.getElementById('carouselImage');

    function showImage(index) {
        imgElement.src = images[index];
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
    }

    // Initialize the carousel
    showImage(currentIndex);

    // Auto-play every 3 seconds
    setInterval(nextImage, 3000);
}

carrousal(); // carrousal function call

//  FETCH DATA FROM AN API 


const url = "https://5d76bf96515d1a0014085cf9.mockapi.io/product"
fetchData = async () => {
    try {
        const res = await fetch(url)
        const data = await res.json();
        // console.log(data) 
        showCards(data);
        searchFunc(data)
    } catch (err) {
        console.log(err)
    }
}

fetchData();

const showCards = (data) => {
    console.log(data)
    const clothingContainer = document.getElementById('clothing-container');
    const accessoriesContainer = document.getElementById('accessories-container')


    data.forEach((product, index) => {
        console.log(product, index)
        // create a new div for each product card
        let productCard = document.createElement('div')
        productCard.classList.add('product-card')
        productCard.innerHTML += `
            <div class="product-image">
                <img src="${data[index].preview}" class="card-img" />
            </div>
            <div class="productCardDetail">
                <h4 class="product-name">${product.name}</h4>
                <h6 class="product-brand">${product.brand}</h6>
                <p class="product-price">Rs : ${product.price}</p>
            </div>
     `
          // Add click event to redirect to product details page
        productCard.addEventListener('click', () => {
            // Redirect with product ID in URL using query param
            window.location.href = `productDetails.html?id=${product.id}`;
        });

        if (product.isAccessory) {
            accessoriesContainer.appendChild(productCard);
        } else {
            clothingContainer.appendChild(productCard);
        }
    });

}

const totalItems = document.getElementById('cart-count');
let items = JSON.parse(localStorage.getItem('cartItems')) || [];
  totalItems.innerText = `${items.length}`


