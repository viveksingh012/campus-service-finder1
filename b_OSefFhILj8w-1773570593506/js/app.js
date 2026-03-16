// ========== Mobile Menu Toggle ==========
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when a link is clicked
    const menuLinks = mobileMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// ========== Render Services Cards ==========
function renderServiceCard(service) {
    return `
        <div class="service-card">
            <div class="service-image">${service.image}</div>
            <div class="service-body">
                <span class="service-category">${service.category}</span>
                <h3 class="service-name">${service.name}</h3>
                <p class="service-location">📍 ${service.location}</p>
                <p class="service-rating">⭐ ${service.rating}/5.0</p>
                <button class="service-btn" onclick="navigateToDetails(${service.id})">View Details</button>
            </div>
        </div>
    `;
}

// ========== Home Page - Render Services ==========
const servicesGrid = document.getElementById('servicesGrid');
if (servicesGrid) {
    const services = getAllServices().slice(0, 6);
    servicesGrid.innerHTML = services.map(renderServiceCard).join('');
}

// ========== Services Page - Render All Services ==========
const filteredServicesGrid = document.getElementById('filteredServicesGrid');
if (filteredServicesGrid) {
    renderAllServices();
}

function renderAllServices() {
    const services = getAllServices();
    if (filteredServicesGrid) {
        filteredServicesGrid.innerHTML = services.map(renderServiceCard).join('');
    }
}

// ========== Search Functionality ==========
const heroSearch = document.querySelector('.hero-search');
if (heroSearch) {
    const heroSearchBtn = heroSearch.querySelector('.btn');
    const heroSearchInput = heroSearch.querySelector('input');
    
    heroSearchBtn.addEventListener('click', () => {
        const query = heroSearchInput.value.trim();
        if (query) {
            sessionStorage.setItem('searchQuery', query);
            window.location.href = 'services.html';
        }
    });

    heroSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            heroSearchBtn.click();
        }
    });
}

// Services page search
const serviceSearch = document.getElementById('serviceSearch');
if (serviceSearch) {
    serviceSearch.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        if (query) {
            const results = searchServices(query);
            filteredServicesGrid.innerHTML = results.map(renderServiceCard).join('');
        } else {
            renderAllServices();
        }
    });
}

// ========== Category Filters ==========
const categoryFilters = document.querySelectorAll('.category-filter');
const ratingFilters = document.querySelectorAll('.rating-filter');
const distanceFilters = document.querySelectorAll('.distance-filter');

function applyFilters() {
    let filteredServices = getAllServices();

    // Apply category filters
    const selectedCategories = Array.from(categoryFilters)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    if (selectedCategories.length > 0) {
        filteredServices = filteredServices.filter(service =>
            selectedCategories.includes(service.category)
        );
    }

    // Apply rating filters
    const selectedRatings = Array.from(ratingFilters)
        .filter(cb => cb.checked)
        .map(cb => parseFloat(cb.value));
    
    if (selectedRatings.length > 0) {
        const minRating = Math.max(...selectedRatings);
        filteredServices = filteredServices.filter(service => service.rating >= minRating);
    }

    // Apply distance filters
    const selectedDistances = Array.from(distanceFilters)
        .filter(cb => cb.checked)
        .map(cb => parseFloat(cb.value));
    
    if (selectedDistances.length > 0) {
        const maxDistance = Math.max(...selectedDistances);
        filteredServices = filteredServices.filter(service => service.distance <= maxDistance);
    }

    if (filteredServicesGrid) {
        filteredServicesGrid.innerHTML = filteredServices.map(renderServiceCard).join('');
    }
}

categoryFilters.forEach(filter => {
    filter.addEventListener('change', applyFilters);
});

ratingFilters.forEach(filter => {
    filter.addEventListener('change', applyFilters);
});

distanceFilters.forEach(filter => {
    filter.addEventListener('change', applyFilters);
});

// Reset Filters
const resetBtn = document.getElementById('resetFilters');
if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        categoryFilters.forEach(cb => cb.checked = false);
        ratingFilters.forEach(cb => cb.checked = false);
        distanceFilters.forEach(cb => cb.checked = false);
        renderAllServices();
    });
}

// ========== Category Button Click ==========
const categoryBtns = document.querySelectorAll('.category-btn');
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.dataset.category;
        sessionStorage.setItem('filterCategory', category);
        window.location.href = 'services.html';
    });
});

// Apply category filter on services page load
window.addEventListener('load', () => {
    const filterCategory = sessionStorage.getItem('filterCategory');
    if (filterCategory && document.getElementById('filteredServicesGrid')) {
        const categoryCheckboxes = document.querySelectorAll('.category-filter');
        categoryCheckboxes.forEach(cb => {
            if (cb.value === filterCategory) {
                cb.checked = true;
            }
        });
        applyFilters();
        sessionStorage.removeItem('filterCategory');
    }
});

// ========== Service Details Page ==========
function navigateToDetails(serviceId) {
    sessionStorage.setItem('selectedServiceId', serviceId);
    window.location.href = 'service-details.html';
}

