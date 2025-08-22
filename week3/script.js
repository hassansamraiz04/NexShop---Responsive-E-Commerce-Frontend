// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 89.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        rating: 4.5,
        description: "Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals who need focus."
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        price: 129.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        rating: 5,
        description: "Advanced smartwatch with fitness tracking, heart rate monitoring, and smartphone connectivity. Stay connected and track your health metrics."
    },
    {
        id: 3,
        name: "Wireless Earbuds",
        price: 59.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        rating: 4,
        description: "Compact wireless earbuds with crystal clear sound and comfortable fit. Perfect for workouts and daily commutes."
    },
    {
        id: 4,
        name: "Gaming Keyboard",
        price: 79.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        rating: 4.5,
        description: "Mechanical gaming keyboard with RGB lighting and programmable keys. Enhance your gaming experience with responsive keys and customizable lighting."
    },
    {
        id: 5,
        name: "Bluetooth Speaker",
        price: 49.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        rating: 4,
        description: "Portable Bluetooth speaker with powerful sound and waterproof design. Take your music anywhere with this durable and compact speaker."
    },
    {
        id: 6,
        name: "Fitness Tracker",
        price: 39.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Zml0bmVzcyUyMHRyYWNrZXJ8ZW58MHx8MHx8fDA%3D",
        rating: 4,
        description: "Activity tracker with step counting, sleep monitoring, and call notifications. Stay on top of your fitness goals with this affordable tracker."
    },
    {
        id: 7,
        name: "Cotton T-Shirt",
        price: 24.99,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        rating: 4,
        description: "100% cotton t-shirt with comfortable fit and modern design. Available in multiple colors for everyday wear."
    },
    {
        id: 8,
        name: "Denim Jacket",
        price: 89.99,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        rating: 4.5,
        description: "Classic denim jacket with modern fit and durable construction. A timeless piece that never goes out of style."
    },
    {
        id: 9,
        name: "Running Shoes",
        price: 79.99,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        rating: 4.5,
        description: "Lightweight running shoes with cushioning and support for all types of runners. Perfect for training or casual wear."
    },
    {
        id: 10,
        name: "Sunglasses",
        price: 34.99,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        rating: 4,
        description: "Stylish sunglasses with UV protection and polarized lenses. Protect your eyes while looking fashionable."
    },
    {
        id: 11,
        name: "Leather Wallet",
        price: 45.99,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        rating: 4.5,
        description: "Genuine leather wallet with multiple card slots and bill compartments. A classic accessory that gets better with age."
    },
    {
        id: 12,
        name: "Coffee Maker",
        price: 69.99,
        category: "home",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        rating: 4.5,
        description: "Programmable coffee maker with thermal carafe to keep your coffee hot for hours. Start your day with the perfect brew."
    }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderShopProducts();
    updateCartCount();
    
    // Set up event listeners
    document.getElementById('sort-option').addEventListener('change', renderShopProducts);
    document.querySelectorAll('input[name="category"]').forEach(input => {
        input.addEventListener('change', renderShopProducts);
    });
    document.querySelectorAll('input[name="price"]').forEach(input => {
        input.addEventListener('change', renderShopProducts);
    });
    
    // Form submissions
    document.getElementById('shipping-form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Order placed successfully! Thank you for your purchase.');
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        showPage('home');
    });
    
    document.getElementById('contact-form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Message sent successfully! We will get back to you soon.');
        this.reset();
    });
});

// Show specific page
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active-page');
    });
    document.getElementById(pageId).classList.add('active-page');
    
    if (pageId === 'cart') {
        renderCart();
    }
}

