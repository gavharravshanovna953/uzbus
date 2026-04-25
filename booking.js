// Booking state
let bookingState = {
    route: null,
    passengerCount: 1,
    selectedSeats: [],
    passengerInfo: {},
    paymentMethod: null,
    paymentDetails: {},
    totalPrice: 0
};

// Seats configuration
const seatConfig = {
    totalSeats: 40,
    occupiedSeats: [5, 12, 18, 23, 29, 34],
    driverSeats: [0, 39],
    pricePerSeat: 0
};

document.addEventListener('DOMContentLoaded', function() {
    loadBookingData();
    initializeBookingPage();
    generateSeatMap();
    updateSummary();
});

function loadBookingData() {
    // Route ma'lumotlarini olish
    const savedRoute = localStorage.getItem('selectedRoute');
    const passengerCount = localStorage.getItem('selectedPassengers') || 1;
    
    if (!savedRoute) {
        alert('Marshrut tanlanmagan');
        window.location.href = 'index.html';
        return;
    }
    
    try {
        bookingState.route = JSON.parse(savedRoute);
        bookingState.passengerCount = parseInt(passengerCount);
        seatConfig.pricePerSeat = bookingState.route.price;
        bookingState.totalPrice = bookingState.route.price * bookingState.passengerCount;
        
        // Foydalanuvchi ma'lumotlarini olish
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser) {
            document.getElementById('firstName').value = currentUser.firstName || '';
            document.getElementById('lastName').value = currentUser.lastName || '';
            document.getElementById('phone').value = currentUser.phone || '';
            document.getElementById('email').value = currentUser.email || '';
        }
        
        displayRouteInfo();
        
    } catch (error) {
        console.error('Error loading booking data:', error);
        window.location.href = 'index.html';
    }
}

function initializeBookingPage() {
    // Step navigation
    document.querySelectorAll('.step').forEach(step => {
        step.addEventListener('click', function() {
            const stepNumber = parseInt(this.dataset.step);
            goToStep(stepNumber);
        });
    });
    
    // Form validation
    document.getElementById('passengerForm').addEventListener('input', validatePassengerInfo);
    
    // Card number formatting
    document.getElementById('cardNumber').addEventListener('input', formatCardNumber);
    document.getElementById('cardExpiry').addEventListener('input', formatExpiryDate);
    
    // Modal events
    const successModal = new bootstrap.Modal(document.getElementById('successModal'));
}

function displayRouteInfo() {
    const route = bookingState.route;
    const summaryElement = document.getElementById('routeSummary');
    
    summaryElement.innerHTML = `
        <div class="mb-3">
            <h6 class="text-muted">Marshrut</h6>
            <h5>${route.departure} → ${route.arrival}</h5>
        </div>
        
        <div class="row mb-3">
            <div class="col-6">
                <small class="text-muted">Jo'nash</small>
                <div class="fw-bold">${new Date(route.departureTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                <small>${new Date(route.departureTime).toLocaleDateString()}</small>
            </div>
            <div class="col-6 text-end">
                <small class="text-muted">Kelish</small>
                <div class="fw-bold">${new Date(route.arrivalTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                <small>${new Date(route.arrivalTime).toLocaleDateString()}</small>
            </div>
        </div>
        
        <div class="mb-3">
            <small class="text-muted">Avtobus</small>
            <div>${route.bus.type} - ${route.bus.number}</div>
            <small class="text-muted">${route.bus.amenities.join(', ')}</small>
        </div>
        
        <div class="mb-3">
            <small class="text-muted">Yo'lovchilar</small>
            <div>${bookingState.passengerCount} kishi</div>
        </div>
    `;
}

function generateSeatMap() {
    const seatMap = document.getElementById('seatMap');
    seatMap.innerHTML = '';
    
    for (let i = 0; i < seatConfig.totalSeats; i++) {
        const seat = document.createElement('div');
        seat.className = 'seat';
        seat.dataset.seatNumber = i + 1;
        
        if (seatConfig.driverSeats.includes(i)) {
            seat.className += ' driver';
            seat.innerHTML = '<i class="fas fa-user-tie"></i>';
            seat.title = 'Haydovchi';
        } else if (seatConfig.occupiedSeats.includes(i + 1)) {
            seat.className += ' occupied';
            seat.textContent = i + 1;
            seat.title = 'Band';
        } else {
            seat.className += ' available';
            seat.textContent = i + 1;
            seat.title = 'Bo\'sh';
            
            seat.addEventListener('click', () => toggleSeatSelection(i + 1));
        }
        
        seatMap.appendChild(seat);
    }
}

