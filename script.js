// Article and Product Data
const articles = [
    {
        id: 13,
        title: "Makera 2025 Holiday Sale: The Last Great Sale of the Year",
        excerpt: "How Makera’s 2025 Holiday bundles help you turn a corner of your home into a real maker space.",
        category: "Tech Reviews",
        categorySlug: "tech-reviews",
        image: "image/Makera1.png",
        author: "Lily Chen",
        date: "December 20, 2025",
        content: "Makera’s 2025 Holiday Sale focuses on thoughtful bundles—machines plus the bits, filters and starter stock you actually need—so you can go from unboxing to first project without a second round of shopping."
    },
    {
        id: 12,
        title: "Lenovo: Discover the Latest Innovation in the AI Era",
        excerpt: "How Lenovo’s AI-ready laptops turn quiet background intelligence into smoother everyday work.",
        category: "Tech Reviews",
        categorySlug: "tech-reviews",
        image: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        author: "Alex Turner",
        date: "December 18, 2025",
        content: "Lenovo’s latest generation of AI-focused devices blend strong hardware, comfortable design and subtle on-device intelligence so your laptop simply feels calmer, faster and more helpful throughout the day."
    },
    {
        id: 10,
        title: "Bradford Exchange: Your Destination for Disney & PEANUTS",
        excerpt: "Explore licensed Disney and PEANUTS collectibles, décor, and gifts curated by Bradford Exchange.",
        category: "Tech Reviews",
        categorySlug: "tech-reviews",
        image: "image/Bradfordex1.png",
        author: "Olivia Turner",
        date: "December 12, 2025",
        content: "Bradford Exchange brings together Disney and PEANUTS collectibles with limited-edition art, décor, jewelry, and thoughtful gifts—perfect for fans who want display-ready pieces that feel authentic and memorable."
    },
    {
        id: 11,
        title: "Jessops: Celebrating 90 Years of Photography & Technology",
        excerpt: "How Jessops blends human guidance, curated gear, printing, and learning for creators.",
        category: "Tech Reviews",
        categorySlug: "tech-reviews",
        image: "https://images.pexels.com/photos/811587/pexels-photo-811587.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        author: "Daniel Brooks",
        date: "December 14, 2025",
        content: "Jessops has spent 90 years helping people choose the right gear, print what matters, and keep learning—whether in-store or online."
    },
    {
        id: 1,
        title: "10 Sustainable Living Tips for 2025",
        excerpt: "Discover practical ways to reduce your environmental footprint and live more sustainably in your daily life.",
        category: "Eco Living",
        categorySlug: "eco-living",
        image: "https://images.pexels.com/photos/4239031/pexels-photo-4239031.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        author: "Emma Green",
        date: "January 28, 2025",
        content: "Living sustainably doesn't have to be complicated. Start with small changes like using reusable bags, composting kitchen waste, and choosing local produce. Switch to renewable energy sources when possible, reduce water consumption, and opt for eco-friendly transportation. Support sustainable brands and practice mindful consumption. Remember, every small action contributes to a healthier planet for future generations."
    },
    {
        id: 2,
        title: "The Ultimate Guide to Indoor Gardening",
        excerpt: "Transform your home into a green oasis with these indoor gardening techniques and plant recommendations.",
        category: "Home & Garden",
        categorySlug: "home-garden",
        image: "https://images.pexels.com/photos/1029844/pexels-photo-1029844.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        author: "Michael Chen",
        date: "January 26, 2025",
        content: "Indoor gardening brings nature into your living space. Choose low-light plants like pothos, snake plants, and ZZ plants for beginners. Ensure proper drainage, use quality potting soil, and maintain consistent watering schedules. Consider herbs like basil and mint for your kitchen windowsill. Add grow lights for plants needing more sunlight. Indoor gardens improve air quality, boost mood, and provide fresh herbs year-round."
    },
    {
        id: 3,
        title: "Mindful Morning Routines for Better Days",
        excerpt: "Start your day with intention and purpose using these mindful morning practices.",
        category: "Wellness",
        categorySlug: "wellness",
        image: "https://images.pexels.com/photos/3820425/pexels-photo-3820425.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        author: "Sarah Williams",
        date: "January 24, 2025",
        content: "A mindful morning routine sets the tone for your entire day. Begin with 5 minutes of meditation or deep breathing. Practice gratitude by writing three things you're thankful for. Stretch or do light yoga to awaken your body. Enjoy a nutritious breakfast without distractions. Avoid checking emails or social media for the first hour. Set daily intentions and visualize success. These practices enhance focus, reduce stress, and increase productivity throughout your day."
    },
    {
        id: 4,
        title: "Best Eco-Friendly Tech Gadgets of 2025",
        excerpt: "Review of the latest sustainable technology products that combine innovation with environmental consciousness.",
        category: "Tech Reviews",
        categorySlug: "tech-reviews",
        image: "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        author: "David Tech",
        date: "January 22, 2025",
        content: "2025's tech market offers impressive eco-friendly options. Solar-powered chargers eliminate dependency on grid electricity. Bamboo keyboards and mice provide sustainable alternatives to plastic peripherals. Energy-efficient smart home devices reduce power consumption significantly. Recycled material smartphones maintain high performance while minimizing environmental impact. Look for certifications like Energy Star and EPEAT when shopping. These gadgets prove that technology and sustainability can coexist beautifully."
    },
    {
        id: 5,
        title: "Hidden Gems: Unexplored Travel Destinations",
        excerpt: "Discover breathtaking locations off the beaten path for your next adventure.",
        category: "Travel",
        categorySlug: "travel",
        image: "https://images.pexels.com/photos/2356059/pexels-photo-2356059.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        author: "Lisa Adventure",
        date: "January 20, 2025",
        content: "Skip the tourist crowds and explore these hidden destinations. The Faroe Islands offer dramatic landscapes and untouched nature. Albania's Riviera provides Mediterranean beauty at affordable prices. Hokkaido's countryside showcases Japan beyond Tokyo. Guatemala's Lake Atitlán combines volcanic views with indigenous culture. Tasmania features unique wildlife and pristine wilderness. These destinations offer authentic experiences, local interactions, and memories that last a lifetime without the overwhelming tourist infrastructure."
    },
    {
        id: 6,
        title: "Plant-Based Recipes for Every Meal",
        excerpt: "Delicious and nutritious plant-based recipes that will transform your daily meals.",
        category: "Food & Recipes",
        categorySlug: "food-recipes",
        image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        author: "Chef Maria",
        date: "January 18, 2025",
        content: "Plant-based eating has never been more delicious. Start your day with overnight oats topped with berries and nuts. For lunch, try a rainbow Buddha bowl with quinoa, roasted vegetables, and tahini dressing. Dinner could be a hearty lentil bolognese or mushroom stroganoff. Don't forget snacks like hummus with vegetables or energy balls made from dates and nuts. These recipes prove that plant-based meals are satisfying, nutritious, and full of flavor."
    },
    {
        id: 7,
        title: "Zero Waste Lifestyle: A Beginner's Journey",
        excerpt: "Learn how to significantly reduce your waste and embrace a more sustainable lifestyle.",
        category: "Eco Living",
        categorySlug: "eco-living",
        image: "https://images.pexels.com/photos/3735218/pexels-photo-3735218.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        author: "Emma Green",
        date: "January 15, 2025",
        content: "Transitioning to zero waste starts with awareness. Begin by refusing single-use items and bringing reusable alternatives. Shop at bulk stores with your own containers. Compost organic waste and recycle properly. Choose products with minimal or compostable packaging. Repair items instead of replacing them. Make your own cleaning products using simple ingredients. Remember, zero waste is a journey, not perfection. Every reduction in waste makes a difference."
    },
    {
        id: 8,
        title: "The Art of Natural Home Fragrances",
        excerpt: "Create a welcoming atmosphere in your home using natural and sustainable fragrance methods.",
        category: "Home & Garden",
        categorySlug: "home-garden",
        image: "https://images.pexels.com/photos/6238120/pexels-photo-6238120.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        author: "Michael Chen",
        date: "January 12, 2025",
        content: "Natural home fragrances enhance your living space without harmful chemicals. Essential oil diffusers provide customizable scents and aromatherapy benefits. Simmer pots with cinnamon, citrus, and herbs create seasonal aromas. Indoor plants like jasmine and gardenia offer natural perfume. Beeswax candles with essential oils burn cleanly. DIY potpourri from dried flowers and herbs adds visual beauty. These methods create a healthy, inviting atmosphere while avoiding synthetic fragrances."
    },
    {
        id: 9,
        title: "Digital Detox: Reclaim Your Mental Space",
        excerpt: "Practical strategies for reducing screen time and improving your mental well-being.",
        category: "Wellness",
        categorySlug: "wellness",
        image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
        author: "Sarah Williams",
        date: "January 10, 2025",
        content: "Digital detoxing is essential for mental health. Designate phone-free zones in your home. Use app timers to limit social media usage. Replace screen time with physical activities or hobbies. Keep devices out of the bedroom for better sleep. Schedule regular tech-free hours or days. Practice being present without documenting every moment. Engage in face-to-face conversations. These boundaries help reduce anxiety, improve focus, and strengthen real-world relationships."
    }
];