// Render shop products with filters
function renderShopProducts() {
    const productsContainer = document.getElementById('shop-products');
    const sortOption = document.getElementById('sort-option').value;
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(input => input.value);
    const priceRange = document.querySelector('input[name="price"]:checked').value;
    
    // Filter products
    let filteredProducts = products.filter(product => {
        // Category filter
        if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
            return false;
        }
        
        // Price filter
        if (priceRange === '0-50' && product.price > 50) return false;
        if (priceRange === '50-100' && (product.price <= 50 || product.price > 100)) return false;
        if (priceRange === '100-200' && (product.price <= 100 || product.price > 200)) return false;
        if (priceRange === '200+' && product.price <= 200) return false;
        
        return true;
    });
    
    // Sort products
    if (sortOption === 'price-low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'name') {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    // Render products
    productsContainer.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = '<div class="empty-cart"><h3>No products found</h3><p>Try adjusting your filters</p></div>';
        return;
    }
    
    filteredProducts.forEach(product => {
        const productElement = document.createElement('div');
        productElement.className = 'product-card';
        productElement.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    ${renderRatingStars(product.rating)}
                </div>
                <button class="btn add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="btn view-details" onclick="showProductDetails(${product.id})">View Details</button>
            </div>
        `;
        productsContainer.appendChild(productElement);
    });
}

// Render rating stars
function renderRatingStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Show product details
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const detailContent = document.getElementById('detail-content');
    detailContent.innerHTML = `
        <div class="product-gallery">
            <div class="main-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="thumbnail-container">
                <div class="thumbnail">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="thumbnail">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="thumbnail">
                    <img src="${product.image}" alt="${product.name}">
                </div>
            </div>
        </div>
        <div class="product-details">
            <h1>${product.name}</h1>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <div class="product-rating">
                ${renderRatingStars(product.rating)}
                <span>(${product.rating})</span>
            </div>
            <p class="product-description">${product.description}</p>
            <div class="quantity-selector">
                <button class="quantity-btn" onclick="decreaseQuantity()">-</button>
                <span class="quantity" id="product-quantity">1</span>
                <button class="quantity-btn" onclick="increaseQuantity()">+</button>
            </div>
            <button class="btn btn-primary add-to-cart" onclick="addToCart(${product.id}, parseInt(document.getElementById('product-quantity').textContent))">Add to Cart</button>
        </div>
    `;
    
    showPage('product-details');
}

// Quantity controls for product details
function increaseQuantity() {
    const quantityElement = document.getElementById('product-quantity');
    let quantity = parseInt(quantityElement.textContent);
    quantityElement.textContent = quantity + 1;
}

function decreaseQuantity() {
    const quantityElement = document.getElementById('product-quantity');
    let quantity = parseInt(quantityElement.textContent);
    if (quantity > 1) {
        quantityElement.textContent = quantity - 1;
    }
}

// Add to cart
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Show confirmation message
    const confirmation = document.createElement('div');
    confirmation.className = 'add-to-cart-confirmation';
    confirmation.innerHTML = `
        <div class="confirmation-content">
            <i class="fas fa-check-circle"></i>
            <p>Added to cart successfully!</p>
        </div>
    `;
    document.body.appendChild(confirmation);
    
    setTimeout(() => {
        confirmation.remove();
    }, 3000);
}

// Update cart count in navigation
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Render cart items
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '';
        cartItems.appendChild(emptyCart);
        updateCartSummary();
        return;
    }
    
    emptyCart.remove();
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-actions">
                    <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button class="remove-item" onclick="removeCartItem(${item.id})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
            <div class="cart-item-total">
                $${(item.price * item.quantity).toFixed(2)}
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    updateCartSummary();
    updateOrderSummary();
}

// Update cart item quantity
function updateCartItemQuantity(productId, newQuantity) {
    if (newQuantity < 1) {
        removeCartItem(productId);
        return;
    }
    
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        updateCartCount();
    }
}

// Remove item from cart
function removeCartItem(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

// Update cart summary
// Update cart summary
function updateCartSummary() {
    // Check if cart is empty
    if (cart.length === 0) {
        document.getElementById('subtotal').textContent = '$0.00';
        document.getElementById('shipping').textContent = '$0.00';
        document.getElementById('tax').textContent = '$0.00';
        document.getElementById('total').textContent = '$0.00';
        return;
    }
    
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 10 : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Update order summary for checkout
// Update order summary for checkout
function updateOrderSummary() {
    const orderItems = document.getElementById('order-items');
    orderItems.innerHTML = '';
    
    // Check if cart is empty
    if (cart.length === 0) {
        document.getElementById('order-subtotal').textContent = '$0.00';
        document.getElementById('order-shipping').textContent = '$0.00';
        document.getElementById('order-tax').textContent = '$0.00';
        document.getElementById('order-total').textContent = '$0.00';
        return;
    }
    
    cart.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <div class="order-item-info">
                <div class="order-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="order-item-details">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)}</p>
                </div>
            </div>
            <div class="order-item-quantity">
                x${item.quantity}
            </div>
        `;
        orderItems.appendChild(orderItem);
    });
    
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 10 : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    document.getElementById('order-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('order-shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('order-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('order-total').textContent = `$${total.toFixed(2)}`;
}