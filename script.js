const products = [
    {
        id: 1,
        name: "iPhone 15",
        price: 899,
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
        description: "Apple smartphone with excellent camera.",
        category: "Electronics"
    },
    {
        id: 2,
        name: "Headphones",
        price: 120,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        description: "High quality wireless headphones.",
        category: "Electronics"
    },
    {
        id: 3,
        name: "Smart Watch",
        price: 200,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description: "Modern smartwatch for everyday use.",
        category: "Electronics"
    },
    {
        id: 4,
        name: "Laptop",
        price: 1100,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
        description: "Powerful laptop for work and gaming.",
        category: "Electronics"
    },
    {
        id: 5,
        name: "T-Shirt",
        price: 25,
        image: "https://plus.unsplash.com/premium_photo-1718913936342-eaafff98834b?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        description: "Comfortable cotton T-shirt.",
        category: "Clothes"
    },
    {
        id: 6,
        name: "Jacket",
        price: 85,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
        description: "Stylish jacket for cold weather.",
        category: "Clothes"
    },
    {
        id: 7,
        name: "Nike Shoes",
        price: 150,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        description: "Comfortable sports shoes.",
        category: "Shoes"
    },
    {
        id: 8,
        name: "Running Shoes",
        price: 95,
        image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        description: "Perfect shoes for running.",
        category: "Shoes"
    }
];

let cart = [];
let wishlist = [];
let currentCategory = "All";
let currentSearch = "";
let currentSort = "default";

const productContainer = document.querySelector("#productContainer");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const subtotalElement = document.querySelector("#subtotal");
const discountElement = document.querySelector("#discount");
const totalElement = document.querySelector("#total");
const searchInput = document.querySelector("#searchInput");
const wishlistContainer = document.querySelector("#wishlistContainer");


function renderProducts() {
    let filteredProducts = products.filter(function(product) {
        const matchesCategory =
            currentCategory === "All" ||
            product.category === currentCategory;
        const matchesSearch =
            product.name.toLowerCase().includes(currentSearch) ||
            product.description.toLowerCase().includes(currentSearch);
        return matchesCategory && matchesSearch;
    });
    if (currentSort === "asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }
    else if (currentSort === "desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    if (filteredProducts.length === 0) {
        productContainer.innerHTML = "<p>No products found!</p>";
        return;
    }
    productContainer.innerHTML = filteredProducts.map(function(product) {
        const isFavorite = wishlist.includes(product.id);
        return `
            <div class="product-card">
                <button
                    class="wishlist-btn"
                    onclick="toggleWishlist(${product.id})">
                    ${isFavorite ? "❤️" : "🤍"}
                </button>
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p class="price">$${product.price}</p>

                <p>Category: ${product.category}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;
    }).join("");
}

function addToCart(id) {
    const product = products.find(function(item) {
        return item.id === id;
    });
    const existingProduct = cart.find(function(item) {
        return item.id === id;
    });

    if (existingProduct) {
        existingProduct.quantity++;
    }
    else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    renderCart();
}


function removeFromCart(id) {
    const index = cart.findIndex(function(item) {
        return item.id === id;
    });
    if (index !== -1) {
        cart.splice(index, 1);
    }
    renderCart();
}

function changeQuantity(id, amount) {
    const product = cart.find(function(item) {
        return item.id === id;
    });
    if (!product) return;
    product.quantity += amount;
    if (product.quantity <= 0) {
        removeFromCart(id);
    }
    else {
        renderCart();
    }
}

function calculateTotal() {
    const subtotal = cart.reduce(function(total, product) {
        return total + product.price * product.quantity;
    }, 0);
    const discount = subtotal * 0.10;
    const total = subtotal - discount;
    return {
        subtotal,
        discount,
        total
    };
}


function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }
    else {
        cartItems.innerHTML = cart.map(function(product) {
            return `
                <div class="cart-item">
                    <div>
                        <h3>${product.name}</h3>
                        <p>$${product.price}</p>
                    </div>
                    <div>
                        <button onclick="changeQuantity(${product.id}, -1)">
                            -
                        </button>
                        <span>${product.quantity}</span>
                        <button onclick="changeQuantity(${product.id}, 1)">
                            +
                        </button>
                    </div>
                    <p>
                        $${(product.price * product.quantity).toFixed(2)}
                    </p>
                    <button onclick="removeFromCart(${product.id})">
                        Remove
                    </button>
                </div>
            `;
        }).join("");
    }
    const count = cart.reduce(function(total, product) {
        return total + product.quantity;
    }, 0);
    cartCount.textContent = count;
    const prices = calculateTotal();
    subtotalElement.textContent = prices.subtotal.toFixed(2);
    discountElement.textContent = prices.discount.toFixed(2);
    totalElement.textContent = prices.total.toFixed(2);
}


searchInput.addEventListener("input", function() {
    currentSearch = this.value.toLowerCase();
    renderProducts();
});


const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        currentCategory = this.dataset.category;
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");
        renderProducts();
    });
});

document.querySelector("#sortAsc").addEventListener("click", function() {
    currentSort = "asc";
    renderProducts();
});

document.querySelector("#sortDesc").addEventListener("click", function() {
    currentSort = "desc";
    renderProducts();
});


document.querySelector("#clearCart").addEventListener("click", function() {
    cart = [];
    renderCart();
});

document.querySelector("#checkout").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
    }
    else {
        alert("Order successfully placed!");

        cart = [];

        renderCart();
    }
});

document.querySelector("#cartButton").addEventListener("click", function() {

    document.querySelector("#cart").scrollIntoView({
        behavior: "smooth"
    });
});

function toggleWishlist(id) {
    const index = wishlist.indexOf(id);
    if (index === -1) {
        wishlist.push(id);
    }
    else {
        wishlist.splice(index, 1);
    }

    renderProducts();
    renderWishlist();
}

function renderWishlist() {
    const favoriteProducts = products.filter(function(product) {
        return wishlist.includes(product.id);
    });
    if (favoriteProducts.length === 0) {
        wishlistContainer.innerHTML = "<p>Your wishlist is empty!</p>";
        return;
    }
    wishlistContainer.innerHTML = favoriteProducts.map(function(product) {
        return `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">$${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <button onclick="toggleWishlist(${product.id})">
                    Remove ❤️
                </button>
            </div>
        `;
    }).join("");
}

document.querySelector("#darkMode").addEventListener("click", function() {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        this.textContent = "☀️ Light Mode";
    }
    else {
        this.textContent = "🌙 Dark Mode";
    }
});
renderProducts();
renderCart();
renderWishlist();
