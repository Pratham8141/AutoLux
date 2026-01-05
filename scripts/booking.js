// Booking page JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    initializeBookingForm();
    loadSelectedCar();
    calculatePricing();
    initializeDateValidation();
    initializeFormValidation();
});

// Car data reference (same as in cars.js)
const carsData = {
    '1': {
        name: 'Mercedes-Benz S-Class',
        price: 299,
        image: 'merc-s.jpg'
    },
    '2': {
        name: 'BMW 7 Series',
        price: 279,
        image: 'bmw-7.avif'
    },
    '3': {
        name: 'Audi A8',
        price: 259,
        image: 'audi-a8.avif'
    },
    '4': {
        name: 'Porsche Panamera',
        price: 349,
        image: 'porsche.avif'
    },
    '5': {
        name: 'Jaguar XJ',
        price: 239,
        image: 'jag.jpg'
    },
    '6': {
        name: 'Bentley Flying Spur',
        price: 599,
        image: 'bentley.jpg'
    },
    '7': {
        name: 'Rolls-Royce Ghost',
        price: 799,
        image: 'RR.jpg'
    },
    '8': {
        name: 'Maserati Quattroporte',
        price: 319,
        image: 'maserati.jpg'
    },
    '9': {
        name: 'Lexus LS',
        price: 229,
        image: 'lexus.png'
    },
    '10': {
        name: 'Genesis G90',
        price: 199,
        image: 'genesis.avif'
    }
};

let selectedCar = null;
let bookingData = {
    rentalDays: 0,
    basePrice: 0,
    servicesPrice: 0,
    totalPrice: 0
};

// Initialize booking form
function initializeBookingForm() {
    const form = document.getElementById('booking-form');
    if (!form) return;

    // Add event listeners for form inputs
    form.addEventListener('submit', handleFormSubmission);
    
    // Date inputs
    const pickupDate = document.getElementById('pickupDate');
    const returnDate = document.getElementById('returnDate');
    
    if (pickupDate && returnDate) {
        pickupDate.addEventListener('change', calculatePricing);
        returnDate.addEventListener('change', calculatePricing);
    }

    // Service checkboxes
    const serviceCheckboxes = document.querySelectorAll('input[name="services"]');
    serviceCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', calculatePricing);
    });

    // Pickup location
    const pickupLocation = document.getElementById('pickupLocation');
    const customAddress = document.getElementById('customAddress');
    
    if (pickupLocation && customAddress) {
        pickupLocation.addEventListener('change', function() {
            if (this.value === 'custom') {
                customAddress.style.display = 'block';
                customAddress.required = true;
            } else {
                customAddress.style.display = 'none';
                customAddress.required = false;
            }
        });
    }

    // Real-time form validation
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

// Load selected car information
function loadSelectedCar() {
    const urlParams = new URLSearchParams(window.location.search);
    const carId = urlParams.get('car');
    
    if (carId && carsData[carId]) {
        selectedCar = carsData[carId];
        displaySelectedCar();
    } else {
        // Redirect to cars page if no valid car selected
        window.location.href = 'cars.html';
    }
}

// Display selected car in summary
function displaySelectedCar() {
    const selectedCarContainer = document.getElementById('selected-car');
    if (!selectedCarContainer || !selectedCar) return;

    selectedCarContainer.innerHTML = `
        <img src="${selectedCar.image}" alt="${selectedCar.name}">
        <div class="selected-car-info">
            <h4>${selectedCar.name}</h4>
            <p>$${selectedCar.price}/day</p>
        </div>
    `;
}