// Pre-sort articles by date (newest first) for consistent ordering on the homepage
const sortedArticles = [...articles].sort((a, b) => new Date(b.date) - new Date(a.date));

const products = [
    {
        id: 1,
        name: "Bamboo Water Bottle",
        price: "$24.99",
        rating: 4.8,
        badge: "Eco Choice",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
        description: "Sustainable bamboo water bottle with stainless steel interior. Perfect for eco-conscious hydration on the go.",
        category: "Eco Products"
    },
    {
        id: 2,
        name: "Smart Garden Kit",
        price: "$89.99",
        rating: 4.9,
        badge: "Best Seller",
        image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&h=400&fit=crop",
        description: "Indoor hydroponic garden system with LED grow lights. Grow fresh herbs and vegetables year-round.",
        category: "Gardening"
    },
    {
        id: 3,
        name: "Solar Power Bank",
        price: "$45.99",
        rating: 4.7,
        badge: "Tech Pick",
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop",
        description: "20000mAh solar charger with dual USB ports. Never run out of power during outdoor adventures.",
        category: "Tech"
    },
    {
        id: 4,
        name: "Organic Yoga Mat",
        price: "$59.99",
        rating: 4.9,
        badge: "Premium",
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
        description: "Natural rubber yoga mat with alignment guides. Non-toxic, biodegradable, and perfect grip.",
        category: "Wellness"
    },
    {
        id: 5,
        name: "Reusable Produce Bags Set",
        price: "$15.99",
        rating: 4.8,
        badge: "Value Pack",
        image: "https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=400&h=400&fit=crop",
        description: "Set of 12 mesh produce bags in various sizes. Washable, durable, and plastic-free shopping solution.",
        category: "Eco Products"
    },
    {
        id: 6,
        name: "Essential Oil Diffuser",
        price: "$34.99",
        rating: 4.7,
        badge: "Relaxation",
        image: "https://images.unsplash.com/photo-1608181831688-b2a476cb100c?w=400&h=400&fit=crop",
        description: "Ultrasonic aromatherapy diffuser with color-changing LED lights. Create a calming atmosphere naturally.",
        category: "Home"
    }
];

