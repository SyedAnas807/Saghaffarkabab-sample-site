// ========================================
// S.A. GHAFFAR KABAB HOUSE - MAIN SCRIPT
// ========================================

// DATA
const categories = [
    { name: 'BBQ Specials', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=450&fit=crop&q=80' }, // BBQ platter
    { name: 'Karahi', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&h=450&fit=crop&q=80' }, // Curry/Karahi dish
    { name: 'Tikka & Boti', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=450&fit=crop&q=80' }, // Chicken tikka
    { name: 'Rice & Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&h=450&fit=crop&q=80' }, // Biryani
    { name: 'Seekh Kabab', image: 'category images/seekh-kabab.jpg' }, // User's custom seekh kabab photo
    { name: 'Roast', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&h=450&fit=crop&q=80' }, // Roasted chicken
    { name: 'Beverages', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=800&h=450&fit=crop&q=80' }, // Fresh drinks
    { name: 'Deals', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=450&fit=crop&q=80' }, // Food platter/combo
    { name: 'Family Packs', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=450&fit=crop&q=80' }, // Family feast
    { name: 'Sides', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&h=450&fit=crop&q=80' } // Naan/bread and sides
];

const products = [
    { name: 'Gola Kabab', desc: 'Hand-rolled with secret spices, chargrilled to perfection', price: 450, image: 'Product images/gola-kabab.png', spicy: true, bestseller: true, category: 'kabab' },
    { name: 'Malai Boti', desc: 'Creamy, melt-in-your-mouth chicken in mild herbs', price: 520, image: 'Product images/malai-boti.png', spicy: false, bestseller: true, category: 'tikka' },
    { name: 'Seekh Kabab', desc: 'Classic minced meat kabab with aromatic spices', price: 380, image: 'Product images/seekh-kabab.png', spicy: true, category: 'kabab' },
    { name: 'Chicken Tikka', desc: 'Chargrilled boneless chicken chunks, smoky and tender', price: 490, image: 'Product images/chicken-tikka.png', spicy: true, category: 'tikka' },
    { name: 'Mutton Karahi', desc: 'Rich, aromatic curry with tender mutton pieces', price: 1450, image: 'Product images/mutton-karahi.png', spicy: true, bestseller: true, category: 'karahi' },
    { name: 'Beef Kabab', desc: 'Premium beef kabab grilled to smoky perfection', price: 420, image: 'Product images/beef-kabab.png', spicy: true, category: 'kabab' },
    { name: 'Chicken Roast', desc: 'Full chicken roasted with aromatic spices, juicy inside', price: 1200, image: 'Product images/chicken-roast.png', spicy: false, category: 'roast' },
    { name: 'Biryani Special', desc: 'Fragrant basmati rice layered with succulent meat', price: 680, image: 'Product images/biryani-special.png', spicy: true, category: 'rice' }
];

const reviews = [
    { name: 'Ahmed Khan', text: 'Absolutely phenomenal! The gola kabab reminded me of my childhood in Karachi. Authentic taste!', rating: 5 },
    { name: 'Fatima Ali', text: 'Best BBQ in the city! The malai boti is incredibly tender and flavorful.', rating: 5 },
    { name: 'Imran Sheikh', text: 'Been coming here for 20 years. Never disappoints. True Karachi legend!', rating: 5 },
    { name: 'Sara Ahmed', text: 'The mutton karahi is divine. Rich, aromatic, and perfectly cooked.', rating: 5 },
    { name: 'Bilal Hassan', text: 'Family favorite for generations. The quality has remained consistent!', rating: 5 },
    { name: 'Zainab Malik', text: 'Incredible flavors! The seekh kabab melts in your mouth.', rating: 5 },
    { name: 'Usman Tariq', text: 'Authentic Pakistani BBQ at its finest. Highly recommend!', rating: 5 }
];

let cart = [];
let currentProductForUpsell = null;

// ========================================
// HEADER SCROLL EFFECT
// ========================================
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ========================================
// HERO SLIDER
// ========================================
const slides = document.querySelectorAll('.hero-slide');
const navDots = document.querySelectorAll('.hero-nav-dot');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    navDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

navDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Auto-advance slider
setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}, 5000);

// ========================================
// RENDER CATEGORIES - PREMIUM CARD GRID
// ========================================
const categoriesScroll = document.getElementById('categories-scroll');
categories.forEach((cat, index) => {
    const item = document.createElement('div');
    item.className = 'category-item fade-in';
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', `View ${cat.name} menu category`);
    item.style.transitionDelay = `${index * 0.1}s`;

    item.innerHTML = `
        <div class="category-thumb">
            <img src="${cat.image}" alt="Delicious ${cat.name} dishes featuring authentic Pakistani cuisine" loading="lazy">
        </div>
        <h3 class="category-name">${cat.name}</h3>
    `;

    // Add keyboard interaction
    item.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            item.click();
        }
    });

    categoriesScroll.appendChild(item);
});

// ========================================
// RENDER MENU PRODUCTS
// ========================================
const menuGrid = document.getElementById('menu-grid');
products.forEach((product, index) => {
    const card = document.createElement('div');
    card.className = 'product-card fade-in';

    const badges = [];
    if (product.bestseller) badges.push('<span class="badge badge-bestseller">Bestseller</span>');
    if (product.spicy) badges.push('<span class="badge badge-spicy">Spicy</span>');

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${badges.length ? `<div class="product-badge">${badges.join('')}</div>` : ''}
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-desc">${product.desc}</p>
            <div class="product-footer">
                <div class="product-price">
                    Rs ${product.price}
                    <span>per plate</span>
                </div>
                <button class="btn-add-cart" onclick="addToCart(${index})" aria-label="Add to cart">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                </button>
            </div>
        </div>
    `;
    menuGrid.appendChild(card);
});

// ========================================
// RENDER REVIEWS MARQUEE
// ========================================
const reviewsMarquee = document.getElementById('reviews-marquee');
const reviewsHTML = reviews.map(review => `
    <div class="review-card">
        <div class="review-header">
            <div class="review-avatar">${review.name.charAt(0)}</div>
            <div class="review-author">
                <div class="review-name">${review.name}</div>
                <div class="review-source">Google Review</div>
            </div>
            <div class="review-stars">
                ${'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'.repeat(5)}
            </div>
        </div>
        <p class="review-text">"${review.text}"</p>
    </div>
`).join('');

// Duplicate for infinite scroll
reviewsMarquee.innerHTML = reviewsHTML + reviewsHTML;

// ========================================
// CART FUNCTIONALITY
// ========================================
function addToCart(index) {
    const product = products[index];

    // Check if product is kabab or karahi - trigger upsell
    if (product.category === 'kabab' || product.category === 'karahi') {
        currentProductForUpsell = product;
        showUpsellModal();
    } else {
        // Add directly to cart
        cart.push(product);
        updateCartDisplay();
        showAddFeedback();
    }
}

function updateCartDisplay() {
    const count = cart.length;
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    // Update header cart
    document.getElementById('cart-count-header').textContent = count;
    document.getElementById('cart-count-mobile').textContent = count;

    // Update mobile cart bar
    document.getElementById('cart-items-count').textContent = count;
    document.getElementById('cart-total-price').textContent = total;

    // Show mobile cart bar if items in cart
    const mobileCartBar = document.getElementById('mobile-cart-bar');
    if (count > 0 && window.innerWidth < 768) {
        mobileCartBar.style.display = 'flex';
        setTimeout(() => mobileCartBar.classList.add('visible'), 100);
    } else if (count === 0) {
        mobileCartBar.classList.remove('visible');
        setTimeout(() => mobileCartBar.style.display = 'none', 300);
    }
}

function showAddFeedback() {
    // Visual feedback for add to cart
    const btn = event?.target?.closest('.btn-add-cart');
    if (btn) {
        btn.style.background = '#22c55e';
        setTimeout(() => {
            btn.style.background = '';
        }, 300);
    }
}

// ========================================
// UPSELL MODAL
// ========================================
function showUpsellModal() {
    const modal = document.getElementById('upsell-modal');
    modal.classList.add('active');
    // Reset checkboxes
    modal.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
}

function closeUpsellModal() {
    document.getElementById('upsell-modal').classList.remove('active');
    currentProductForUpsell = null;
}

function addUpsellToCart() {
    // Add the original product
    if (currentProductForUpsell) {
        cart.push(currentProductForUpsell);
    }

    // Add selected upsell items
    const modal = document.getElementById('upsell-modal');
    const selectedOptions = modal.querySelectorAll('input[type="checkbox"]:checked');

    selectedOptions.forEach(option => {
        const name = option.parentElement.querySelector('.upsell-option-name').textContent;
        const price = parseInt(option.dataset.price);
        cart.push({ name, price, category: 'bread' });
    });

    updateCartDisplay();
    showAddFeedback();
    closeUpsellModal();
}

// Close modal when clicking outside
document.getElementById('upsell-modal').addEventListener('click', (e) => {
    if (e.target.id === 'upsell-modal') {
        closeUpsellModal();
    }
});

// ========================================
// MOBILE CART BAR RESPONSIVENESS
// ========================================
window.addEventListener('resize', () => {
    const mobileCartBar = document.getElementById('mobile-cart-bar');
    if (window.innerWidth >= 768) {
        mobileCartBar.classList.remove('visible');
        mobileCartBar.style.display = 'none';
    } else if (cart.length > 0) {
        mobileCartBar.style.display = 'flex';
        setTimeout(() => mobileCartBar.classList.add('visible'), 100);
    }
});

// ========================================
// INTERSECTION OBSERVER FOR FADE-IN
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ========================================
// SMOOTH SCROLL
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offset = 80;
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

console.log('🍖 S.A. Ghaffar Kabab House - Website Loaded Successfully!');
console.log('✨ Phase 2 Enhancements: Upsell Modal, Mobile Cart Bar, WhatsApp Button Active');