// Calculate pricing based on dates and services
function calculatePricing() {
    if (!selectedCar) return;

    const pickupDate = document.getElementById('pickupDate');
    const returnDate = document.getElementById('returnDate');
    
    if (!pickupDate?.value || !returnDate?.value) {
        updatePricingDisplay(0, 0, 0);
        return;
    }

    // Calculate rental days
    const pickup = new Date(pickupDate.value);
    const returnDateObj = new Date(returnDate.value);
    const timeDifference = returnDateObj.getTime() - pickup.getTime();
    const daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));

    if (daysDifference <= 0) {
        updatePricingDisplay(0, 0, 0);
        return;
    }

    bookingData.rentalDays = daysDifference;
    bookingData.basePrice = selectedCar.price * daysDifference;

    // Calculate services price
    const selectedServices = document.querySelectorAll('input[name="services"]:checked');
    let servicesTotal = 0;

    selectedServices.forEach(service => {
        switch (service.value) {
            case 'chauffeur':
                servicesTotal += 150 * daysDifference;
                break;
            case 'insurance':
                servicesTotal += 75 * daysDifference;
                break;
            case 'gps':
                servicesTotal += 25 * daysDifference;
                break;
            case 'wifi':
                servicesTotal += 35 * daysDifference;
                break;
        }
    });

    bookingData.servicesPrice = servicesTotal;
    bookingData.totalPrice = bookingData.basePrice + bookingData.servicesPrice;

    updatePricingDisplay(bookingData.rentalDays, bookingData.basePrice, bookingData.servicesPrice);
}

// Update pricing display
function updatePricingDisplay(days, basePrice, servicesPrice) {
    const rentalDaysSpan = document.getElementById('rental-days');
    const basePriceSpan = document.getElementById('base-price');
    const servicesPriceSpan = document.getElementById('services-price');
    const servicesPriceItem = document.getElementById('services-price-item');
    const totalPriceSpan = document.getElementById('total-price');

    if (rentalDaysSpan) rentalDaysSpan.textContent = days;
    if (basePriceSpan) basePriceSpan.textContent = `$${basePrice}`;
    if (servicesPriceSpan) servicesPriceSpan.textContent = `$${servicesPrice}`;
    if (totalPriceSpan) totalPriceSpan.textContent = `$${basePrice + servicesPrice}`;

    // Show/hide services price item
    if (servicesPriceItem) {
        servicesPriceItem.style.display = servicesPrice > 0 ? 'flex' : 'none';
    }
}

// Initialize date validation
function initializeDateValidation() {
    const pickupDate = document.getElementById('pickupDate');
    const returnDate = document.getElementById('returnDate');
    
    if (!pickupDate || !returnDate) return;

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    pickupDate.min = today;
    returnDate.min = today;

    // Update return date minimum when pickup date changes
    pickupDate.addEventListener('change', function() {
        const selectedDate = new Date(this.value);
        selectedDate.setDate(selectedDate.getDate() + 1);
        returnDate.min = selectedDate.toISOString().split('T')[0];
        
        // Clear return date if it's before the new minimum
        if (returnDate.value && new Date(returnDate.value) <= new Date(this.value)) {
            returnDate.value = '';
        }
        
        validateDateRange();
    });

    returnDate.addEventListener('change', validateDateRange);
}

// Validate date range
function validateDateRange() {
    const pickupDate = document.getElementById('pickupDate');
    const returnDate = document.getElementById('returnDate');
    
    if (!pickupDate?.value || !returnDate?.value) return;

    const pickup = new Date(pickupDate.value);
    const returnDateObj = new Date(returnDate.value);

    if (returnDateObj <= pickup) {
        showFieldError(returnDate, 'Return date must be after pickup date');
        return false;
    }

    // Maximum rental period (e.g., 30 days)
    const maxDays = 30;
    const daysDifference = Math.ceil((returnDateObj.getTime() - pickup.getTime()) / (1000 * 3600 * 24));
    
    if (daysDifference > maxDays) {
        showFieldError(returnDate, `Maximum rental period is ${maxDays} days`);
        return false;
    }

    clearFieldError(returnDate);
    return true;
}

// Form validation
function initializeFormValidation() {
    const form = document.getElementById('booking-form');
    if (!form) return;

    // Email validation
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            validateEmail(this.value) ? clearFieldError(this) : showFieldError(this, 'Please enter a valid email address');
        });
    }

    // Phone validation
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            validatePhone(this.value) ? clearFieldError(this) : showFieldError(this, 'Please enter a valid phone number');
        });
    }
}

