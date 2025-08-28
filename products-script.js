// Extended products data
const allProducts = [
    {
        id: 1,
        name: "Bamboo Water Bottle",
        price: 24.99,
        rating: 4.8,
        reviews: 234,
        badge: ["Eco Choice"],
        image: "https://images.pexels.com/photos/892649/pexels-photo-892649.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        description: "Sustainable bamboo water bottle with stainless steel interior. Perfect for eco-conscious hydration on the go.",
        category: "eco-products",
        features: ["BPA-Free", "Leak-proof", "24-hour insulation", "Eco-friendly"],
        images: [
            "https://images.pexels.com/photos/892649/pexels-photo-892649.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
            "https://images.pexels.com/photos/3735641/pexels-photo-3735641.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
            "https://images.pexels.com/photos/6332003/pexels-photo-6332003.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
        ]
    },
    {
        id: 2,
        name: "Smart Garden Kit",
        price: 89.99,
        rating: 4.9,
        reviews: 189,
        badge: ["Best Seller"],
        image: "https://images.pexels.com/photos/4503733/pexels-photo-4503733.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        description: "Indoor hydroponic garden system with LED grow lights. Grow fresh herbs and vegetables year-round.",
        category: "gardening",
        features: ["LED Grow Lights", "Self-watering", "App Control", "6 Pod Capacity"],
        images: [
            "https://images.pexels.com/photos/4503733/pexels-photo-4503733.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
            "https://images.pexels.com/photos/1029844/pexels-photo-1029844.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
        ]
    },
    {
        id: 3,
        name: "Solar Power Bank",
        price: 45.99,
        rating: 4.7,
        reviews: 312,
        badge: ["Tech Pick"],
        image: "https://images.pexels.com/photos/5083408/pexels-photo-5083408.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        description: "20000mAh solar charger with dual USB ports. Never run out of power during outdoor adventures.",
        category: "tech",
        features: ["20000mAh Capacity", "Solar Charging", "Waterproof", "LED Flashlight"],
        images: [
            "https://images.pexels.com/photos/5083408/pexels-photo-5083408.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
        ]
    },
    {
        id: 4,
        name: "Organic Yoga Mat",
        price: 59.99,
        rating: 4.9,
        reviews: 567,
        badge: ["Premium"],
        image: "https://images.pexels.com/photos/4498318/pexels-photo-4498318.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        description: "Natural rubber yoga mat with alignment guides. Non-toxic, biodegradable, and perfect grip.",
        category: "wellness",
        features: ["Natural Rubber", "Non-slip Surface", "Alignment Guides", "Biodegradable"],
        images: [
            "https://images.pexels.com/photos/4498318/pexels-photo-4498318.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
            "https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
        ]
    },
    {
        id: 5,
        name: "Reusable Produce Bags Set",
        price: 15.99,
        rating: 4.8,
        reviews: 892,
        badge: ["Value Pack"],
        image: "https://images.pexels.com/photos/3641056/pexels-photo-3641056.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        description: "Set of 12 mesh produce bags in various sizes. Washable, durable, and plastic-free shopping solution.",
        category: "eco-products",
        features: ["12 Bags Set", "Machine Washable", "Various Sizes", "Drawstring Closure"],
        images: [
            "https://images.pexels.com/photos/3641056/pexels-photo-3641056.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
        ]
    },
    {
        id: 6,
        name: "Essential Oil Diffuser",
        price: 34.99,
        rating: 4.7,
        reviews: 445,
        badge: ["Relaxation"],
        image: "https://images.pexels.com/photos/6621472/pexels-photo-6621472.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        description: "Ultrasonic aromatherapy diffuser with color-changing LED lights. Create a calming atmosphere naturally.",
        category: "home",
        features: ["7 LED Colors", "Auto Shut-off", "300ml Capacity", "Whisper Quiet"],
        images: [
            "https://images.pexels.com/photos/6621472/pexels-photo-6621472.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
            "https://images.pexels.com/photos/6238120/pexels-photo-6238120.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
        ]
    },
    {
        id: 7,
        name: "Compost Bin Kitchen",
        price: 29.99,
        rating: 4.6,
        reviews: 223,
        badge: ["Eco Choice"],
        image: "https://images.pexels.com/photos/4259707/pexels-photo-4259707.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        description: "Countertop compost bin with charcoal filter. Stylish and odor-free kitchen composting solution.",
        category: "eco-products",
        features: ["Charcoal Filter", "1.3 Gallon", "Stainless Steel", "Dishwasher Safe"],
        images: [
            "https://images.pexels.com/photos/4259707/pexels-photo-4259707.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
        ]
    },
    {
        id: 8,
        name: "Meditation Cushion Set",
        price: 79.99,
        rating: 4.8,
        reviews: 156,
        badge: ["Premium", "New"],
        image: "https://images.pexels.com/photos/3820389/pexels-photo-3820389.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        description: "Organic cotton meditation cushion with removable cover. Perfect support for your meditation practice.",
        category: "wellness",
        features: ["Organic Cotton", "Buckwheat Fill", "Removable Cover", "Carry Handle"],
        images: [
            "https://images.pexels.com/photos/3820389/pexels-photo-3820389.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
        ]
    },
    {
        id: 9,
        name: "Beeswax Food Wraps",
        price: 18.99,
        rating: 4.7,
        reviews: 678,
        badge: ["Eco Choice"],
        image: "https://images.pexels.com/photos/7262389/pexels-photo-7262389.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        description: "Reusable beeswax food wraps set. Natural alternative to plastic wrap for food storage.",
        category: "eco-products",
        features: ["100% Natural", "Reusable", "3 Sizes", "Compostable"],
        images: [
            "https://images.pexels.com/photos/7262389/pexels-photo-7262389.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
        ]
    },
    {
        id: 10,
        name: "Smart Air Purifier",
        price: 149.99,
        rating: 4.9,
        reviews: 423,
        badge: ["Best Seller", "Tech Pick"],
        image: "https://images.pexels.com/photos/8103089/pexels-photo-8103089.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        description: "HEPA air purifier with smart controls. Clean air for rooms up to 500 sq ft.",
        category: "tech",
        features: ["HEPA Filter", "App Control", "Air Quality Sensor", "Quiet Mode"],
        images: [
            "https://images.pexels.com/photos/8103089/pexels-photo-8103089.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
        ]
    },
    {
        id: 11,
        name: "Bamboo Cutlery Set",
        price: 12.99,
        rating: 4.6,
        reviews: 334,
        badge: ["Travel Essential"],
        image: "https://images.pexels.com/photos/3297502/pexels-photo-3297502.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        description: "Portable bamboo cutlery set with carrying case. Perfect for zero-waste dining on the go.",
        category: "eco-products",
        features: ["Bamboo Material", "Travel Case", "Dishwasher Safe", "Lightweight"],
        images: [
            "https://images.pexels.com/photos/3297502/pexels-photo-3297502.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
        ]
    },
    {
        id: 12,
        name: "Himalayan Salt Lamp",
        price: 39.99,
        rating: 4.5,
        reviews: 567,
        badge: ["Wellness"],
        image: "https://images.pexels.com/photos/3476860/pexels-photo-3476860.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
        description: "Authentic Himalayan salt lamp with wooden base. Creates warm ambiance and purifies air.",
        category: "home",
        features: ["100% Natural", "Dimmer Switch", "Wooden Base", "UL Certified"],
        images: [
            "https://images.pexels.com/photos/3476860/pexels-photo-3476860.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop"
        ]
    }
];