// DOM Elements
const articlesGrid = document.getElementById('articlesGrid');
const productsGrid = document.getElementById('productsGrid');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');
const pagination = document.getElementById('pagination');
const newsletterForm = document.getElementById('newsletterForm');

// State
let currentPage = 1;
const articlesPerPage = 6;
let filteredArticles = [...sortedArticles];
let currentCategory = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadArticles();
    loadProducts();
    setupEventListeners();
    setupCategoryFilters();
    setupScrollAnimations();
});

// Load Articles
function loadArticles() {
    const startIndex = (currentPage - 1) * articlesPerPage;
    const endIndex = startIndex + articlesPerPage;
    const currentArticles = filteredArticles.slice(startIndex, endIndex);
    
    articlesGrid.innerHTML = '';
    
    currentArticles.forEach(article => {
        const articleCard = createArticleCard(article);
        articlesGrid.appendChild(articleCard);
    });
    
    updatePagination();
}

// Create Article Card
function createArticleCard(article) {
    const card = document.createElement('article');
    card.className = 'article-card';
    card.innerHTML = `
        <img src="${article.image}" alt="${article.title}" class="article-image" loading="lazy">
        <div class="article-content">
            <span class="article-category">${article.category}</span>
            <h3 class="article-title">${article.title}</h3>
            <p class="article-excerpt">${article.excerpt}</p>
            <div class="article-meta">
                <span>${article.date}</span>
                <a href="article.html?id=${article.id}" class="read-more">Read More →</a>
            </div>
        </div>
    `;
    return card;
}

// Load Products
function loadProducts() {
    productsGrid.innerHTML = '';
    
    products.slice(0, 3).forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <span class="product-badge">${product.badge}</span>
        <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">${product.price}</div>
            <div class="product-rating">
                ${'★'.repeat(Math.floor(product.rating))} ${product.rating}
            </div>
            <p class="product-description">${product.description}</p>
        </div>
    `;
    return card;
}

// Setup Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });
    
    // Search functionality
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        performSearch();
    });
    
    searchInput.addEventListener('input', debounce(performSearch, 300));
    
    // Newsletter form
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing to our newsletter!');
        newsletterForm.reset();
    });
}

// Setup Category Filters
function setupCategoryFilters() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            filterByCategory(category);
        });
    });
}

// Filter by Category
function filterByCategory(category) {
    if (currentCategory === category) {
        currentCategory = null;
        filteredArticles = [...sortedArticles];
    } else {
        currentCategory = category;
        filteredArticles = sortedArticles.filter(article => 
            article.categorySlug === category
        );
    }
    
    currentPage = 1;
    loadArticles();
    
    // Scroll to articles section
    document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
}

// Search Functionality
function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredArticles = [...sortedArticles];
    } else {
        filteredArticles = sortedArticles.filter(article => 
            article.title.toLowerCase().includes(searchTerm) ||
            article.excerpt.toLowerCase().includes(searchTerm) ||
            article.category.toLowerCase().includes(searchTerm)
        );
    }
    
    currentPage = 1;
    loadArticles();
}

// Pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
    pagination.innerHTML = '';
    
    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.textContent = '← Previous';
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener('click', () => changePage(currentPage - 1));
    pagination.appendChild(prevBtn);
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.textContent = i;
        pageBtn.className = i === currentPage ? 'active' : '';
        pageBtn.addEventListener('click', () => changePage(i));
        pagination.appendChild(pageBtn);
    }
    
    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.textContent = 'Next →';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener('click', () => changePage(currentPage + 1));
    pagination.appendChild(nextBtn);
}

// Change Page
function changePage(page) {
    currentPage = page;
    loadArticles();
    document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
}

// Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.article-card, .product-card, .category-card').forEach(el => {
        observer.observe(el);
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});