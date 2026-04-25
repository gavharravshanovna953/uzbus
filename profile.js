// profile.js - Qisqa versiya

document.addEventListener('DOMContentLoaded', function() {
    initializeProfile();
});

function initializeProfile() {
    checkAuth();
    loadUserData();
    loadBookings();
    setupEventListeners();
}

function checkAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        window.location.href = 'auth.html';
    }
}

function loadUserData() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    
    // Update navbar
    document.getElementById('userNameNav').textContent = user.username || 'Foydalanuvchi';
    
    // Update profile header
    document.getElementById('userFullName').textContent = 
        `${user.firstName || ''} ${user.lastName || ''}`;
    document.getElementById('userEmail').textContent = user.email || '';
    document.getElementById('userPhone').textContent = user.phone || '';
    
    // Update info tab
    document.getElementById('infoFirstName').textContent = user.firstName || '';
    document.getElementById('infoLastName').textContent = user.lastName || '';
    document.getElementById('infoEmail2').textContent = user.email || '';
    document.getElementById('infoPhone').textContent = user.phone || 'Kiritilmagan';
    document.getElementById('infoUsername').textContent = user.username || '';
    document.getElementById('infoCreatedAt').textContent = 
        user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Noma\'lum';
}

function loadBookings() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    
    // Filter user's bookings
    const userBookings = bookings.filter(booking => {
        return booking.userId === user.id || 
               booking.passengerInfo?.email === user.email;
    });
    
    // Update stats
    updateStats(userBookings);
    
    // Display bookings
    displayBookings(userBookings);
}

function updateStats(bookings) {
    const total = bookings.length;
    const active = bookings.filter(b => 
        b.status === 'confirmed' || b.status === 'pending'
    ).length;
    const spent = bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
    
    document.getElementById('totalBookings').textContent = total;
    document.getElementById('activeBookings').textContent = active;
    document.getElementById('totalSpent').textContent = 
        spent.toLocaleString() + ' UZS';
}

function displayBookings(bookings) {
    const container = document.getElementById('bookingsList');
    const empty = document.getElementById('noBookings');
    
    if (bookings.length === 0) {
        container.innerHTML = '';
        empty.style.display = 'block';
        return;
    }
    
    empty.style.display = 'none';
    container.innerHTML = bookings.map(b => `
        <div class="card mb-3">
            <div class="card-body">
                <div class="d-flex justify-content-between">
                    <div>
                        <h6>${b.route?.departure || ''} → ${b.route?.arrival || ''}</h6>
                        <small>${new Date(b.bookingDate).toLocaleDateString()}</small>
                    </div>
                    <div class="text-end">
                        <span class="badge ${getStatusClass(b.status)}">${b.status}</span>
                        <h6 class="mt-2">${b.totalPrice?.toLocaleString()} UZS</h6>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function getStatusClass(status) {
    const classes = {
        'confirmed': 'bg-success',
        'pending': 'bg-warning',
        'cancelled': 'bg-danger'
    };
    return classes[status] || 'bg-secondary';
}

function setupEventListeners() {
    // Edit profile button
    document.querySelector('[onclick="editProfile()"]')?.addEventListener('click', editProfile);
    
    // Logout button
    document.querySelector('[onclick="logout()"]')?.addEventListener('click', logout);
    
    // Booking filter
    document.getElementById('bookingFilter')?.addEventListener('change', filterBookings);
}

function editProfile() {
    // Simple edit - just update localStorage
    const newName = prompt('Yangi ism kiriting:', currentUser.firstName);
    if (newName) {
        currentUser.firstName = newName;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        loadUserData();
    }
}

function filterBookings() {
    // Implement if needed
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Make functions global
window.logout = logout;
window.editProfile = editProfile;