// DOM Elements
const productsPageGrid = document.getElementById('productsPageGrid');
const productCategoryFilter = document.getElementById('productCategoryFilter');
const priceFilter = document.getElementById('priceFilter');
const ratingFilter = document.getElementById('ratingFilter');
const productSearch = document.getElementById('productSearch');
const productSearchBtn = document.getElementById('productSearchBtn');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const productModal = document.getElementById('productModal');
const modalProductContent = document.getElementById('modalProductContent');
const modalClose = document.querySelector('.modal-close');
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

// State
let displayedProducts = 6;
let filteredProducts = [...allProducts];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupEventListeners();
});

// Load Products
function loadProducts() {
    const productsToShow = filteredProducts.slice(0, displayedProducts);
    productsPageGrid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsPageGrid.appendChild(productCard);
    });
    
    // Update load more button visibility
    if (displayedProducts >= filteredProducts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-page-card';
    
    const badgesHtml = product.badge.map(badge => {
        const badgeClass = badge.toLowerCase().replace(/\s+/g, '');
        return `<span class="product-badge-item badge-${badgeClass}">${badge}</span>`;
    }).join('');
    
    const starsHtml = generateStars(product.rating);
    
    card.innerHTML = `
        <div class="product-badges">
            ${badgesHtml}
        </div>
        <div class="product-page-image-wrapper">
            <img src="${product.image}" alt="${product.name}" class="product-page-image" loading="lazy">
        </div>
        <div class="product-page-info">
            <div class="product-page-category">${product.category.replace('-', ' ')}</div>
            <h3 class="product-page-name">${product.name}</h3>
            <div class="product-page-price-rating">
                <span class="product-page-price">$${product.price}</span>
                <div class="product-page-rating">
                    <span class="product-stars">${starsHtml}</span>
                    <span>(${product.reviews})</span>
                </div>
            </div>
            <p class="product-page-description">${product.description}</p>
            <div class="product-page-features">
                ${product.features.slice(0, 2).map(feature => 
                    `<div class="product-feature">
                        <i class="fas fa-check"></i>
                        <span>${feature}</span>
                    </div>`
                ).join('')}
            </div>
            <div class="product-page-actions">
                <button class="btn-product btn-view-details" data-product-id="${product.id}">
                    View Details
                </button>
                <button class="btn-product btn-add-wishlist">
                    <i class="far fa-heart"></i>
                </button>
            </div>
        </div>
    `;
    
    // Add click event for view details
    const viewDetailsBtn = card.querySelector('.btn-view-details');
    viewDetailsBtn.addEventListener('click', () => showProductModal(product));
    
    return card;
}