function toggleSeatSelection(seatNumber) {
    const seatElement = document.querySelector(`.seat[data-seat-number="${seatNumber}"]`);
    const index = bookingState.selectedSeats.indexOf(seatNumber);
    
    if (index === -1) {
        // Check if maximum seats selected
        if (bookingState.selectedSeats.length >= bookingState.passengerCount) {
            alert(`Siz faqat ${bookingState.passengerCount} ta o'rindiq tanlashingiz mumkin`);
            return;
        }
        
        // Add seat
        bookingState.selectedSeats.push(seatNumber);
        seatElement.classList.remove('available');
        seatElement.classList.add('selected');
    } else {
        // Remove seat
        bookingState.selectedSeats.splice(index, 1);
        seatElement.classList.remove('selected');
        seatElement.classList.add('available');
    }
    
    updateSeatSummary();
}

function nextStep(step) {
    // Validate current step
    if (step === 2 && !validateStep1()) return;
    if (step === 3 && !validateStep2()) return;
    if (step === 4 && !validateStep3()) return;
    
    goToStep(step);
}

function prevStep(step) {
    goToStep(step);
}

function goToStep(step) {
    // Hide all steps
    document.querySelectorAll('.step-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Show target step
    document.getElementById(`step${step}`).classList.add('active');
    
    // Update step indicator
    document.querySelectorAll('.step').forEach(stepElement => {
        const stepNumber = parseInt(stepElement.dataset.step);
        
        stepElement.classList.remove('active', 'completed');
        
        if (stepNumber < step) {
            stepElement.classList.add('completed');
        } else if (stepNumber === step) {
            stepElement.classList.add('active');
        }
    });
    
    // Update summary
    updateSummary();
}

function validateStep1() {
    const form = document.getElementById('passengerForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return false;
    }
    
    // Save passenger info
    bookingState.passengerInfo = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        passport: document.getElementById('passport').value,
        notes: document.getElementById('notes').value
    };
    
    updatePassengerSummary();
    return true;
}

function validateStep2() {
    if (bookingState.selectedSeats.length !== bookingState.passengerCount) {
        alert(`Iltimos, ${bookingState.passengerCount} ta o'rindiq tanlang`);
        return false;
    }
    return true;
}

function validateStep3() {
    if (!bookingState.paymentMethod) {
        alert('Iltimos, to\'lov usulini tanlang');
        return false;
    }
    
    if (bookingState.paymentMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
        const cardExpiry = document.getElementById('cardExpiry').value;
        const cardCVV = document.getElementById('cardCVV').value;
        const cardName = document.getElementById('cardName').value;
        
        if (!cardNumber || !cardExpiry || !cardCVV || !cardName) {
            alert('Iltimos, karta ma\'lumotlarini to\'liq kiriting');
            return false;
        }
        
        if (cardNumber.length !== 16) {
            alert('Karta raqami 16 ta raqamdan iborat bo\'lishi kerak');
            return false;
        }
        
        bookingState.paymentDetails = {
            cardNumber: cardNumber,
            cardExpiry: cardExpiry,
            cardCVV: cardCVV,
            cardName: cardName
        };
    }
    
    return true;
}

function validatePassengerInfo() {
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    
    const isValid = firstName && lastName && phone && email;
    
    // Update next button state
    const nextButton = document.querySelector('#step1 .btn-primary');
    if (nextButton) {
        nextButton.disabled = !isValid;
    }
}

function selectPaymentMethod(method) {
    bookingState.paymentMethod = method;
    
    // Update UI
    document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('selected');
    });
    
    document.querySelector(`.payment-method[data-method="${method}"]`).classList.add('selected');
    
    // Show/hide card details
    const cardPaymentDiv = document.getElementById('cardPayment');
    cardPaymentDiv.style.display = method === 'card' ? 'block' : 'none';
    
    updatePaymentSummary();
}

function formatCardNumber(e) {
    let value = e.target.value.replace(/\D/g, '');
    value = value.replace(/(\d{4})/g, '$1 ').trim();
    e.target.value = value.substring(0, 19);
}

function formatExpiryDate(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value.substring(0, 5);
}

function updateSummary() {
    updatePassengerSummary();
    updateSeatSummary();
    updatePaymentSummary();
    updateTotalPrice();
    updateBookingSummary();
}

