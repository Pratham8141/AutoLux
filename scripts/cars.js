// Cars page JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    loadCarsGrid();
    initializeCarFilters();
    initializeCarAnimations();
});

// Car data - In a real application, this would come from an API
const carsData = [
    {
        id: 1,
        name: 'Mercedes-Benz S-Class',
        price: 299,
        image: "merc-s.jpg",
        specs: {
            engine: 'V8 Biturbo',
            power: '630 HP',
            acceleration: '0-60 mph in 3.4s'
        }
    },
    {
        id: 2,
        name: 'BMW 7 Series',
        price: 279,
        image: 'bmw-7s.jpg',
        specs: {
            engine: 'Twin-turbo V8',
            power: '523 HP',
            acceleration: '0-60 mph in 4.0s'
        }
    },
    {
        id: 3,
        name: 'Audi A8',
        price: 259,
        image: 'audi-a8.avif',
        specs: {
            engine: 'TFSI V6',
            power: '340 HP',
            acceleration: '0-60 mph in 5.6s'
        }
    },
    {
        id: 4,
        name: 'Porsche Panamera',
        price: 349,
        image: 'porsche.avif',
        specs: {
            engine: 'Twin-turbo V8',
            power: '630 HP',
            acceleration: '0-60 mph in 3.0s'
        }
    },
    {
        id: 5,
        name: 'Jaguar XJ',
        price: 239,
        image: 'jag.jpg',
        specs: {
            engine: 'Supercharged V8',
            power: '470 HP',
            acceleration: '0-60 mph in 4.9s'
        }
    },
    {
        id: 6,
        name: 'Bentley Flying Spur',
        price: 599,
        image: 'bentley.jpg',
        specs: {
            engine: 'W12 Twin-turbo',
            power: '626 HP',
            acceleration: '0-60 mph in 3.7s'
        }
    },
    {
        id: 7,
        name: 'Rolls-Royce Ghost',
        price: 799,
        image: 'RR.jpg',
        specs: {
            engine: 'Twin-turbo V12',
            power: '563 HP',
            acceleration: '0-60 mph in 4.6s'
        }
    },
    {
        id: 8,
        name: 'Maserati Quattroporte',
        price: 319,
        image: 'maserati.jpg',
        specs: {
            engine: 'Twin-turbo V6',
            power: '424 HP',
            acceleration: '0-60 mph in 4.8s'
        }
    },
    {
        id: 9,
        name: 'Lexus LS',
        price: 229,
        image: 'lexus.png',
        specs: {
            engine: 'V6 Hybrid',
            power: '354 HP',
            acceleration: '0-60 mph in 5.2s'
        }
    },
    {
        id: 10,
        name: 'Genesis G90',
        price: 199,
        image: 'genesis.avif',
        specs: {
            engine: 'Twin-turbo V6',
            power: '365 HP',
            acceleration: '0-60 mph in 5.1s'
        }
    }
];

// Load and display cars in grid
function loadCarsGrid() {
    const carsGrid = document.getElementById('cars-grid');
    if (!carsGrid) return;

    // Clear existing content
    carsGrid.innerHTML = '';

    // Create car cards with staggered animation
    carsData.forEach((car, index) => {
        const carCard = createCarCard(car, index);
        carsGrid.appendChild(carCard);
    });

    // Add stagger animation class
    carsGrid.classList.add('stagger-animation');
}

// Create individual car card
function createCarCard(car, index) {
    const carCard = document.createElement('div');
    carCard.className = 'car-card fade-in-on-scroll';
    carCard.style.animationDelay = `${index * 0.1}s`;
    
    carCard.innerHTML = `
        <div class="car-image-container image-zoom">
            <img src="${car.image}" alt="${car.name}" class="car-image" loading="lazy">
            <div class="car-overlay">
               >
            </div>
        </div>
        <div class="car-details">
            <h3 class="car-name">${car.name}</h3>
            <div class="car-price">$${car.price}/day</div>
            <div class="car-specs">
                <span><i class="fas fa-cog"></i> ${car.specs.engine}</span>
                <span><i class="fas fa-tachometer-alt"></i> ${car.specs.power}</span>
            </div>
            <div class="car-acceleration">
                <i class="fas fa-rocket"></i> ${car.specs.acceleration}
            </div>
            <button class="book-btn btn-hover-effect" onclick="viewCarDetails(${car.id})">
                <span>View Details</span>
                <i class="fas fa-arrow-right"></i>
            </button>
        </div>
    `;

    // Add click event for card
    carCard.addEventListener('click', function(e) {
        if (!e.target.closest('button')) {
            viewCarDetails(car.id);
        }
    });

    // Add hover effects
    carCard.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
        this.style.boxShadow = '0 20px 40px rgba(212, 175, 55, 0.3)';
    });

    carCard.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    });

    return carCard;
}