// Validate individual field
function validateField(event) {
    const field = event.target;
    const value = field.value.trim();

    // Required field validation
    if (field.required && !value) {
        showFieldError(field, 'This field is required');
        return false;
    }

    // Specific field validations
    switch (field.type) {
        case 'email':
            if (value && !validateEmail(value)) {
                showFieldError(field, 'Please enter a valid email address');
                return false;
            }
            break;
        case 'tel':
            if (value && !validatePhone(value)) {
                showFieldError(field, 'Please enter a valid phone number');
                return false;
            }
            break;
        case 'date':
            if (field.id === 'returnDate' || field.id === 'pickupDate') {
                return validateDateRange();
            }
            break;
    }

    clearFieldError(field);
    return true;
}

// Email validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation
function validatePhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Show field error
function showFieldError(field, message) {
    clearFieldError(field);
    
    field.classList.add('error');
    const errorElement = document.createElement('span');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.color = '#ff6b6b';
    errorElement.style.fontSize = '0.8rem';
    errorElement.style.marginTop = '0.25rem';
    
    field.parentNode.appendChild(errorElement);
}

// Clear field error
function clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// Handle form submission
function handleFormSubmission(event) {
    event.preventDefault();
    
    // Validate all fields
    const form = event.target;
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!validateField({ target: input })) {
            isValid = false;
        }
    });

    // Additional validations
    if (!validateDateRange()) {
        isValid = false;
    }

    if (bookingData.rentalDays <= 0) {
        alert('Please select valid pickup and return dates');
        isValid = false;
    }

    if (!isValid) {
        // Scroll to first error
        const firstError = form.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }

    // Process booking
    processBooking(form);
}

// Process booking submission
function processBooking(form) {
    const submitButton = form.querySelector('.confirm-booking-btn');
    const originalText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

    // Collect form data
    const formData = new FormData(form);
    const bookingDetails = {
        car: selectedCar,
        personalInfo: {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone')
        },
        rentalDetails: {
            pickupDate: formData.get('pickupDate'),
            returnDate: formData.get('returnDate'),
            pickupTime: formData.get('pickupTime'),
            returnTime: formData.get('returnTime'),
            pickupLocation: formData.get('pickupLocation'),
            customAddress: formData.get('customAddress')
        },
        services: Array.from(formData.getAll('services')),
        pricing: bookingData,
        bookingId: generateBookingId(),
        timestamp: new Date().toISOString()
    };

    // Simulate API call
    setTimeout(() => {
        // Store booking in localStorage (in real app, this would be sent to server)
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        bookings.push(bookingDetails);
        localStorage.setItem('bookings', JSON.stringify(bookings));

        // Show success message
        showBookingConfirmation(bookingDetails);
        
        // Reset button
        submitButton.disabled = false;
        submitButton.innerHTML = originalText;
    }, 2000);
}

// Generate booking ID
function generateBookingId() {
    return 'LXD' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
}

// Show booking confirmation
function showBookingConfirmation(bookingDetails) {
    // Create confirmation modal
    const modal = document.createElement('div');
    modal.className = 'booking-confirmation-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="confirmation-header">
                <i class="fas fa-check-circle"></i>
                <h2>Booking Confirmed!</h2>
                <p>Your luxury car rental has been successfully booked.</p>
            </div>
            <div class="confirmation-details">
                <div class="booking-id">
                    <strong>Booking ID:</strong> ${bookingDetails.bookingId}
                </div>
                <div class="car-info">
                    <h4>${bookingDetails.car.name}</h4>
                    <p>${bookingDetails.rentalDetails.pickupDate} to ${bookingDetails.rentalDetails.returnDate}</p>
                </div>
                <div class="total-amount">
                    <strong>Total: $${bookingDetails.pricing.totalPrice}</strong>
                </div>
            </div>
            <div class="confirmation-actions">
                <button class="btn-primary" onclick="closeConfirmationModal()">
                    <i class="fas fa-home"></i> Return to Home
                </button>
                <button class="btn-secondary" onclick="printBookingDetails()">
                    <i class="fas fa-print"></i> Print Details
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Auto-hide after 10 seconds
    setTimeout(() => {
        closeConfirmationModal();
    }, 10000);
}

