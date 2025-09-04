// Product data
const products = [
    // Sandal (6 products)
    {
        id: 1,
        name: "Sandal japit wanita",
        price: 30000,
        category: "sandal",
        image: "https://contents.mediadecathlon.com/p2829751/k$6257a44ffba39d1a3deea873edd25a53/sandal-jepit-wanita-100-hitam-olaian-8731819.jpg?f=1920x0&format=auto",
        description: "Sandal ini bsnysk digunakan oleh wanita kemaapun dan dimana pun, krena desain nya yang sederhana dan harganya terjangkau.",
        features: ["Material EVA berkualitas tinggi", "Sol anti-slip", "Desain minimalis dan modern", "Ringan dan tahan lama", "Mudah dibersihkan"]
    },
    {
        id: 2,
        name: "Sandal slide white",
        price: 50000,
        category: "sandal",
        image: "https://img.ncrsport.com/img/storage/large/FQ1598-010-1.jpg",
        description: "Sandal casual dengan sentuhan elegant khusus untuk wanita. Perfect untuk berbagai acara kasual maupun semi formal.",
        features: ["Desain elegant dan feminine", "Bahan sintetis berkualitas", "Heel 2cm yang nyaman", "Strap adjustable", "Cocok untuk berbagai outfit"]
    },
    {
        id: 3,
        name: "Sandal slop pria",
        price: 60000,
        category: "sandal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlSLeF3IXdDdfYTsjbd-0jHGfnHlNWGWRdbpLR5Q2oIsmgf0sLpOSRRiJpnpaDfP0Hm18&usqp=CAU",
        description: "Sandal slop dengan desain simpel dan modern untuk aktivitas outdoor. Cocok untuk pria dan wanita yang aktif.",
        features: [ "Strap berkualitas tinggi", "Design sporty dan trendy", "Cocok untuk outdoor activity", "Water resistant"]
    },
    {
        id: 4,
        name: "Sandal umroh",
        price: 80000,
        category: "sandal",
        image: "https://torch.id/cdn/shop/files/8_6cce1c66-d4a6-4251-800e-76936f7cf6d4.png?v=1755651518",
        description: "Sandal kulit dengan perpaduan karet ini, asli premium untuk pria / wanita yang mengutamakan kualitas dan gaya. sering dipakai jamaah yang hendak pergi umroh/haji.",
        features: ["bahan 50% kulit + 50 % karet asli", "Craftmanship premium", "Sol kulit yang awet", "Design klasik dan timeless", "Nyaman untuk penggunaan jangka panjang"]
    },
    {
        id: 5,
        name: "Sandal Gunung",
        price: 70000,
        category: "sandal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6uHawmcAslsTQ0ublEaMEcXhK6lk61IeJXQ&s",
        description: "Sandal gunung ini sangat cocok digunakan saat hendk mendaki gunung dengan kenyamanan maksimal. Perfect untuk pria modern.",
        features: ["Platform 5cm yang stable", "Design trendy dan stylish", "Upper material berkualitas", "Cushioned footbed", "Cocok untuk party dan hangout"]
    },
    {
        id: 6,
        name: "Sandal wanita keren",
        price: 50000,
        category: "sandal",
        image: "https://sumut.indeksnews.com/wp-content/uploads/2024/05/Picture1.jpg",
        description: "Sandal ini banyak digunakan oleh anak muda / wanita zaman sekarang, dengan desain modern yang cocok untuk santai di rumah, pantai, atau aktivitas outdoor ringan.",
        features: ["Material rubber berkualitas", "Strap yang tidak mudah putus", "Sol empuk dan nyaman", "Desain modern dan colorful", "Harga terjangkau"]
    },
    // Sepatu (6 products)
    {
        id: 7,
        name: "Sneakers Putih Classic ",
        price: 250000,
        category: "sepatu",
        image: "https://www.sepatukodachi.com/wp-content/uploads/2007/12/sepatu-warrior-sparta-lc-low-hitam-putih-black-white.jpg",
        description: "Sneakers putih klasik yang timeless dan cocok untuk berbagai outfit. Design clean dan minimalis.",
        features: ["Upper canvas berkualitas tinggi", "Sol rubber anti-slip", "Design classic yang timeless", "Nyaman untuk daily wear", "Easy to clean"]
    },
    {
        id: 8,
        name: "Sepatu Wanita Flat Shoes Teplek Pita",
        price: 120000,
        category: "sepatu",
        image: "https://s3.belanjapasti.com/media/image/sepatu-wanita-flat-shoes-teplek-pita-292182.jpg",
        description: "Sepatu flat ini sangat bagus dan biasanya digunakan oleh kalangan wanita muda sekarang, karena memiliki desain yang cantik dan indah, juga dilengkapi dengan pta yang membuat tampilan nya makin bagus dan menawan.",
        features: ["Breathable mesh upper", "Cushioned midsole technology", "Grip outsole untuk traction", "Lightweight design", "Arch support yang baik"]
    },
    {
        id: 9,
        name: "Sneakers Sneakers kanvas",
        price: 90000,
        category: "sepatu",
        image: "https://cekbeli.com/wp-content/uploads/2024/09/Sepatu-Sneakers-Kanvas-Wanita-Semi-Boots-Korean.jpg",
        description: "Sneakers dengan design trendy khusus untuk wanita. Kombinasi sempurna antara style dan comfort.",
        features: ["Design feminine dan trendy", "Comfortable padding", "Flexible rubber sole", "Premium material", "Cocok untuk casual outfit"]
    },
    {
        id: 10,
        name: "Sepatu sprot",
        price: 80000,
        category: "sepatu",
        image: "https://s.alicdn.com/@sc04/kf/Hf540c121f92944639ffdcb2fe6c13708A.jpg_720x720q50.jpg",
        description: "Sepatu ini banyak digunakan saat berolahraga, karena memiliki desain yang elegan dan menarik, dan harganya pun ramah dikantong 100% barang ori.",
        features: ["100% genuine leather", "Formal design yang elegant", "Comfortable leather insole", "Durable construction", "Professional appearance"]
    },
    {
        id: 11,
        name: "sepatu sneaker putih wanita ",
        price: 90000,
        category: "sepatu",
        image: "https://ae01.alicdn.com/kf/S61b3365b1da54ef5ada8fee911ceb58ca.jpg",
        description: "sekkarang sepatu ini banyak digunakan kalangan anak muda zaman sekarang untuk pergi kemana pun.",
        features: ["Design elegant dan professional", "Comfortable flat sole", "Premium synthetic material", "Easy slip-on style", "Versatile untuk berbagai acara"]
    },
    {
        id: 12,
        name: "Sepatu Boots Fashion Unisex",
        price: 60000,
        category: "sepatu",
        image: "https://down-id.img.susercontent.com/file/id-11134207-7r98o-lokzlv8nh6h39d",
        description: "Sepatu flat ini sering digunakan ke acara-acara khusus karena memiliki desain dan tampilan yang sangat elegan dan indah.",
        features: ["High-quality synthetic leather", "Fashion-forward design", "Comfortable ankle support", "Durable rubber outsole", "Unisex style yang versatile"]
    }
];

// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const productsGrid = document.getElementById('products-grid');
const featuredProducts = document.getElementById('featured-products');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const noProductsDiv = document.getElementById('no-products');
const productModal = document.getElementById('product-modal');
const checkoutModal = document.getElementById('checkout-modal');

// State
let currentFilter = 'all';
let searchTerm = '';
let selectedProduct = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    setupNavigation();
    displayProducts();
    displayFeaturedProducts();
    setupFilters();
    setupSearch();
    setupModals();
});

// Navigation
function setupNavigation() {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            navMenu.classList.remove('active');
            
            // Handle smooth scrolling
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                scrollToSection(targetId.substring(1));
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });

    // Update active nav on scroll
    window.addEventListener('scroll', updateActiveNav);
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = section.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

function updateActiveNav() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Products Display
function displayProducts() {
    const filteredProducts = filterProducts();
    
    if (filteredProducts.length === 0) {
        productsGrid.style.display = 'none';
        noProductsDiv.style.display = 'block';
        return;
    }
    
    productsGrid.style.display = 'grid';
    noProductsDiv.style.display = 'none';
    
    productsGrid.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    
    // Add event listeners for buttons
    setupProductButtons();
}

function displayFeaturedProducts() {
    // Show first 3 sandals and first 3 shoes
    const featuredItems = [
        ...products.filter(p => p.category === 'sandal').slice(0, 3),
        ...products.filter(p => p.category === 'sepatu').slice(0, 3)
    ];
    
    featuredProducts.innerHTML = featuredItems.map(product => createProductCard(product)).join('');
    setupProductButtons();
}

