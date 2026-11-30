// ==============================
// Business Configuration
// ==============================

const WHATSAPP_NUMBER = "8801952862307";


// ==============================
// Product Data
// ==============================

const products = [

    {
        id: 1,
        name: "প্রাকৃতিক মধু",
        image: "images/honey.jpg",
        price: 1200
    },

    {
        id: 2,
        name: "Honey Roasted Almonds",
        image: "images/honey-nuts.jpg",
        price: 850
    },

    {
        id: 3,
        name: "Cashew Nuts",
        image: "images/cashew.jpg",
        price: 750
    },

    {
        id: 4,
        name: "Almonds",
        image: "images/almonds.jpg",
        price: 950
    },

    {
        id: 5,
        name: "কিসমিস",
        image: "images/raisins.jpg",
        price: 650
    },

    {
        id: 6,
        name: "খেজুর",
        image: "images/dates.jpg",
        price: 800
    },

    {
        id: 7,
        name: "খেজুরের গুড়",
        image: "images/date-molasses.jpg",
        price: 500
    },

    {
        id: 8,
        name: "খাঁটি ঘি",
        image: "images/ghee.jpg",
        price: 900
    },

    {
        id: 9,
        name: "শুকনা ফল",
        image: "images/dried-fruit-1.jpg",
        price: 850
    },

    {
        id: 10,
        name: "শুকনা ফল Premium",
        image: "images/dried-fruit-2.jpg",
        price: 950
    }

];


// ==============================
// Cart Storage
// ==============================

let cart = [];

try {

    const savedCart = JSON.parse(localStorage.getItem("uddoktaCart"));

    cart = Array.isArray(savedCart) ? savedCart : [];

} catch (error) {

    cart = [];

}


// ==============================
// Display Products
// ==============================

const productContainer = document.getElementById("productContainer");

function displayProducts() {

    productContainer.innerHTML = "";

    products.forEach(product => {

        productContainer.innerHTML += `

            <div class="col-6 col-md-4 col-lg-3">

                <div class="product-card">

                    <div class="product-image">

                        <img src="${product.image}"
                            alt="${product.name}">

                    </div>

                    <div class="product-info">

                        <h5>${product.name}</h5>

                        <div class="product-price">
                            ৳ ${product.price.toLocaleString("en-BD")}
                        </div>

                        <button class="btn product-button"
                            onclick="addToCart(${product.id})">

                            <i class="bi bi-cart-plus"></i>
                            Add to Cart

                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}


// ==============================
// Save Cart
// ==============================

function saveCart() {

    localStorage.setItem("uddoktaCart", JSON.stringify(cart));

}


// ==============================
// Add To Cart
// ==============================

function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1

        });

    }

    updateCart();

}


// ==============================
// Update Cart
// ==============================

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");

    const cartTotal = document.getElementById("cartTotal");

    let total = 0;

    let totalQuantity = 0;

    cartItems.innerHTML = "";


    cart.forEach(product => {

        const subtotal = product.price * product.quantity;

        total += subtotal;

        totalQuantity += product.quantity;


        cartItems.innerHTML += `

            <tr>

                <td>${product.name}</td>

                <td>
                    ৳ ${product.price.toLocaleString("en-BD")}
                </td>

                <td>

                    <input type="number"
                        min="1"
                        value="${product.quantity}"
                        class="form-control cart-quantity"
                        onchange="changeQuantity(${product.id}, this.value)">

                </td>

                <td>
                    ৳ ${subtotal.toLocaleString("en-BD")}
                </td>

                <td>

                    <button class="btn btn-danger btn-sm"
                        onclick="removeFromCart(${product.id})">

                        <i class="bi bi-trash"></i>

                    </button>

                </td>

            </tr>

        `;

    });


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <tr>

                <td colspan="5">
                    আপনার Shopping Cart এখনো খালি।
                </td>

            </tr>

        `;

    }


    cartCount.innerText = totalQuantity;

    cartTotal.innerText = total.toLocaleString("en-BD");


    saveCart();

}


// ==============================
// Change Quantity
// ==============================

function changeQuantity(productId, value) {

    const product = cart.find(item => item.id === productId);

    if (!product) return;

    const quantity = Number(value);

    if (!Number.isInteger(quantity) || quantity < 1) {

        updateCart();

        return;

    }

    product.quantity = quantity;

    updateCart();

}


// ==============================
// Remove Product
// ==============================

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    updateCart();

}


// ==============================
// Clear Cart
// ==============================

function clearCart() {

    if (cart.length === 0) {

        alert("আপনার Cart ইতিমধ্যে খালি।");

        return;

    }

    if (confirm("আপনি কি সম্পূর্ণ Cart খালি করতে চান?")) {

        cart = [];

        updateCart();

    }

}


// ==============================
// Show Cart
// ==============================

function showCart() {

    document.getElementById("cart").scrollIntoView({

        behavior: "smooth"

    });

}


// ==============================
// Finalize Order
// ==============================

function goToCheckout() {

    if (cart.length === 0) {

        alert("আপনার Shopping Cart খালি! প্রথমে পণ্য যোগ করুন।");

        return;

    }

    document.getElementById("order").scrollIntoView({

        behavior: "smooth"

    });

}


// ==============================
// Order Form Submission
// ==============================

document.getElementById("orderForm").addEventListener("submit", function(event) {

    event.preventDefault();


    if (cart.length === 0) {

        alert("আপনার Shopping Cart খালি!");

        showCart();

        return;

    }


    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const address = document.getElementById("customerAddress").value.trim();


    if (!name || !phone || !address) {

        alert("অনুগ্রহ করে সব তথ্য পূরণ করুন।");

        return;

    }


    let total = 0;

    let orderDetails = "";


    cart.forEach((product, index) => {

        const subtotal = product.price * product.quantity;

        total += subtotal;


        orderDetails += `

${index + 1}. ${product.name}

Quantity: ${product.quantity}

Price: ৳${product.price}

Subtotal: ৳${subtotal}

`;

    });


    const message = `

*NEW ORDER - UDDOKTA SHEBA*

----------------------------

*CUSTOMER INFORMATION*

Name: ${name}

Phone: ${phone}

Address: ${address}

----------------------------

*ORDER DETAILS*

${orderDetails}

----------------------------

*TOTAL AMOUNT: ৳${total}*

----------------------------

Thank you for shopping with Uddokta Sheba.

`;


    const whatsappURL =

        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;


    window.open(whatsappURL, "_blank");

});


// ==============================
// Initialize Website
// ==============================

displayProducts();

updateCart();

// ==============================
// Go To Checkout
// ==============================

function goToCheckout() {

    if (cart.length === 0) {

        alert("Your Shopping Cart is Empty!");

        return;

    }

    const cartElement = document.getElementById("shoppingCart");

    const cartInstance = bootstrap.Offcanvas.getOrCreateInstance(cartElement);


    cartElement.addEventListener("hidden.bs.offcanvas", function() {

        document.getElementById("order").scrollIntoView({

            behavior: "smooth"

        });

    }, { once: true });


    cartInstance.hide();

}