// Close confirmation modal
function closeConfirmationModal() {
    const modal = document.querySelector('.booking-confirmation-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = 'auto';
            // Redirect to home page
            window.location.href = 'index.html';
        }, 300);
    }
}

// Print booking details
function printBookingDetails() {
    window.print();
}

// Auto-save form data (for user convenience)
function initializeAutoSave() {
    const form = document.getElementById('booking-form');
    if (!form) return;

    // Load saved data
    const savedData = JSON.parse(localStorage.getItem('bookingFormData') || '{}');
    
    // Populate form with saved data
    Object.keys(savedData).forEach(key => {
        const field = form.querySelector(`[name="${key}"]`);
        if (field) {
            if (field.type === 'checkbox') {
                field.checked = savedData[key];
            } else {
                field.value = savedData[key];
            }
        }
    });

    // Save data on input
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            const formData = new FormData(form);
            const data = {};
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }
            localStorage.setItem('bookingFormData', JSON.stringify(data));
        });
    });
}

// Clear saved form data after successful booking
function clearSavedFormData() {
    localStorage.removeItem('bookingFormData');
}

// Add custom CSS for booking-specific styles
const bookingStyles = `
<style>
.booking-confirmation-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 10000;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
}

.booking-confirmation-modal.active {
    opacity: 1;
    visibility: visible;
}

.booking-confirmation-modal .modal-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
}

.booking-confirmation-modal .modal-content {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: linear-gradient(135deg, #1a1a1a, #2c2c2c);
    border-radius: 15px;
    padding: 2rem;
    max-width: 500px;
    width: 90%;
    border: 1px solid #d4af37;
    text-align: center;
}

.confirmation-header i {
    font-size: 4rem;
    color: #4CAF50;
    margin-bottom: 1rem;
}

.confirmation-header h2 {
    color: #d4af37;
    margin-bottom: 0.5rem;
    font-family: 'Playfair Display', serif;
}

.confirmation-header p {
    color: #ccc;
    margin-bottom: 2rem;
}

.confirmation-details {
    background: rgba(212, 175, 55, 0.1);
    padding: 1.5rem;
    border-radius: 8px;
    margin-bottom: 2rem;
    border: 1px solid #d4af37;
}

.booking-id {
    color: #d4af37;
    font-size: 1.1rem;
    margin-bottom: 1rem;
}

.car-info h4 {
    color: #fff;
    margin-bottom: 0.5rem;
}

.car-info p {
    color: #ccc;
    margin-bottom: 1rem;
}

.total-amount {
    color: #d4af37;
    font-size: 1.2rem;
}

.confirmation-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
}

.btn-primary, .btn-secondary {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: all 0.3s ease;
}

.btn-primary {
    background: linear-gradient(45deg, #d4af37, #f4d03f);
    color: #000;
}

.btn-secondary {
    background: transparent;
    color: #d4af37;
    border: 2px solid #d4af37;
}

.btn-primary:hover {
    background: linear-gradient(45deg, #f4d03f, #d4af37);
    transform: translateY(-2px);
}

.btn-secondary:hover {
    background: #d4af37;
    color: #000;
}

.field-error {
    display: block;
    color: #ff6b6b !important;
    font-size: 0.8rem !important;
    margin-top: 0.25rem !important;
}

input.error, select.error {
    border-color: #ff6b6b !important;
}

@media (max-width: 480px) {
    .confirmation-actions {
        flex-direction: column;
    }
    
    .booking-confirmation-modal .modal-content {
        padding: 1.5rem;
    }
}
</style>
`;

// Inject styles
document.head.insertAdjacentHTML('beforeend', bookingStyles);

// Initialize auto-save when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAutoSave();
});

console.log('Booking page functionality loaded');