// View car details
function viewCarDetails(carId) {
    // Add page transition effect
    showPageTransition('Loading car details...');
    
    setTimeout(() => {
        window.location.href = `car-detail.html?id=${carId}`;
    }, 800);
}

// Show quick view modal (placeholder for future implementation)
function showQuickView(carId) {
    const car = carsData.find(c => c.id === carId);
    if (!car) return;

    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'quick-view-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeQuickView()"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="closeQuickView()">
                <i class="fas fa-times"></i>
            </button>
            <div class="quick-view-content">
                <div class="quick-view-image">
                    <img src="${car.image}" alt="${car.name}">
                </div>
                <div class="quick-view-info">
                    <h3>${car.name}</h3>
                    <div class="quick-view-price">$${car.price}/day</div>
                    <div class="quick-view-specs">
                        <div class="spec-item">
                            <span class="spec-label">Engine:</span>
                            <span class="spec-value">${car.specs.engine}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Power:</span>
                            <span class="spec-value">${car.specs.power}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Acceleration:</span>
                            <span class="spec-value">${car.specs.acceleration}</span>
                        </div>
                    </div>
                    <div class="quick-view-actions">
                        <button class="book-btn" onclick="viewCarDetails(${car.id})">
                            View Full Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    
    // Animate modal in
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);

    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

// Close quick view modal
function closeQuickView() {
    const modal = document.querySelector('.quick-view-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Initialize car filters (placeholder for future implementation)
function initializeCarFilters() {
    // This would include price range, brand, type filters
    console.log('Car filters initialized');
}

// Initialize car-specific animations
function initializeCarAnimations() {
    // Observe car cards for scroll animations
    const carCards = document.querySelectorAll('.car-card');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add floating animation to car images
                const carImage = entry.target.querySelector('.car-image');
                if (carImage) {
                    setTimeout(() => {
                        carImage.style.animation = 'float 6s ease-in-out infinite';
                    }, 500);
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    carCards.forEach(card => observer.observe(card));
}

// Search functionality
function initializeCarSearch() {
    const searchInput = document.getElementById('car-search');
    if (!searchInput) return;

    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const carCards = document.querySelectorAll('.car-card');

        carCards.forEach(card => {
            const carName = card.querySelector('.car-name').textContent.toLowerCase();
            const isVisible = carName.includes(searchTerm);
            
            card.style.display = isVisible ? 'block' : 'none';
            
            if (isVisible) {
                card.classList.add('fade-in-on-scroll');
            }
        });
    });
}

// Sort cars functionality
function sortCars(criteria) {
    let sortedCars = [...carsData];

    switch (criteria) {
        case 'price-low':
            sortedCars.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedCars.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sortedCars.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'power':
            sortedCars.sort((a, b) => {
                const powerA = parseInt(a.specs.power);
                const powerB = parseInt(b.specs.power);
                return powerB - powerA;
            });
            break;
        default:
            // Default order
            break;
    }

    // Re-render cars grid with sorted data
    const carsGrid = document.getElementById('cars-grid');
    if (carsGrid) {
        carsGrid.innerHTML = '';
        sortedCars.forEach((car, index) => {
            const carCard = createCarCard(car, index);
            carsGrid.appendChild(carCard);
        });
    }
}

// Filter cars by price range
function filterCarsByPrice(minPrice, maxPrice) {
    const carCards = document.querySelectorAll('.car-card');
    
    carCards.forEach((card, index) => {
        const car = carsData[index];
        const isInRange = car.price >= minPrice && car.price <= maxPrice;
        
        card.style.display = isInRange ? 'block' : 'none';
        
        if (isInRange) {
            card.classList.add('scale-in-on-scroll');
        }
    });
}

// Add to favorites functionality
function toggleFavorite(carId) {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const index = favorites.indexOf(carId);
    
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(carId);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoriteButtons();
}

// Update favorite buttons UI
function updateFavoriteButtons() {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        const carId = parseInt(btn.dataset.carId);
        const isFavorite = favorites.includes(carId);
        
        btn.classList.toggle('active', isFavorite);
        btn.innerHTML = isFavorite ? 
            '<i class="fas fa-heart"></i>' : 
            '<i class="far fa-heart"></i>';
    });
}

// Page transition effect
function showPageTransition(message = 'Loading...') {
    let overlay = document.querySelector('.page-transition');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'page-transition';
        document.body.appendChild(overlay);
    }
    
    overlay.innerHTML = `
        <div class="page-transition-content">
            <h2>${message}</h2>
            <div class="loading-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    overlay.classList.add('active');
    
    setTimeout(() => {
        overlay.classList.remove('active');
    }, 1500);
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeQuickView();
    }
});

// Performance optimization: Lazy load car images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            img.classList.add('lazy');
            imageObserver.observe(img);
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeLazyLoading();
    initializeCarSearch();
    updateFavoriteButtons();
});

console.log('Cars page functionality loaded');