function updatePassengerSummary() {
    const summaryElement = document.getElementById('passengerSummary');
    if (!summaryElement) return;
    
    const info = bookingState.passengerInfo;
    
    if (info.firstName) {
        summaryElement.innerHTML = `
            <div class="mb-3">
                <small class="text-muted">Yo'lovchi</small>
                <div>${info.firstName} ${info.lastName}</div>
                <small class="text-muted">${info.phone} • ${info.email}</small>
            </div>
        `;
    } else {
        summaryElement.innerHTML = `
            <div class="mb-3">
                <small class="text-muted">Yo'lovchi ma'lumotlari</small>
                <div class="text-muted">Kiritilmagan</div>
            </div>
        `;
    }
}

function updateSeatSummary() {
    const summaryElement = document.getElementById('seatSummary');
    if (!summaryElement) return;
    
    if (bookingState.selectedSeats.length > 0) {
        summaryElement.innerHTML = `
            <div class="mb-3">
                <small class="text-muted">Tanlangan o'rindiqlar</small>
                <div>${bookingState.selectedSeats.sort((a, b) => a - b).join(', ')}</div>
                <small class="text-muted">${bookingState.selectedSeats.length} ta o'rindiq</small>
            </div>
        `;
    } else {
        summaryElement.innerHTML = `
            <div class="mb-3">
                <small class="text-muted">O'rindiqlar</small>
                <div class="text-muted">Tanlanmagan</div>
            </div>
        `;
    }
}

function updatePaymentSummary() {
    const totalPriceElement = document.getElementById('totalPrice');
    if (totalPriceElement) {
        totalPriceElement.textContent = bookingState.totalPrice.toLocaleString() + ' UZS';
    }
}

function updateTotalPrice() {
    bookingState.totalPrice = bookingState.selectedSeats.length * seatConfig.pricePerSeat;
    updatePaymentSummary();
}

function updateBookingSummary() {
    const summaryElement = document.getElementById('bookingSummary');
    if (!summaryElement) return;
    
    const route = bookingState.route;
    const info = bookingState.passengerInfo;
    
    summaryElement.innerHTML = `
        <div class="card mb-3">
            <div class="card-body">
                <h6 class="card-title">Marshrut ma'lumotlari</h6>
                <div class="row">
                    <div class="col-6">
                        <small class="text-muted">Jo'nash</small>
                        <div class="fw-bold">${route.departure}</div>
                        <small>${new Date(route.departureTime).toLocaleString()}</small>
                    </div>
                    <div class="col-6 text-end">
                        <small class="text-muted">Kelish</small>
                        <div class="fw-bold">${route.arrival}</div>
                        <small>${new Date(route.arrivalTime).toLocaleString()}</small>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="card mb-3">
            <div class="card-body">
                <h6 class="card-title">Yo'lovchi ma'lumotlari</h6>
                <p class="mb-1"><strong>Ism:</strong> ${info.firstName} ${info.lastName}</p>
                <p class="mb-1"><strong>Telefon:</strong> ${info.phone}</p>
                <p class="mb-1"><strong>Email:</strong> ${info.email}</p>
                ${info.passport ? `<p class="mb-0"><strong>Pasport:</strong> ${info.passport}</p>` : ''}
            </div>
        </div>
        
        <div class="card mb-3">
            <div class="card-body">
                <h6 class="card-title">O'rindiqlar</h6>
                <p class="mb-0">${bookingState.selectedSeats.sort((a, b) => a - b).join(', ')}</p>
            </div>
        </div>
        
        <div class="card mb-3">
            <div class="card-body">
                <h6 class="card-title">To'lov ma'lumotlari</h6>
                <p class="mb-1"><strong>Usul:</strong> ${getPaymentMethodName(bookingState.paymentMethod)}</p>
                <p class="mb-0"><strong>Jami to'lov:</strong> ${bookingState.totalPrice.toLocaleString()} UZS</p>
            </div>
        </div>
    `;
}

function getPaymentMethodName(method) {
    const methods = {
        'card': 'Bank kartasi',
        'click': 'Click',
        'payme': 'Payme',
        'cash': 'Naqd pul'
    };
    return methods[method] || 'Tanlanmagan';
}