function createProductCard(product) {
    const formattedPrice = formatPrice(product.price);
    
    return `
        <div class="product-card fade-in" data-category="${product.category}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${formattedPrice}</p>
                <div class="product-actions">
                    <button class="btn-detail" data-product-id="${product.id}">
                        Detail
                    </button>
                    <button class="btn-whatsapp" data-product-id="${product.id}">
                        <i class="fab fa-whatsapp"></i> Pesan
                    </button>
                </div>
            </div>
        </div>
    `;
}

function setupProductButtons() {
    // Detail buttons
    document.querySelectorAll('.btn-detail').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.productId);
            showProductDetail(productId);
        });
    });
    
    // WhatsApp buttons
    document.querySelectorAll('.btn-whatsapp').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.productId);
            openCheckoutForm(productId);
        });
    });
}

// Filters and Search
function setupFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            displayProducts();
        });
    });
}

function setupSearch() {
    searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value.toLowerCase();
        displayProducts();
    });
}

function filterProducts() {
    return products.filter(product => {
        const matchesFilter = currentFilter === 'all' || product.category === currentFilter;
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        return matchesFilter && matchesSearch;
    });
}

// Modal functionality
function setupModals() {
    // Close modals when clicking close button or outside
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', closeModals);
    });
    
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModals();
        }
    });
    
    // Checkout form submission
    document.getElementById('checkout-form').addEventListener('submit', handleCheckoutSubmit);
}

function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    document.getElementById('modal-image').src = product.image;
    document.getElementById('modal-name').textContent = product.name;
    document.getElementById('modal-price').textContent = formatPrice(product.price);
    document.getElementById('modal-description').textContent = product.description;
    
    const featuresList = document.getElementById('modal-features-list');
    featuresList.innerHTML = product.features.map(feature => `<li>${feature}</li>`).join('');
    
    document.getElementById('modal-order-btn').onclick = () => {
        closeModals();
        openCheckoutForm(productId);
    };
    
    productModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function openCheckoutForm(productId) {
    selectedProduct = products.find(p => p.id === productId);
    if (!selectedProduct) return;
    
    document.getElementById('checkout-image').src = selectedProduct.image;
    document.getElementById('checkout-product-name').textContent = selectedProduct.name;
    document.getElementById('checkout-product-price').textContent = formatPrice(selectedProduct.price);
    
    // Clear form
    document.getElementById('checkout-form').reset();
    
    checkoutModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModals() {
    productModal.style.display = 'none';
    checkoutModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('customer-name').value,
        phone: document.getElementById('customer-phone').value,
        address: document.getElementById('customer-address').value,
        shipping: document.getElementById('shipping-service').value,
        payment: document.getElementById('payment-method').value
    };
    
    const whatsappMessage = generateWhatsAppMessage(selectedProduct, formData);
    const whatsappURL = `https://wa.me/6285808437771?text=${encodeURIComponent(whatsappMessage)}`;
    
    window.open(whatsappURL, '_blank');
    closeModals();
}

function generateWhatsAppMessage(product, customerData) {
    return `
🛍️ *PESANAN BARU - SHOELUX*

📦 *Detail Produk:*
• Nama: ${product.name}
• Harga: ${formatPrice(product.price)}
• Kategori: ${product.category.charAt(0).toUpperCase() + product.category.slice(1)}

👤 *Data Pembeli:*
• Nama: ${customerData.name}
• Telepon: ${customerData.phone}
• Alamat: ${customerData.address}

🚚 *Pengiriman & Pembayaran:*
• Jasa Kirim: ${customerData.shipping}
• Metode Bayar: ${customerData.payment}

Mohon konfirmasi ketersediaan produk dan total biaya pengiriman. Terima kasih! 🙏
    `.trim();
}

// Utility Functions
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(price);
}

// Smooth scrolling for internal links
function smoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Add scroll animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe all product cards
    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });
}

// Header background change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Initialize smooth scrolling and animations
smoothScroll();
setTimeout(addScrollAnimations, 500);