

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        showOnHome: true,
        price: 1499,
        image: "images/headphones.jpg"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        showOnHome: true,
        price: 1999,
        image: "images/smartwatch.jpg"
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "fashion",
        showOnHome: true,
        price: 2499,
        image: "images/running-shoes.jpg"
    },
    {
        id: 4,
        name: "Backpack",
        category: "fashion",
        showOnHome: true,
        price: 999,
        image: "images/backpack.jpg"
    },
    {
        id: 5,
        name: "Bluetooth Speaker",
        category: "electronics",
        showOnHome: true,
        price: 1499,
        image: "images/speaker.jpg"
    },
    {
        id: 6,
        name: "Gaming Mouse",
        category: "electronics",
        showOnHome: true,
        price: 799,
        image: "images/mouse.jpg"
    },
    {
        id: 7,
        name: "Sports Shoes",
        category: "fashion",
        showOnHome: false,
        price: 1899,
        image: "images/sports-shoes.jpg"
    },
    {
        id: 8,
        name: "Casual Shoes",
        category: "fashion",
        showOnHome: false,
        price: 1599,
        image: "images/casual-shoes.jpg"
    },
    {
        id: 9,
        name: "Smartphone",
        category: "electronics",
        showOnHome: false,
        price: 12999,
        image: "images/smartphone.jpg"
    },
    {
        id: 10,
        name: "Laptop",
        category: "electronics",
        showOnHome: false,
        price: 45999,
        image: "images/laptop.jpg"
    },
    {
        id: 11,
        name: "T-Shirt",
        category: "fashion",
        showOnHome: false,
        price: 599,
        image: "images/tshirt.jpg"
    },
    {
        id: 12,
        name: "Jeans",
        category: "fashion",
        showOnHome: false,
        price: 1199,
        image: "images/jeans.jpg"
    },
    {
        id: 13,
        name: "Wireless Earbuds",
        category: "electronics",
        showOnHome: false,
        price: 999,
        image: "images/earbuds.jpg"
    },
    {
        id: 14,
        name: "Formal Shoes",
        category: "fashion",
        showOnHome: false,
        price: 2199,
        image: "images/formal-shoes.jpg"
    },
    {
        id: 15,
        name: "Power Bank",
        category: "electronics",
        showOnHome: false,
        price: 899,
        image: "images/powerbank.jpg"
    },
    {
        id: 16,
        name: "smartphone",
        category: "electronics",
        showOnHome: true,
        price: 15499,
        image: "images/phone.jpg"
    },
    {
        id: 17,
        name: "smartphone",
        category: "electronics",
        showOnHome: false,
        price: 49999,
        image: "images/iphone.jpg"
    }
];

const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

function displayProducts() {

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(function(product) {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory &&
       (searchText !== "" || product.showOnHome);
    });
    if (sortFilter.value === "low") {
    filteredProducts.sort(function(a, b) {
        return a.price - b.price;
    });
}

if (sortFilter.value === "high") {
    filteredProducts.sort(function(a, b) {
        return b.price - a.price;
    });
}

    productContainer.innerHTML = "";

    filteredProducts.forEach(function(product) {

        productContainer.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="showProductDetails(${product.id})">
                    View Details
                </button>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;

    });

    if (filteredProducts.length === 0) {
        productContainer.innerHTML = "<p>No products found!</p>";
    }
}

searchInput.addEventListener("input", displayProducts);
categoryFilter.addEventListener("change", displayProducts);
sortFilter.addEventListener("change", displayProducts);

displayProducts();

function showProductDetails(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    alert(
        "Product: " + product.name +
        "\nPrice: ₹" + product.price +
        "\nCategory: " + product.category
    );
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

function addToCart(productId) {

    const selectedProduct = products.find(function(product) {
        return product.id === productId;
    });

    const existingItem = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...selectedProduct,
            quantity: 1
        });
    }

    updateCart();
    alert(selectedProduct.name + " added to cart!");
}

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    }

    cart.forEach(function(item) {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>
                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
                <p>Subtotal: ₹${item.price * item.quantity}</p>
                <button onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;

    });

    localStorage.setItem("cart", JSON.stringify(cart));
    cartCount.textContent = count;
    totalPrice.textContent = total;
}
function removeFromCart(productId) {

    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    updateCart();
}
function changeQuantity(productId, change) {

    const item = cart.find(function(item) {
        return item.id === productId;
    });

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}
const checkoutBtn = document.getElementById("checkoutBtn");

checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order placed successfully! Thank you for shopping with ShopEase.");

    cart = [];
    updateCart();
});
updateCart();