const serviceDetailsDiv = document.getElementById('serviceDetails');
if (serviceDetailsDiv) {
    const serviceId = sessionStorage.getItem('selectedServiceId');
    if (serviceId) {
        const service = getServiceById(parseInt(serviceId));
        if (service) {
            serviceDetailsDiv.innerHTML = `
                <div class="service-banner">${service.image}</div>
                <div class="service-info">
                    <h1>${service.name}</h1>
                    <div class="service-meta">
                        <div class="service-meta-item">
                            <span>⭐ ${service.rating}/5.0 Rating</span>
                        </div>
                        <div class="service-meta-item">
                            <span>📂 ${service.category}</span>
                        </div>
                        <div class="service-meta-item">
                            <span>📍 ${service.location}</span>
                        </div>
                    </div>
                    <div class="service-actions">
                        <button class="btn btn-primary" onclick="callService('${service.phone}')">📞 Call Now</button>
                        <button class="btn btn-secondary" onclick="saveService(${service.id})">❤️ Save Service</button>
                    </div>
                    <div class="service-description">
                        <h3>About this service</h3>
                        <p>${service.description}</p>
                        <p><strong>Phone:</strong> ${service.phone}</p>
                        <p><strong>Address:</strong> ${service.address}</p>
                    </div>
                </div>
            `;

            // Render reviews
            const reviewsContainer = document.getElementById('reviewsContainer');
            if (reviewsContainer && service.reviews && service.reviews.length > 0) {
                reviewsContainer.innerHTML = service.reviews.map(review => `
                    <div class="review-card">
                        <div class="review-header">
                            <span class="review-author">${review.username}</span>
                            <span class="review-rating">⭐ ${review.rating}/5</span>
                        </div>
                        <p class="review-text">${review.text}</p>
                    </div>
                `).join('');
            }
        }
    }
}

// ========== Service Actions ==========
function callService(phone) {
    alert(`Calling service: ${phone}\n\nIn a real app, this would initiate a call.`);
}

function saveService(serviceId) {
    const savedServices = JSON.parse(localStorage.getItem('savedServices') || '[]');
    if (!savedServices.includes(serviceId)) {
        savedServices.push(serviceId);
        localStorage.setItem('savedServices', JSON.stringify(savedServices));
        alert('Service saved to your favorites!');
    } else {
        alert('This service is already saved.');
    }
}

// ========== Review Form ==========
const reviewForm = document.getElementById('reviewForm');
if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('reviewName').value;
        const rating = document.getElementById('reviewRating').value;
        const text = document.getElementById('reviewText').value;

        alert(`Thank you for your review, ${name}!\n\nYour ${rating}-star review has been submitted.`);
        
        reviewForm.reset();
    });
}

// ========== Login Form ==========
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        alert(`Welcome back, ${email}!\n\nLogged in successfully.`);
        
        // Simulate login
        localStorage.setItem('userEmail', email);
        window.location.href = 'dashboard.html';
    });
}

// ========== Signup Form ==========
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        alert(`Welcome, ${name}!\n\nYour account has been created successfully.`);
        
        // Simulate signup
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', name);
        window.location.href = 'dashboard.html';
    });
}

// ========== Add Service Form ==========
const addServiceForm = document.getElementById('addServiceForm');
if (addServiceForm) {
    addServiceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const serviceName = document.getElementById('serviceName').value;
        const category = document.getElementById('category').value;

        alert(`Service "${serviceName}" has been added successfully!\n\nThank you for joining our platform.`);
        
        addServiceForm.reset();
        window.location.href = 'dashboard.html';
    });
}

// ========== Dashboard ==========
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        alert('Logged out successfully!');
        window.location.href = 'index.html';
    });
}

// Display saved services on dashboard
const savedServicesList = document.getElementById('savedServicesList');
if (savedServicesList) {
    const savedIds = JSON.parse(localStorage.getItem('savedServices') || '[]');
    const savedServices = savedIds.map(id => getServiceById(id)).filter(s => s);
    
    if (savedServices.length > 0) {
        savedServicesList.innerHTML = savedServices.map(service => `
            <div class="service-card">
                <div class="service-image">${service.image}</div>
                <div class="service-body">
                    <span class="service-category">${service.category}</span>
                    <h3 class="service-name">${service.name}</h3>
                    <p class="service-location">📍 ${service.location}</p>
                    <p class="service-rating">⭐ ${service.rating}/5.0</p>
                    <button class="service-btn" onclick="navigateToDetails(${service.id})">View Details</button>
                </div>
            </div>
        `).join('');
    }
}

// ========== Navbar Search ==========
const navSearch = document.querySelector('.navbar-search');
if (navSearch) {
    const navSearchBtn = navSearch.parentElement.querySelector('.search-btn');
    navSearchBtn.addEventListener('click', () => {
        const query = navSearch.value.trim();
        if (query) {
            sessionStorage.setItem('searchQuery', query);
            window.location.href = 'services.html';
        }
    });

    navSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            navSearchBtn.click();
        }
    });
}