async function confirmBooking() {
    // Validation
    if (!document.getElementById('confirmCheck').checked) {
        alert('Iltimos, shartlar bilan roziligingizni bildiring');
        return;
    }
    
    if (!validateStep1() || !validateStep2() || !validateStep3()) {
        return;
    }
    
    // Generate booking number
    const bookingNumber = 'UZB' + Date.now().toString().slice(-8);
    
    // Create booking object
    const booking = {
        id: Date.now(),
        bookingNumber: bookingNumber,
        route: bookingState.route,
        passengerInfo: bookingState.passengerInfo,
        selectedSeats: bookingState.selectedSeats,
        paymentMethod: bookingState.paymentMethod,
        paymentDetails: bookingState.paymentDetails,
        totalPrice: bookingState.totalPrice,
        bookingDate: new Date().toISOString(),
        status: 'confirmed',
        userId: JSON.parse(localStorage.getItem('currentUser'))?.id || null
    };
    
    // Save booking
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    // Update user's bookings
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        currentUser.bookings = currentUser.bookings || [];
        currentUser.bookings.push(booking.id);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
    
    // Show success modal
    document.getElementById('bookingNumber').textContent = bookingNumber;
    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    modal.show();
    
    // Send email notification (simulated)
    sendBookingConfirmation(booking);
    
    // Clear booking data
    localStorage.removeItem('selectedRoute');
    localStorage.removeItem('selectedPassengers');
}

function sendBookingConfirmation(booking) {
    // In a real application, this would send an email
    console.log('Booking confirmation sent:', booking);
    
    // Simulate email sending
    setTimeout(() => {
        console.log('Email sent to:', booking.passengerInfo.email);
    }, 1000);
}

function printTicket() {
    const bookingNumber = document.getElementById('bookingNumber').textContent;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Bilet - ${bookingNumber}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    .ticket { border: 2px solid #000; padding: 20px; max-width: 600px; margin: 0 auto; }
                    .header { text-align: center; border-bottom: 2px dashed #000; padding-bottom: 20px; margin-bottom: 20px; }
                    .section { margin-bottom: 20px; }
                    .row { display: flex; justify-content: space-between; margin-bottom: 10px; }
                    .barcode { text-align: center; margin-top: 30px; }
                    @media print {
                        body { padding: 0; }
                        .no-print { display: none; }
                    }
                </style>
            </head>
            <body>
                <div class="ticket">
                    <div class="header">
                        <h1>UzBus</h1>
                        <h2>Avtobus bileti</h2>
                        <h3>${bookingNumber}</h3>
                    </div>
                    
                    <div class="section">
                        <h4>Marshrut ma'lumotlari</h4>
                        <div class="row">
                            <span><strong>Jo'nash:</strong> ${bookingState.route.departure}</span>
                            <span><strong>Kelish:</strong> ${bookingState.route.arrival}</span>
                        </div>
                        <div class="row">
                            <span><strong>Sana:</strong> ${new Date(bookingState.route.departureTime).toLocaleDateString()}</span>
                            <span><strong>Vaqt:</strong> ${new Date(bookingState.route.departureTime).toLocaleTimeString()}</span>
                        </div>
                    </div>
                    
                    <div class="section">
                        <h4>Yo'lovchi ma'lumotlari</h4>
                        <div class="row">
                            <span><strong>Ism:</strong> ${bookingState.passengerInfo.firstName} ${bookingState.passengerInfo.lastName}</span>
                        </div>
                        <div class="row">
                            <span><strong>Telefon:</strong> ${bookingState.passengerInfo.phone}</span>
                        </div>
                        <div class="row">
                            <span><strong>O'rindiq:</strong> ${bookingState.selectedSeats.join(', ')}</span>
                        </div>
                    </div>
                    
                    <div class="section">
                        <h4>Narx ma'lumotlari</h4>
                        <div class="row">
                            <span><strong>Jami:</strong></span>
                            <span><strong>${bookingState.totalPrice.toLocaleString()} UZS</strong></span>
                        </div>
                    </div>
                    
                    <div class="barcode">
                        <div style="font-family: 'Libre Barcode 128', cursive; font-size: 48px;">
                            ${bookingNumber}
                        </div>
                        <p><strong>Bron sanasi:</strong> ${new Date().toLocaleString()}</p>
                    </div>
                    
                    <div class="no-print" style="margin-top: 30px; text-align: center;">
                        <button onclick="window.print()" style="padding: 10px 20px; font-size: 16px;">Chop etish</button>
                    </div>
                </div>
                
                <script>
                    window.onload = function() {
                        window.print();
                    }
                </script>
            </body>
        </html>
    `);
    printWindow.document.close();
}

function goToHome() {
    window.location.href = 'index.html';
}

// Global functions
window.nextStep = nextStep;
window.prevStep = prevStep;
window.selectPaymentMethod = selectPaymentMethod;
window.confirmBooking = confirmBooking;
window.printTicket = printTicket;
window.goToHome = goToHome;