// Generate Stars HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let starsHtml = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHtml += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        starsHtml += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        starsHtml += '<i class="far fa-star"></i>';
    }
    
    return starsHtml;
}

// Show Product Modal
function showProductModal(product) {
    const modalContent = `
        <div class="modal-product-layout">
            <div class="modal-product-images">
                <img src="${product.images[0]}" alt="${product.name}" class="modal-main-image" id="modalMainImage">
                <div class="modal-image-gallery">
                    ${product.images.map((img, index) => 
                        `<img src="${img}" alt="${product.name}" class="modal-thumb-image ${index === 0 ? 'active' : ''}" data-index="${index}">`
                    ).join('')}
                </div>
            </div>
            <div class="modal-product-details">
                <h2>${product.name}</h2>
                <div class="modal-product-meta">
                    <span class="modal-price">$${product.price}</span>
                    <div class="modal-rating">
                        <span class="product-stars">${generateStars(product.rating)}</span>
                        <span>${product.rating} (${product.reviews} reviews)</span>
                    </div>
                </div>
                <p class="modal-description">${product.description}</p>
                <div class="modal-features">
                    <h3>Key Features</h3>
                    <ul class="modal-features-list">
                        ${product.features.map(feature => 
                            `<li><i class="fas fa-check-circle"></i> ${feature}</li>`
                        ).join('')}
                    </ul>
                </div>
                <div class="modal-actions">
                    <button class="btn btn-primary">Buy Now</button>
                    <button class="btn btn-secondary">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
    
    modalProductContent.innerHTML = modalContent;
    productModal.classList.add('active');
    
    // Setup image gallery
    setupImageGallery();
}

// Setup Image Gallery
function setupImageGallery() {
    const mainImage = document.getElementById('modalMainImage');
    const thumbImages = document.querySelectorAll('.modal-thumb-image');
    
    thumbImages.forEach(thumb => {
        thumb.addEventListener('click', () => {
            mainImage.src = thumb.src;
            thumbImages.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Category filter
    productCategoryFilter.addEventListener('change', filterProducts);
    
    // Price filter
    priceFilter.addEventListener('change', filterProducts);
    
    // Rating filter
    ratingFilter.addEventListener('change', filterProducts);
    
    // Search
    productSearchBtn.addEventListener('click', searchProducts);
    productSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchProducts();
        }
    });
    
    // Load more
    loadMoreBtn.addEventListener('click', () => {
        displayedProducts += 6;
        loadProducts();
    });
    
    // Modal close
    modalClose.addEventListener('click', () => {
        productModal.classList.remove('active');
    });
    
    // Close modal on outside click
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            productModal.classList.remove('active');
        }
    });
}

// Filter Products
function filterProducts() {
    let filtered = [...allProducts];
    
    // Category filter
    const category = productCategoryFilter.value;
    if (category) {
        filtered = filtered.filter(p => p.category === category);
    }
    
    // Price filter
    const priceRange = priceFilter.value;
    if (priceRange) {
        if (priceRange === '0-25') {
            filtered = filtered.filter(p => p.price <= 25);
        } else if (priceRange === '25-50') {
            filtered = filtered.filter(p => p.price > 25 && p.price <= 50);
        } else if (priceRange === '50-100') {
            filtered = filtered.filter(p => p.price > 50 && p.price <= 100);
        } else if (priceRange === '100+') {
            filtered = filtered.filter(p => p.price > 100);
        }
    }
    
    // Rating filter
    const minRating = parseFloat(ratingFilter.value);
    if (minRating) {
        filtered = filtered.filter(p => p.rating >= minRating);
    }
    
    filteredProducts = filtered;
    displayedProducts = 6;
    loadProducts();
}

// Search Products
function searchProducts() {
    const searchTerm = productSearch.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredProducts = [...allProducts];
    } else {
        filteredProducts = allProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.features.some(f => f.toLowerCase().includes(searchTerm))
        );
    }
    
    displayedProducts = 6;
    loadProducts();
}