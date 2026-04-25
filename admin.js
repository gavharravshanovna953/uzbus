// Admin panel state
const adminState = {
    currentPage: 'dashboard',
    currentUser: null,
    stats: {
        totalBookings: 0,
        totalRevenue: 0,
        totalRoutes: 0,
        totalUsers: 0,
        todayBookings: 0,
        todayRevenue: 0,
        activeRoutes: 0,
        onlineUsers: 0
    },
    bookings: [],
    routes: [],
    buses: [],
    users: [],
    cities: [],
    currentFilter: {},
    currentEditId: null,
    currentEditType: null
};

// Demo data
const demoData = {
    cities: [
        { id: 1, name: 'Toshkent', region: 'Toshkent shahri', description: 'Poytaxt shahri' },
        { id: 2, name: 'Samarqand', region: 'Samarqand viloyati', description: 'Moviy gumbazlar shahri' },
        { id: 3, name: 'Buxoro', region: 'Buxoro viloyati', description: 'Qadimiy madaniyat markazi' },
        { id: 4, name: 'Xiva', region: 'Xorazm viloyati', description: 'Tarixiy shahar' },
        { id: 5, name: 'Urganch', region: 'Xorazm viloyati', description: 'Xorazm viloyati markazi' },
        { id: 6, name: 'Nukus', region: 'Qoraqalpogʻiston', description: 'Qoraqalpogʻiston poytaxti' },
        { id: 7, name: 'Andijon', region: 'Andijon viloyati', description: 'Fargʻona vodiysi' },
        { id: 8, name: 'Fargʻona', region: 'Fargʻona viloyati', description: 'Fargʻona viloyati markazi' },
        { id: 9, name: 'Namangan', region: 'Namangan viloyati', description: 'Namangan viloyati markazi' },
        { id: 10, name: 'Qarshi', region: 'Qashqadaryo viloyati', description: 'Qashqadaryo viloyati markazi' },
        { id: 11, name: 'Termiz', region: 'Surxondaryo viloyati', description: 'Surxondaryo viloyati markazi' },
        { id: 12, name: 'Guliston', region: 'Sirdaryo viloyati', description: 'Sirdaryo viloyati markazi' },
        { id: 13, name: 'Jizzax', region: 'Jizzax viloyati', description: 'Jizzax viloyati markazi' },
        { id: 14, name: 'Navoiy', region: 'Navoiy viloyati', description: 'Navoiy viloyati markazi' },
        { id: 15, name: 'Chirchiq', region: 'Toshkent viloyati', description: 'Sanoat shahri' }
    ],
    buses: [
        { id: 1, number: 'BUS001', type: 'Luxury', seats: 40, amenities: 'WiFi, Air Condition, TV, USB Charger', driver: 'Ali Valiyev', driverPhone: '+998901111111', status: 'active' },
        { id: 2, number: 'BUS002', type: 'VIP', seats: 30, amenities: 'WiFi, Air Condition, TV, Snacks, Blanket', driver: 'Hasan Husanov', driverPhone: '+998902222222', status: 'active' },
        { id: 3, number: 'BUS003', type: 'Standard', seats: 45, amenities: 'Air Condition, Water', driver: 'Jamshid Karimov', driverPhone: '+998903333333', status: 'active' },
        { id: 4, number: 'BUS004', type: 'Express', seats: 35, amenities: 'WiFi, Air Condition, TV', driver: 'Rustam Sobirov', driverPhone: '+998904444444', status: 'active' },
        { id: 5, number: 'BUS005', type: 'Comfort', seats: 38, amenities: 'Air Condition, TV, USB Charger', driver: 'Shavkat Ismoilov', driverPhone: '+998905555555', status: 'active' }
    ]
};

// Initialize admin panel
document.addEventListener('DOMContentLoaded', function() {
    checkAdminAccess();
    initializeAdminPanel();
    loadDashboard();
    loadDemoData();
});

function checkAdminAccess() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        alert('Admin paneliga kirish uchun avval tizimga kiring');
        window.location.href = 'auth.html';
        return;
    }
    
    if (currentUser.role !== 'admin') {
        alert('Sizda admin paneliga kirish huquqi yo\'q');
        
        // Auto promote to admin if using admin credentials
        if (currentUser.username === 'admin' || currentUser.email === 'admin@uzbus.uz') {
            if (confirm('Siz admin ma\'lumotlari bilan kirdingiz, admin huquqlarini beraymi?')) {
                currentUser.role = 'admin';
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                location.reload();
                return;
            }
        }
        
        window.location.href = 'index.html';
        return;
    }
    
    adminState.currentUser = currentUser;
    displayAdminInfo();
}

function displayAdminInfo() {
    if (adminState.currentUser) {
        const nameElement = document.getElementById('adminName');
        const fullNameElement = document.getElementById('adminFullName');
        const emailElement = document.getElementById('adminEmail');
        
        if (nameElement) {
            nameElement.textContent = adminState.currentUser.username || 'Admin';
        }
        
        if (fullNameElement) {
            fullNameElement.textContent = `${adminState.currentUser.firstName || ''} ${adminState.currentUser.lastName || ''}`.trim() || 'Administrator';
        }
        
        if (emailElement) {
            emailElement.textContent = adminState.currentUser.email || 'admin@uzbus.uz';
        }
    }
}

function initializeAdminPanel() {
    // Navigation
    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.dataset.page;
            navigateToPage(page);
        });
    });
    
    // Quick actions
    document.querySelectorAll('[data-action]').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.dataset.action;
            handleQuickAction(action);
        });
    });
    
    // Logout
    document.getElementById('logoutBtn').addEventListener('click', logout);
    
    // Settings form
    const settingsForm = document.getElementById('generalSettingsForm');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveSettings();
        });
    }
    
    // Initialize modals
    const addRouteModal = new bootstrap.Modal(document.getElementById('addRouteModal'));
    const addBusModal = new bootstrap.Modal(document.getElementById('addBusModal'));
    const addUserModal = new bootstrap.Modal(document.getElementById('addUserModal'));
    const addCityModal = new bootstrap.Modal(document.getElementById('addCityModal'));
    const bookingModal = new bootstrap.Modal(document.getElementById('bookingDetailsModal'));
    const editModal = new bootstrap.Modal(document.getElementById('editModal'));
    const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
    
    // Delete confirmation
    document.getElementById('confirmDeleteBtn').addEventListener('click', confirmDelete);
}

function loadDemoData() {
    // Load cities
    adminState.cities = demoData.cities;
    localStorage.setItem('cities', JSON.stringify(demoData.cities));
    
    // Load buses
    adminState.buses = demoData.buses;
    localStorage.setItem('buses', JSON.stringify(demoData.buses));
    
    // Load users
    const storedUsers = JSON.parse(localStorage.getItem('users')) || [];
    adminState.users = storedUsers;
    
    // Load bookings
    const storedBookings = JSON.parse(localStorage.getItem('bookings')) || [];
    adminState.bookings = storedBookings;
    
    // Load routes from demoRoutes in script.js
    if (typeof demoRoutes !== 'undefined') {
        adminState.routes = demoRoutes.map(route => ({
            id: route.id,
            departure: route.departure,
            arrival: route.arrival,
            departureTime: route.departureTime,
            arrivalTime: route.arrivalTime,
            duration: route.duration,
            price: route.price,
            bus: route.bus.number,
            busType: route.bus.type,
            availableSeats: route.bus.availableSeats,
            totalSeats: route.bus.seats,
            status: 'active'
        }));
        localStorage.setItem('routes', JSON.stringify(adminState.routes));
    }
}

function navigateToPage(page) {
    // Update active navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`[data-page="${page}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Hide all pages
    document.querySelectorAll('.page-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Show target page
    document.getElementById(`${page}Page`).classList.add('active');
    
    // Load page data
    adminState.currentPage = page;
    
    switch (page) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'bookings':
            loadBookingsPage();
            break;
        case 'routes':
            loadRoutesPage();
            break;
        case 'buses':
            loadBusesPage();
            break;
        case 'users':
            loadUsersPage();
            break;
        case 'cities':
            loadCitiesPage();
            break;
        case 'reports':
            loadReportsPage();
            break;
        case 'settings':
            loadSettingsPage();
            break;
    }
}

function handleQuickAction(action) {
    switch (action) {
        case 'new-booking':
            alert('Yangi bron qo\'shish funksiyasi rivojlantirilmoqda');
            break;
        case 'new-route':
            showAddRouteModal();
            break;
        case 'new-bus':
            showAddBusModal();
            break;
        case 'new-user':
            showAddUserModal();
            break;
        case 'export-data':
            exportAllData();
            break;
    }
}

// DASHBOARD FUNCTIONS
async function loadDashboard() {
    showLoading(true);
    
    try {
        // Load stats
        await loadStats();
        
        // Load recent bookings
        await loadRecentBookings();
        
        // Load charts
        await loadCharts();
        
        // Update sidebar stats
        updateSidebarStats();
        
    } catch (error) {
        console.error('Error loading dashboard:', error);
        showAlert('Dashboard yuklashda xatolik', 'danger');
    } finally {
        showLoading(false);
    }
}

async function loadStats() {
    // Calculate stats from localStorage data
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const routes = JSON.parse(localStorage.getItem('routes')) || [];
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    const today = new Date().toISOString().split('T')[0];
    const todayBookings = bookings.filter(b => b.bookingDate && b.bookingDate.split('T')[0] === today);
    const activeRoutes = routes.filter(r => r.status === 'active');
    
    adminState.stats = {
        totalBookings: bookings.length,
        totalRevenue: bookings.reduce((sum, booking) => sum + (booking.totalPrice || 0), 0),
        totalRoutes: routes.length,
        totalUsers: users.length,
        todayBookings: todayBookings.length,
        todayRevenue: todayBookings.reduce((sum, booking) => sum + (booking.totalPrice || 0), 0),
        activeRoutes: activeRoutes.length,
        onlineUsers: users.filter(u => u.lastLogin).length || 5
    };
    
    // Update UI
    document.getElementById('totalBookings').textContent = adminState.stats.totalBookings.toLocaleString();
    document.getElementById('totalRevenue').textContent = adminState.stats.totalRevenue.toLocaleString() + ' UZS';
    document.getElementById('totalRoutes').textContent = adminState.stats.totalRoutes;
    document.getElementById('totalUsers').textContent = adminState.stats.totalUsers;
    
    // Calculate changes (demo data)
    const bookingChange = Math.floor(Math.random() * 20) - 5;
    const revenueChange = Math.floor(Math.random() * 25) - 5;
    const routeChange = Math.floor(Math.random() * 5) + 1;
    const userChange = Math.floor(Math.random() * 10) + 1;
    
    document.getElementById('bookingChange').textContent = 
        `${bookingChange >= 0 ? '+' : ''}${bookingChange}% o'tgan oyga nisbatan`;
    document.getElementById('revenueChange').textContent = 
        `${revenueChange >= 0 ? '+' : ''}${revenueChange}% o'tgan oyga nisbatan`;
    document.getElementById('routeChange').textContent = `+${routeChange} ta yangi`;
    document.getElementById('userChange').textContent = `+${userChange} yangi ro'yxatdan o'tgan`;
}

async function loadRecentBookings() {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const recentBookings = bookings.slice(-5).reverse();
    
    const tableBody = document.getElementById('recentBookingsTable');
    
    if (recentBookings.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center py-4">
                    <i class="fas fa-ticket-alt fa-2x text-muted mb-3"></i>
                    <p class="text-muted mb-0">Hozircha bronlar mavjud emas</p>
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = recentBookings.map(booking => `
        <tr>
            <td>
                <strong>${booking.bookingNumber || 'N' + booking.id}</strong>
            </td>
            <td>
                ${booking.passengerInfo?.firstName || ''} ${booking.passengerInfo?.lastName || ''}
                <br>
                <small class="text-muted">${booking.passengerInfo?.phone || ''}</small>
            </td>
            <td>
                ${booking.route?.departure || ''} → ${booking.route?.arrival || ''}
            </td>
            <td>
                ${new Date(booking.bookingDate || Date.now()).toLocaleDateString()}
                <br>
                <small class="text-muted">${new Date(booking.bookingDate || Date.now()).toLocaleTimeString()}</small>
            </td>
            <td>
                <strong>${(booking.totalPrice || 0).toLocaleString()} UZS</strong>
            </td>
            <td>
                <span class="badge badge-confirmed">${booking.status || 'confirmed'}</span>
            </td>
        </tr>
    `).join('');
}

async function loadCharts() {
    // Bookings chart
    const bookingsCtx = document.getElementById('bookingsChart');
    if (bookingsCtx) {
        // Demo data for last 30 days
        const labels = [];
        const data = [];
        
        for (let i = 29; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            labels.push(date.toLocaleDateString('uz-UZ', { day: '2-digit', month: 'short' }));
            
            // Demo data with some variation
            data.push(Math.floor(Math.random() * 20) + 5);
        }
        
        new Chart(bookingsCtx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Kunlik bronlar',
                    data: data,
                    borderColor: '#4361ee',
                    backgroundColor: 'rgba(67, 97, 238, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 5
                        }
                    }
                }
            }
        });
    }
    
    // Payment chart
    const paymentCtx = document.getElementById('paymentChart');
    if (paymentCtx) {
        new Chart(paymentCtx, {
            type: 'doughnut',
            data: {
                labels: ['Click', 'Payme', 'Karta', 'Naqd'],
                datasets: [{
                    data: [35, 25, 30, 10],
                    backgroundColor: [
                        '#4cc9f0',
                        '#7209b7',
                        '#4361ee',
                        '#f8961e'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}

function updateSidebarStats() {
    document.getElementById('todayBookings').textContent = adminState.stats.todayBookings;
    document.getElementById('todayRevenue').textContent = adminState.stats.todayRevenue.toLocaleString() + ' UZS';
    document.getElementById('activeRoutes').textContent = adminState.stats.activeRoutes;
    document.getElementById('onlineUsers').textContent = adminState.stats.onlineUsers;
}

function refreshDashboard() {
    loadDashboard();
}

function exportDashboard() {
    const data = {
        stats: adminState.stats,
        exportDate: new Date().toISOString(),
        generatedBy: adminState.currentUser?.username || 'admin'
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uzbus-dashboard-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showAlert('Dashboard ma\'lumotlari yuklab olindi', 'success');
}

// BOOKINGS PAGE FUNCTIONS
async function loadBookingsPage() {
    showLoading(true);
    
    try {
        const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        adminState.bookings = bookings;
        adminState.currentFilter = {};
        
        await renderBookingsTable(bookings);
        populateFilters();
        
    } catch (error) {
        console.error('Error loading bookings page:', error);
        showAlert('Bronlar yuklashda xatolik', 'danger');
    } finally {
        showLoading(false);
    }
}

async function renderBookingsTable(bookings, page = 1, pageSize = 10) {
    const tableBody = document.getElementById('bookingsTable');
    const paginationElement = document.getElementById('bookingsPagination');
    
    if (!bookings || bookings.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="9" class="text-center py-5">
                    <div class="empty-state">
                        <i class="fas fa-ticket-alt"></i>
                        <h5 class="text-muted">Bronlar topilmadi</h5>
                        <p class="text-muted">Hozircha hech qanday bron mavjud emas</p>
                    </div>
                </td>
            </tr>
        `;
        paginationElement.innerHTML = '';
        return;
    }
    
    // Calculate pagination
    const totalPages = Math.ceil(bookings.length / pageSize);
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const pageBookings = bookings.slice(startIndex, endIndex);
    
    // Render table
    tableBody.innerHTML = pageBookings.map((booking, index) => `
        <tr>
            <td>
                <strong>${booking.bookingNumber || 'N' + (startIndex + index + 1)}</strong>
                <br>
                <small class="text-muted">${new Date(booking.bookingDate || Date.now()).toLocaleDateString()}</small>
            </td>
            <td>
                <div class="d-flex align-items-center">
                    <div class="avatar me-2">
                        <i class="fas fa-user-circle"></i>
                    </div>
                    <div>
                        <div>${booking.passengerInfo?.firstName || 'Noma\'lum'} ${booking.passengerInfo?.lastName || ''}</div>
                        <small class="text-muted">${booking.passengerInfo?.email || ''}</small>
                    </div>
                </div>
            </td>
            <td>
                <div>
                    <strong>${booking.route?.departure || ''} → ${booking.route?.arrival || ''}</strong>
                    <br>
                    <small class="text-muted">${booking.route?.bus?.type || ''} - ${booking.route?.bus?.number || ''}</small>
                </div>
            </td>
            <td>
                ${new Date(booking.route?.departureTime || Date.now()).toLocaleDateString()}
                <br>
                <small class="text-muted">${new Date(booking.route?.departureTime || Date.now()).toLocaleTimeString()}</small>
            </td>
            <td>
                <span class="badge bg-primary">${booking.selectedSeats?.length || 1}</span>
                <small class="text-muted">${booking.selectedSeats?.join(', ') || '1'}</small>
            </td>
            <td>
                <strong>${(booking.totalPrice || 0).toLocaleString()} UZS</strong>
            </td>
            <td>
                <span class="badge bg-success">${booking.paymentMethod || 'naqd'}</span>
            </td>
            <td>
                <span class="badge ${getStatusClass(booking.status || 'confirmed')}">${booking.status || 'confirmed'}</span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn action-btn-view" onclick="viewBooking('${booking.bookingNumber || startIndex + index + 1}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn action-btn-edit" onclick="editBooking('${booking.bookingNumber || startIndex + index + 1}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn action-btn-delete" onclick="deleteBooking('${booking.bookingNumber || startIndex + index + 1}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    
    // Render pagination
    if (totalPages > 1) {
        let paginationHTML = '';
        
        // Previous button
        paginationHTML += `
            <li class="page-item ${page === 1 ? 'disabled' : ''}">
                <a class="page-link" href="#" onclick="changeBookingsPage(${page - 1})">
                    <i class="fas fa-chevron-left"></i>
                </a>
            </li>
        `;
        
        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || (i >= page - 2 && i <= page + 2)) {
                paginationHTML += `
                    <li class="page-item ${i === page ? 'active' : ''}">
                        <a class="page-link" href="#" onclick="changeBookingsPage(${i})">${i}</a>
                    </li>
                `;
            } else if (i === page - 3 || i === page + 3) {
                paginationHTML += '<li class="page-item disabled"><span class="page-link">...</span></li>';
            }
        }
        
        // Next button
        paginationHTML += `
            <li class="page-item ${page === totalPages ? 'disabled' : ''}">
                <a class="page-link" href="#" onclick="changeBookingsPage(${page + 1})">
                    <i class="fas fa-chevron-right"></i>
                </a>
            </li>
        `;
        
        paginationElement.innerHTML = paginationHTML;
    } else {
        paginationElement.innerHTML = '';
    }
}

function getStatusClass(status) {
    const classes = {
        'confirmed': 'badge-confirmed',
        'pending': 'badge-pending',
        'cancelled': 'badge-cancelled',
        'completed': 'badge-active'
    };
    return classes[status] || 'badge-secondary';
}

function populateFilters() {
    // Populate status filter
    const statusFilter = document.getElementById('filterStatus');
    if (statusFilter) {
        // Already populated in HTML
    }
    
    // Set today's date as default
    const dateFilter = document.getElementById('filterDate');
    if (dateFilter) {
        dateFilter.value = new Date().toISOString().split('T')[0];
    }
}

function filterBookings() {
    const status = document.getElementById('filterStatus').value;
    const date = document.getElementById('filterDate').value;
    const search = document.getElementById('filterSearch').value.toLowerCase();
    
    let filteredBookings = adminState.bookings;
    
    if (status) {
        filteredBookings = filteredBookings.filter(b => b.status === status);
    }
    
    if (date) {
        filteredBookings = filteredBookings.filter(b => {
            const bookingDate = b.bookingDate ? b.bookingDate.split('T')[0] : '';
            const routeDate = b.route?.departureTime ? b.route.departureTime.split('T')[0] : '';
            return bookingDate === date || routeDate === date;
        });
    }
    
    if (search) {
        filteredBookings = filteredBookings.filter(b => {
            const fullName = `${b.passengerInfo?.firstName || ''} ${b.passengerInfo?.lastName || ''}`.toLowerCase();
            const email = b.passengerInfo?.email?.toLowerCase() || '';
            const phone = b.passengerInfo?.phone || '';
            const bookingNumber = b.bookingNumber?.toLowerCase() || '';
            
            return fullName.includes(search) || 
                   email.includes(search) || 
                   phone.includes(search) ||
                   bookingNumber.includes(search);
        });
    }
    
    adminState.currentFilter.filteredBookings = filteredBookings;
    renderBookingsTable(filteredBookings, 1);
}

function changeBookingsPage(page) {
    const filteredBookings = adminState.currentFilter.filteredBookings || adminState.bookings;
    renderBookingsTable(filteredBookings, page);
}

function viewBooking(bookingId) {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const booking = bookings.find(b => b.bookingNumber === bookingId) || 
                   bookings.find(b => b.id === parseInt(bookingId)) ||
                   bookings[0];
    
    if (!booking) {
        showAlert('Bron topilmadi', 'danger');
        return;
    }
    
    const modalContent = document.getElementById('bookingDetailsContent');
    
    modalContent.innerHTML = `
        <div class="booking-details">
            <div class="row mb-4">
                <div class="col-md-6">
                    <h6 class="text-muted">Bron ma'lumotlari</h6>
                    <p><strong>Bron raqami:</strong> ${booking.bookingNumber || 'N/A'}</p>
                    <p><strong>Sana:</strong> ${new Date(booking.bookingDate || Date.now()).toLocaleString()}</p>
                    <p><strong>Holati:</strong> <span class="badge ${getStatusClass(booking.status || 'confirmed')}">${booking.status || 'confirmed'}</span></p>
                </div>
                <div class="col-md-6">
                    <h6 class="text-muted">To'lov ma'lumotlari</h6>
                    <p><strong>Usul:</strong> ${booking.paymentMethod || 'naqd'}</p>
                    <p><strong>Jami:</strong> ${(booking.totalPrice || 0).toLocaleString()} UZS</p>
                    <p><strong>To'lov holati:</strong> <span class="badge bg-success">To'langan</span></p>
                </div>
            </div>
            
            <div class="row mb-4">
                <div class="col-12">
                    <h6 class="text-muted">Marshrut ma'lumotlari</h6>
                    <div class="card">
                        <div class="card-body">
                            <div class="row">
                                <div class="col-md-6">
                                    <p><strong>Jo'nash:</strong> ${booking.route?.departure || 'N/A'}</p>
                                    <p><strong>Sana:</strong> ${new Date(booking.route?.departureTime || Date.now()).toLocaleDateString()}</p>
                                    <p><strong>Vaqt:</strong> ${new Date(booking.route?.departureTime || Date.now()).toLocaleTimeString()}</p>
                                </div>
                                <div class="col-md-6">
                                    <p><strong>Kelish:</strong> ${booking.route?.arrival || 'N/A'}</p>
                                    <p><strong>Sana:</strong> ${new Date(booking.route?.arrivalTime || Date.now()).toLocaleDateString()}</p>
                                    <p><strong>Vaqt:</strong> ${new Date(booking.route?.arrivalTime || Date.now()).toLocaleTimeString()}</p>
                                </div>
                            </div>
                            <hr>
                            <p><strong>Avtobus:</strong> ${booking.route?.bus?.type || ''} - ${booking.route?.bus?.number || ''}</p>
                            <p><strong>Imkoniyatlar:</strong> ${booking.route?.bus?.amenities?.join(', ') || ''}</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="row">
                <div class="col-12">
                    <h6 class="text-muted">Yo'lovchi ma'lumotlari</h6>
                    <div class="card">
                        <div class="card-body">
                            <p><strong>Ism:</strong> ${booking.passengerInfo?.firstName || ''} ${booking.passengerInfo?.lastName || ''}</p>
                            <p><strong>Telefon:</strong> ${booking.passengerInfo?.phone || ''}</p>
                            <p><strong>Email:</strong> ${booking.passengerInfo?.email || ''}</p>
                            ${booking.passengerInfo?.passport ? `<p><strong>Pasport:</strong> ${booking.passengerInfo.passport}</p>` : ''}
                            ${booking.passengerInfo?.notes ? `<p><strong>Eslatmalar:</strong> ${booking.passengerInfo.notes}</p>` : ''}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    const modal = new bootstrap.Modal(document.getElementById('bookingDetailsModal'));
    modal.show();
}

function editBooking(bookingId) {
    adminState.currentEditId = bookingId;
    adminState.currentEditType = 'booking';
    
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const booking = bookings.find(b => b.bookingNumber === bookingId) || 
                   bookings.find(b => b.id === parseInt(bookingId));
    
    if (!booking) {
        showAlert('Bron topilmadi', 'danger');
        return;
    }
    
    const modalContent = document.getElementById('editModalContent');
    const modalTitle = document.getElementById('editModalTitle');
    const saveBtn = document.getElementById('saveEditBtn');
    
    modalTitle.textContent = 'Bronni tahrirlash';
    
    modalContent.innerHTML = `
        <form id="editBookingForm">
            <div class="mb-3">
                <label class="form-label">Bron holati</label>
                <select class="form-select" id="editBookingStatus">
                    <option value="confirmed" ${booking.status === 'confirmed' ? 'selected' : ''}>Tasdiqlangan</option>
                    <option value="pending" ${booking.status === 'pending' ? 'selected' : ''}>Kutilmoqda</option>
                    <option value="cancelled" ${booking.status === 'cancelled' ? 'selected' : ''}>Bekor qilingan</option>
                    <option value="completed" ${booking.status === 'completed' ? 'selected' : ''}>Yakunlangan</option>
                </select>
            </div>
            <div class="mb-3">
                <label class="form-label">To'lov holati</label>
                <select class="form-select" id="editPaymentStatus">
                    <option value="paid" selected>To'langan</option>
                    <option value="pending">Kutilmoqda</option>
                    <option value="failed">Xatolik</option>
                </select>
            </div>
            <div class="mb-3">
                <label class="form-label">Jami summa (UZS)</label>
                <input type="number" class="form-control" id="editTotalPrice" value="${booking.totalPrice || 0}">
            </div>
            <div class="mb-3">
                <label class="form-label">Eslatmalar</label>
                <textarea class="form-control" id="editBookingNotes" rows="3">${booking.passengerInfo?.notes || ''}</textarea>
            </div>
        </form>
    `;
    
    saveBtn.onclick = saveBookingEdit;
    
    const modal = new bootstrap.Modal(document.getElementById('editModal'));
    modal.show();
}

function saveBookingEdit() {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const bookingIndex = bookings.findIndex(b => 
        b.bookingNumber === adminState.currentEditId || 
        b.id === parseInt(adminState.currentEditId)
    );
    
    if (bookingIndex === -1) {
        showAlert('Bron topilmadi', 'danger');
        return;
    }
    
    const status = document.getElementById('editBookingStatus').value;
    const totalPrice = parseFloat(document.getElementById('editTotalPrice').value);
    const notes = document.getElementById('editBookingNotes').value;
    
    bookings[bookingIndex].status = status;
    bookings[bookingIndex].totalPrice = totalPrice;
    
    if (!bookings[bookingIndex].passengerInfo) {
        bookings[bookingIndex].passengerInfo = {};
    }
    bookings[bookingIndex].passengerInfo.notes = notes;
    
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    // Refresh the page
    loadBookingsPage();
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('editModal'));
    modal.hide();
    
    showAlert('Bron muvaffaqiyatli yangilandi', 'success');
}

function deleteBooking(bookingId) {
    adminState.currentEditId = bookingId;
    adminState.currentEditType = 'booking';
    
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const booking = bookings.find(b => 
        b.bookingNumber === bookingId || 
        b.id === parseInt(bookingId)
    );
    
    if (!booking) {
        showAlert('Bron topilmadi', 'danger');
        return;
    }
    
    const message = `Haqiqatan ham "${booking.bookingNumber || 'bu bronni'}" o'chirmoqchimisiz?`;
    document.getElementById('deleteMessage').textContent = message;
    
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
}

function confirmDelete() {
    switch (adminState.currentEditType) {
        case 'booking':
            deleteBookingConfirm();
            break;
        case 'route':
            deleteRouteConfirm();
            break;
        case 'bus':
            deleteBusConfirm();
            break;
        case 'user':
            deleteUserConfirm();
            break;
        case 'city':
            deleteCityConfirm();
            break;
    }
}

function deleteBookingConfirm() {
    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    bookings = bookings.filter(b => 
        b.bookingNumber !== adminState.currentEditId && 
        b.id !== parseInt(adminState.currentEditId)
    );
    
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    // Refresh current page
    if (adminState.currentPage === 'bookings') {
        loadBookingsPage();
    } else {
        loadRecentBookings();
    }
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
    modal.hide();
    
    showAlert('Bron muvaffaqiyatli o\'chirildi', 'success');
}

function printBookings() {
    window.print();
}

function exportBookings() {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    
    // Create CSV content
    const headers = ['Bron raqami', 'Yo\'lovchi', 'Telefon', 'Email', 'Marshrut', 'Sana', 'O\'rindiqlar', 'Jami', 'Holati'];
    
    const rows = bookings.map(booking => [
        booking.bookingNumber || 'N/A',
        `${booking.passengerInfo?.firstName || ''} ${booking.passengerInfo?.lastName || ''}`,
        booking.passengerInfo?.phone || '',
        booking.passengerInfo?.email || '',
        `${booking.route?.departure || ''} → ${booking.route?.arrival || ''}`,
        new Date(booking.bookingDate || Date.now()).toLocaleDateString(),
        booking.selectedSeats?.join(', ') || '1',
        booking.totalPrice || 0,
        booking.status || 'confirmed'
    ]);
    
    const csvContent = [headers, ...rows]
        .map(row => row.map(cell => `"${cell}"`).join(','))
        .join('\n');
    
    // Download CSV
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uzbus-bookings-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showAlert('Bronlar ma\'lumotlari yuklab olindi', 'success');
}

// ROUTES PAGE FUNCTIONS
async function loadRoutesPage() {
    showLoading(true);
    
    try {
        const routes = JSON.parse(localStorage.getItem('routes')) || [];
        adminState.routes = routes;
        
        await renderRoutesTable(routes);
        populateRouteFilters();
        
    } catch (error) {
        console.error('Error loading routes page:', error);
        showAlert('Marshrutlar yuklashda xatolik', 'danger');
    } finally {
        showLoading(false);
    }
}

async function renderRoutesTable(routes) {
    const tableBody = document.getElementById('routesTable');
    
    if (!routes || routes.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center py-5">
                    <div class="empty-state">
                        <i class="fas fa-route"></i>
                        <h5 class="text-muted">Marshrutlar topilmadi</h5>
                        <p class="text-muted">Hozircha hech qanday marshrut mavjud emas</p>
                        <button class="btn btn-primary mt-2" onclick="showAddRouteModal()">
                            <i class="fas fa-plus"></i> Birinchi marshrutni qo'shing
                        </button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = routes.map(route => `
        <tr>
            <td>
                <strong>${route.departure} → ${route.arrival}</strong>
                <br>
                <small class="text-muted">${route.busType || ''}</small>
            </td>
            <td>
                ${route.bus || ''}
                <br>
                <small class="text-muted">${route.totalSeats || 0} o'rindiq</small>
            </td>
            <td>
                ${new Date(route.departureTime).toLocaleDateString()}
                <br>
                <small class="text-muted">${new Date(route.departureTime).toLocaleTimeString()}</small>
            </td>
            <td>
                <span class="badge bg-info">${route.duration || 0} soat</span>
            </td>
            <td>
                <strong>${(route.price || 0).toLocaleString()} UZS</strong>
            </td>
            <td>
                <div class="progress" style="height: 10px;">
                    <div class="progress-bar ${route.availableSeats < 10 ? 'bg-danger' : 'bg-success'}" 
                         style="width: ${((route.totalSeats - route.availableSeats) / route.totalSeats * 100)}%">
                    </div>
                </div>
                <small>${route.availableSeats || 0} / ${route.totalSeats || 0}</small>
            </td>
            <td>
                <span class="badge ${route.status === 'active' ? 'badge-active' : 'badge-inactive'}">
                    ${route.status === 'active' ? 'Faol' : 'Faol emas'}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn action-btn-view" onclick="viewRoute(${route.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn action-btn-edit" onclick="editRoute(${route.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn action-btn-delete" onclick="deleteRoute(${route.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function populateRouteFilters() {
    const departureFilter = document.getElementById('filterRouteDeparture');
    const arrivalFilter = document.getElementById('filterRouteArrival');
    
    if (departureFilter && arrivalFilter) {
        // Clear existing options except first
        while (departureFilter.options.length > 1) departureFilter.remove(1);
        while (arrivalFilter.options.length > 1) arrivalFilter.remove(1);
        
        // Get unique cities from routes
        const cities = [...new Set(adminState.routes.flatMap(r => [r.departure, r.arrival]))];
        
        cities.forEach(city => {
            const option1 = document.createElement('option');
            option1.value = city;
            option1.textContent = city;
            
            const option2 = option1.cloneNode(true);
            
            departureFilter.appendChild(option1);
            arrivalFilter.appendChild(option2);
        });
    }
}

function filterRoutes() {
    const departure = document.getElementById('filterRouteDeparture').value;
    const arrival = document.getElementById('filterRouteArrival').value;
    const status = document.getElementById('filterRouteStatus').value;
    
    let filteredRoutes = adminState.routes;
    
    if (departure) {
        filteredRoutes = filteredRoutes.filter(r => r.departure === departure);
    }
    
    if (arrival) {
        filteredRoutes = filteredRoutes.filter(r => r.arrival === arrival);
    }
    
    if (status) {
        filteredRoutes = filteredRoutes.filter(r => r.status === status);
    }
    
    renderRoutesTable(filteredRoutes);
}

function showAddRouteModal() {
    // Populate cities dropdown
    const departureSelect = document.getElementById('routeDeparture');
    const arrivalSelect = document.getElementById('routeArrival');
    const busSelect = document.getElementById('routeBus');
    
    if (departureSelect && arrivalSelect) {
        // Clear existing options except first
        while (departureSelect.options.length > 1) departureSelect.remove(1);
        while (arrivalSelect.options.length > 1) arrivalFilter.remove(1);
        
        adminState.cities.forEach(city => {
            const option1 = document.createElement('option');
            option1.value = city.name;
            option1.textContent = `${city.name} (${city.region})`;
            
            const option2 = option1.cloneNode(true);
            
            departureSelect.appendChild(option1);
            arrivalSelect.appendChild(option2);
        });
    }
    
    // Populate buses dropdown
    if (busSelect) {
        while (busSelect.options.length > 1) busSelect.remove(1);
        
        adminState.buses.forEach(bus => {
            const option = document.createElement('option');
            option.value = bus.number;
            option.textContent = `${bus.number} - ${bus.type} (${bus.seats} o'rindiq)`;
            busSelect.appendChild(option);
        });
    }
    
    // Set default departure time (tomorrow 08:00)
    const departureTime = document.getElementById('routeDepartureTime');
    const arrivalTime = document.getElementById('routeArrivalTime');
    
    if (departureTime && arrivalTime) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(8, 0, 0, 0);
        
        departureTime.value = tomorrow.toISOString().slice(0, 16);
        
        const arrival = new Date(tomorrow);
        arrival.setHours(12, 0, 0, 0);
        arrivalTime.value = arrival.toISOString().slice(0, 16);
    }
    
    const modal = new bootstrap.Modal(document.getElementById('addRouteModal'));
    modal.show();
}

function saveNewRoute() {
    const departure = document.getElementById('routeDeparture').value;
    const arrival = document.getElementById('routeArrival').value;
    const departureTime = document.getElementById('routeDepartureTime').value;
    const arrivalTime = document.getElementById('routeArrivalTime').value;
    const busNumber = document.getElementById('routeBus').value;
    const price = parseFloat(document.getElementById('routePrice').value);
    const seats = parseInt(document.getElementById('routeSeats').value);
    const isActive = document.getElementById('routeActive').checked;
    
    if (!departure || !arrival || !departureTime || !arrivalTime || !busNumber || !price || !seats) {
        showAlert('Iltimos, barcha maydonlarni to\'ldiring', 'warning');
        return;
    }
    
    const bus = adminState.buses.find(b => b.number === busNumber);
    if (!bus) {
        showAlert('Avtobus topilmadi', 'danger');
        return;
    }
    
    // Calculate duration
    const start = new Date(departureTime);
    const end = new Date(arrivalTime);
    const duration = Math.round((end - start) / (1000 * 60 * 60)); // hours
    
    const newRoute = {
        id: Date.now(),
        departure,
        arrival,
        departureTime,
        arrivalTime,
        duration,
        price,
        bus: busNumber,
        busType: bus.type,
        availableSeats: seats,
        totalSeats: seats,
        status: isActive ? 'active' : 'inactive',
        createdAt: new Date().toISOString()
    };
    
    // Save to localStorage
    const routes = JSON.parse(localStorage.getItem('routes')) || [];
    routes.push(newRoute);
    localStorage.setItem('routes', JSON.stringify(routes));
    
    // Update state
    adminState.routes = routes;
    
    // Refresh table
    renderRoutesTable(routes);
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addRouteModal'));
    modal.hide();
    
    showAlert('Yangi marshrut muvaffaqiyatli qo\'shildi', 'success');
}

function viewRoute(routeId) {
    const routes = JSON.parse(localStorage.getItem('routes')) || [];
    const route = routes.find(r => r.id === routeId);
    
    if (!route) {
        showAlert('Marshrut topilmadi', 'danger');
        return;
    }
    
    alert(`Marshrut ma'lumotlari:\n\n${route.departure} → ${route.arrival}\nVaqt: ${new Date(route.departureTime).toLocaleString()}\nNarx: ${route.price.toLocaleString()} UZS\nO'rindiqlar: ${route.availableSeats}/${route.totalSeats}\nHolati: ${route.status}`);
}

function editRoute(routeId) {
    adminState.currentEditId = routeId;
    adminState.currentEditType = 'route';
    
    const routes = JSON.parse(localStorage.getItem('routes')) || [];
    const route = routes.find(r => r.id === routeId);
    
    if (!route) {
        showAlert('Marshrut topilmadi', 'danger');
        return;
    }
    
    const modalContent = document.getElementById('editModalContent');
    const modalTitle = document.getElementById('editModalTitle');
    const saveBtn = document.getElementById('saveEditBtn');
    
    modalTitle.textContent = 'Marshrutni tahrirlash';
    
    modalContent.innerHTML = `
        <form id="editRouteForm">
            <div class="mb-3">
                <label class="form-label">Narx (UZS)</label>
                <input type="number" class="form-control" id="editRoutePrice" value="${route.price}" min="0">
            </div>
            <div class="mb-3">
                <label class="form-label">Mavjud o'rindiqlar</label>
                <input type="number" class="form-control" id="editRouteSeats" value="${route.availableSeats}" min="0" max="${route.totalSeats}">
            </div>
            <div class="mb-3">
                <label class="form-label">Holati</label>
                <select class="form-select" id="editRouteStatus">
                    <option value="active" ${route.status === 'active' ? 'selected' : ''}>Faol</option>
                    <option value="inactive" ${route.status === 'inactive' ? 'selected' : ''}>Faol emas</option>
                </select>
            </div>
        </form>
    `;
    
    saveBtn.onclick = saveRouteEdit;
    
    const modal = new bootstrap.Modal(document.getElementById('editModal'));
    modal.show();
}

function saveRouteEdit() {
    const routes = JSON.parse(localStorage.getItem('routes')) || [];
    const routeIndex = routes.findIndex(r => r.id === adminState.currentEditId);
    
    if (routeIndex === -1) {
        showAlert('Marshrut topilmadi', 'danger');
        return;
    }
    
    const price = parseFloat(document.getElementById('editRoutePrice').value);
    const seats = parseInt(document.getElementById('editRouteSeats').value);
    const status = document.getElementById('editRouteStatus').value;
    
    routes[routeIndex].price = price;
    routes[routeIndex].availableSeats = seats;
    routes[routeIndex].status = status;
    
    localStorage.setItem('routes', JSON.stringify(routes));
    
    // Refresh the page
    loadRoutesPage();
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('editModal'));
    modal.hide();
    
    showAlert('Marshrut muvaffaqiyatli yangilandi', 'success');
}

function deleteRoute(routeId) {
    adminState.currentEditId = routeId;
    adminState.currentEditType = 'route';
    
    const routes = JSON.parse(localStorage.getItem('routes')) || [];
    const route = routes.find(r => r.id === routeId);
    
    if (!route) {
        showAlert('Marshrut topilmadi', 'danger');
        return;
    }
    
    const message = `Haqiqatan ham "${route.departure} → ${route.arrival}" marshrutini o'chirmoqchimisiz?`;
    document.getElementById('deleteMessage').textContent = message;
    
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
}

function deleteRouteConfirm() {
    let routes = JSON.parse(localStorage.getItem('routes')) || [];
    routes = routes.filter(r => r.id !== adminState.currentEditId);
    
    localStorage.setItem('routes', JSON.stringify(routes));
    adminState.routes = routes;
    
    renderRoutesTable(routes);
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
    modal.hide();
    
    showAlert('Marshrut muvaffaqiyatli o\'chirildi', 'success');
}

// BUSES PAGE FUNCTIONS
async function loadBusesPage() {
    showLoading(true);
    
    try {
        const buses = JSON.parse(localStorage.getItem('buses')) || [];
        adminState.buses = buses;
        
        await renderBusesTable(buses);
        
    } catch (error) {
        console.error('Error loading buses page:', error);
        showAlert('Avtobuslar yuklashda xatolik', 'danger');
    } finally {
        showLoading(false);
    }
}

async function renderBusesTable(buses) {
    const tableBody = document.getElementById('busesTable');
    
    if (!buses || buses.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center py-5">
                    <div class="empty-state">
                        <i class="fas fa-bus"></i>
                        <h5 class="text-muted">Avtobuslar topilmadi</h5>
                        <p class="text-muted">Hozircha hech qanday avtobus mavjud emas</p>
                        <button class="btn btn-primary mt-2" onclick="showAddBusModal()">
                            <i class="fas fa-plus"></i> Birinchi avtobusni qo'shing
                        </button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = buses.map(bus => `
        <tr>
            <td>
                <strong>${bus.number}</strong>
                <br>
                <small class="text-muted">ID: ${bus.id}</small>
            </td>
            <td>
                <span class="badge ${getBusTypeClass(bus.type)}">${bus.type}</span>
            </td>
            <td>
                ${bus.seats} ta
            </td>
            <td>
                <small>${bus.amenities || 'Qulayliklar yo\'q'}</small>
            </td>
            <td>
                ${bus.driver || 'Belgilanmagan'}
            </td>
            <td>
                ${bus.driverPhone || '-'}
            </td>
            <td>
                <span class="badge ${bus.status === 'active' ? 'badge-active' : 'badge-inactive'}">
                    ${bus.status === 'active' ? 'Faol' : 'Faol emas'}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn action-btn-edit" onclick="editBus(${bus.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn action-btn-delete" onclick="deleteBus(${bus.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function getBusTypeClass(type) {
    const classes = {
        'Luxury': 'bg-primary',
        'VIP': 'bg-success',
        'Standard': 'bg-secondary',
        'Express': 'bg-warning',
        'Comfort': 'bg-info'
    };
    return classes[type] || 'bg-secondary';
}

function showAddBusModal() {
    const modal = new bootstrap.Modal(document.getElementById('addBusModal'));
    modal.show();
}

function saveNewBus() {
    const number = document.getElementById('busNumber').value;
    const type = document.getElementById('busType').value;
    const seats = parseInt(document.getElementById('busSeats').value);
    const amenities = document.getElementById('busAmenities').value;
    const driver = document.getElementById('busDriver').value;
    const driverPhone = document.getElementById('busDriverPhone').value;
    
    if (!number || !type || !seats) {
        showAlert('Iltimos, barcha zarur maydonlarni to\'ldiring', 'warning');
        return;
    }
    
    const newBus = {
        id: Date.now(),
        number,
        type,
        seats,
        amenities,
        driver,
        driverPhone,
        status: 'active',
        createdAt: new Date().toISOString()
    };
    
    // Save to localStorage
    const buses = JSON.parse(localStorage.getItem('buses')) || [];
    buses.push(newBus);
    localStorage.setItem('buses', JSON.stringify(buses));
    
    // Update state
    adminState.buses = buses;
    
    // Refresh table
    renderBusesTable(buses);
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('addBusModal'));
    modal.hide();
    
    showAlert('Yangi avtobus muvaffaqiyatli qo\'shildi', 'success');
}

function editBus(busId) {
    adminState.currentEditId = busId;
    adminState.currentEditType = 'bus';
    
    const buses = JSON.parse(localStorage.getItem('buses')) || [];
    const bus = buses.find(b => b.id === busId);
    
    if (!bus) {
        showAlert('Avtobus topilmadi', 'danger');
        return;
    }
    
    const modalContent = document.getElementById('editModalContent');
    const modalTitle = document.getElementById('editModalTitle');
    const saveBtn = document.getElementById('saveEditBtn');
    
    modalTitle.textContent = 'Avtobusni tahrirlash';
    
    modalContent.innerHTML = `
        <form id="editBusForm">
            <div class="mb-3">
                <label class="form-label">Avtobus turi</label>
                <select class="form-select" id="editBusType">
                    <option value="Standard" ${bus.type === 'Standard' ? 'selected' : ''}>Standard</option>
                    <option value="Comfort" ${bus.type === 'Comfort' ? 'selected' : ''}>Comfort</option>
                    <option value="Luxury" ${bus.type === 'Luxury' ? 'selected' : ''}>Luxury</option>
                    <option value="VIP" ${bus.type === 'VIP' ? 'selected' : ''}>VIP</option>
                    <option value="Express" ${bus.type === 'Express' ? 'selected' : ''}>Express</option>
                </select>
            </div>
            <div class="mb-3">
                <label class="form-label">Haydovchi ismi</label>
                <input type="text" class="form-control" id="editBusDriver" value="${bus.driver || ''}">
            </div>
            <div class="mb-3">
                <label class="form-label">Haydovchi telefoni</label>
                <input type="tel" class="form-control" id="editBusDriverPhone" value="${bus.driverPhone || ''}">
            </div>
            <div class="mb-3">
                <label class="form-label">Holati</label>
                <select class="form-select" id="editBusStatus">
                    <option value="active" ${bus.status === 'active' ? 'selected' : ''}>Faol</option>
                    <option value="inactive" ${bus.status === 'inactive' ? 'selected' : ''}>Faol emas</option>
                    <option value="maintenance" ${bus.status === 'maintenance' ? 'selected' : ''}>Ta'mirlanmoqda</option>
                </select>
            </div>
        </form>
    `;
    
    saveBtn.onclick = saveBusEdit;
    
    const modal = new bootstrap.Modal(document.getElementById('editModal'));
    modal.show();
}

function saveBusEdit() {
    const buses = JSON.parse(localStorage.getItem('buses')) || [];
    const busIndex = buses.findIndex(b => b.id === adminState.currentEditId);
    
    if (busIndex === -1) {
        showAlert('Avtobus topilmadi', 'danger');
        return;
    }
    
    const type = document.getElementById('editBusType').value;
    const driver = document.getElementById('editBusDriver').value;
    const driverPhone = document.getElementById('editBusDriverPhone').value;
    const status = document.getElementById('editBusStatus').value;
    
    buses[busIndex].type = type;
    buses[busIndex].driver = driver;
    buses[busIndex].driverPhone = driverPhone;
    buses[busIndex].status = status;
    
    localStorage.setItem('buses', JSON.stringify(buses));
    adminState.buses = buses;
    
    renderBusesTable(buses);
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('editModal'));
    modal.hide();
    
    showAlert('Avtobus muvaffaqiyatli yangilandi', 'success');
}

function deleteBus(busId) {
    adminState.currentEditId = busId;
    adminState.currentEditType = 'bus';
    
    const buses = JSON.parse(localStorage.getItem('buses')) || [];
    const bus = buses.find(b => b.id === busId);
    
    if (!bus) {
        showAlert('Avtobus topilmadi', 'danger');
        return;
    }
    
    const message = `Haqiqatan ham "${bus.number}" avtobusini o'chirmoqchimisiz?`;
    document.getElementById('deleteMessage').textContent = message;
    
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
}

function deleteBusConfirm() {
    let buses = JSON.parse(localStorage.getItem('buses')) || [];
    buses = buses.filter(b => b.id !== adminState.currentEditId);
    
    localStorage.setItem('buses', JSON.stringify(buses));
    adminState.buses = buses;
    
    renderBusesTable(buses);
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
    modal.hide();
    
    showAlert('Avtobus muvaffaqiyatli o\'chirildi', 'success');
}

// USERS PAGE FUNCTIONS
async function loadUsersPage() {
    showLoading(true);
    
    try {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        adminState.users = users;
        
        await renderUsersTable(users);
        
    } catch (error) {
        console.error('Error loading users page:', error);
        showAlert('Foydalanuvchilar yuklashda xatolik', 'danger');
    } finally {
        showLoading(false);
    }
}

async function renderUsersTable(users) {
    const tableBody = document.getElementById('usersTable');
    
    if (!users || users.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center py-5">
                    <div class="empty-state">
                        <i class="fas fa-users"></i>
                        <h5 class="text-muted">Foydalanuvchilar topilmadi</h5>
                        <p class="text-muted">Hozircha hech qanday foydalanuvchi mavjud emas</p>
                        <button class="btn btn-primary mt-2" onclick="showAddUserModal()">
                            <i class="fas fa-plus"></i> Birinchi foydalanuvchini qo'shing
                        </button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = users.map(user => {
        const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        const userBookings = bookings.filter(b => b.userId === user.id || b.passengerInfo?.email === user.email);
        
        return `
            <tr>
                <td>
                    <div class="d-flex align-items-center">
                        <div class="avatar me-2">
                            <i class="fas fa-user-circle"></i>
                        </div>
                        <div>
                            <div>${user.firstName || ''} ${user.lastName || ''}</div>
                            <small class="text-muted">@${user.username || ''}</small>
                        </div>
                    </div>
                </td>
                <td>
                    ${user.email || ''}
                </td>
                <td>
                    ${user.phone || '-'}
                </td>
                <td>
                    <span class="badge ${getRoleClass(user.role)}">${user.role || 'user'}</span>
                </td>
                <td>
                    ${user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </td>
                <td>
                    <span class="badge bg-info">${userBookings.length}</span>
                </td>
                <td>
                    <span class="badge bg-success">Faol</span>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn action-btn-edit" onclick="editUser(${user.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn action-btn-block" onclick="toggleUserStatus(${user.id})">
                            <i class="fas fa-ban"></i>
                        </button>
                        <button class="action-btn action-btn-delete" onclick="deleteUser(${user.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function getRoleClass(role) {
    const classes = {
        'admin': 'bg-danger',
        'user': 'bg-primary',
        'driver': 'bg-warning'
    };
    return classes[role] || 'bg-secondary';
}

function filterUsers() {
    const role = document.getElementById('filterUserRole').value;
    const search = document.getElementById('filterUserSearch').value.toLowerCase();
    
    let filteredUsers = adminState.users;
    
    if (role) {
        filteredUsers = filteredUsers.filter(u => u.role === role);
    }
    
    if (search) {
        filteredUsers = filteredUsers.filter(u => {
            const fullName = `${u.firstName || ''} ${u.lastName || ''}`.toLowerCase();
            const email = u.email?.toLowerCase() || '';
            const phone = u.phone || '';
            const username = u.username?.toLowerCase() || '';
            
            return fullName.includes(search) || 
                   email.includes(search) || 
                   phone.includes(search) ||
                   username.includes(search);
        });
    }
    
    renderUsersTable(filteredUsers);
}

function showAddUserModal() {
    const modal = new bootstrap.Modal(document.getElementById('addUserModal'));
    modal.show();
}

function saveNewUser() {
    const firstName = document.getElementById('userFirstName').value;
    const lastName = document.getElementById('userLastName').value;
    const email = document.getElementById('userEmail').value;
    const phone = document.getElementById('userPhone').value;
    const username = document.getElementById('userUsername').value;
    const password = document.getElementById('userPassword').value;
    const role = document.getElementById('userRole').value;
    
    if (!firstName || !lastName || !email || !username || !password) {
        showAlert('Iltimos, barcha zarur maydonlarni to\'ldiring', 'warning');
        return;
    }
    
    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.some(u => u.email === email)) {
        showAlert('Bu email allaqachon ro\'yxatdan o\'tgan', 'danger');
        return;
    }
    
    if (users.some(u => u.username === username)) {
        showAlert('Bu foydalanuvchi nomi allaqachon band', 'danger');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        firstName,
        lastName,
        email,
        phone: phone || '',
        username,
        password, // In real app, hash this password
        role: role || 'user',
        createdAt: new Date().toISOString(),
        isActive: true
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    adminState.users = users;
    
    renderUsersTable(users);
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('addUserModal'));
    modal.hide();
    
    showAlert('Yangi foydalanuvchi muvaffaqiyatli qo\'shildi', 'success');
}

function editUser(userId) {
    adminState.currentEditId = userId;
    adminState.currentEditType = 'user';
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.id === userId);
    
    if (!user) {
        showAlert('Foydalanuvchi topilmadi', 'danger');
        return;
    }
    
    const modalContent = document.getElementById('editModalContent');
    const modalTitle = document.getElementById('editModalTitle');
    const saveBtn = document.getElementById('saveEditBtn');
    
    modalTitle.textContent = 'Foydalanuvchini tahrirlash';
    
    modalContent.innerHTML = `
        <form id="editUserForm">
            <div class="mb-3">
                <label class="form-label">Ism</label>
                <input type="text" class="form-control" id="editUserFirstName" value="${user.firstName || ''}">
            </div>
            <div class="mb-3">
                <label class="form-label">Familiya</label>
                <input type="text" class="form-control" id="editUserLastName" value="${user.lastName || ''}">
            </div>
            <div class="mb-3">
                <label class="form-label">Telefon</label>
                <input type="tel" class="form-control" id="editUserPhone" value="${user.phone || ''}">
            </div>
            <div class="mb-3">
                <label class="form-label">Roli</label>
                <select class="form-select" id="editUserRole">
                    <option value="user" ${user.role === 'user' ? 'selected' : ''}>Foydalanuvchi</option>
                    <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Admin</option>
                    <option value="driver" ${user.role === 'driver' ? 'selected' : ''}>Haydovchi</option>
                </select>
            </div>
        </form>
    `;
    
    saveBtn.onclick = saveUserEdit;
    
    const modal = new bootstrap.Modal(document.getElementById('editModal'));
    modal.show();
}

function saveUserEdit() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === adminState.currentEditId);
    
    if (userIndex === -1) {
        showAlert('Foydalanuvchi topilmadi', 'danger');
        return;
    }
    
    const firstName = document.getElementById('editUserFirstName').value;
    const lastName = document.getElementById('editUserLastName').value;
    const phone = document.getElementById('editUserPhone').value;
    const role = document.getElementById('editUserRole').value;
    
    users[userIndex].firstName = firstName;
    users[userIndex].lastName = lastName;
    users[userIndex].phone = phone;
    users[userIndex].role = role;
    
    localStorage.setItem('users', JSON.stringify(users));
    adminState.users = users;
    
    renderUsersTable(users);
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('editModal'));
    modal.hide();
    
    showAlert('Foydalanuvchi muvaffaqiyatli yangilandi', 'success');
}

function toggleUserStatus(userId) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
        showAlert('Foydalanuvchi topilmadi', 'danger');
        return;
    }
    
    users[userIndex].isActive = !users[userIndex].isActive;
    
    localStorage.setItem('users', JSON.stringify(users));
    adminState.users = users;
    
    renderUsersTable(users);
    
    showAlert(`Foydalanuvchi ${users[userIndex].isActive ? 'faollashtirildi' : 'bloklandi'}`, 'success');
}

function deleteUser(userId) {
    adminState.currentEditId = userId;
    adminState.currentEditType = 'user';
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.id === userId);
    
    if (!user) {
        showAlert('Foydalanuvchi topilmadi', 'danger');
        return;
    }
    
    const message = `Haqiqatan ham "${user.firstName} ${user.lastName}" foydalanuvchisini o'chirmoqchimisiz?`;
    document.getElementById('deleteMessage').textContent = message;
    
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
}

function deleteUserConfirm() {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    users = users.filter(u => u.id !== adminState.currentEditId);
    
    localStorage.setItem('users', JSON.stringify(users));
    adminState.users = users;
    
    renderUsersTable(users);
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
    modal.hide();
    
    showAlert('Foydalanuvchi muvaffaqiyatli o\'chirildi', 'success');
}

// CITIES PAGE FUNCTIONS
async function loadCitiesPage() {
    showLoading(true);
    
    try {
        const cities = JSON.parse(localStorage.getItem('cities')) || [];
        adminState.cities = cities;
        
        await renderCitiesTable(cities);
        
    } catch (error) {
        console.error('Error loading cities page:', error);
        showAlert('Shaharlar yuklashda xatolik', 'danger');
    } finally {
        showLoading(false);
    }
}

async function renderCitiesTable(cities) {
    const tableBody = document.getElementById('citiesTable');
    
    if (!cities || cities.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center py-5">
                    <div class="empty-state">
                        <i class="fas fa-city"></i>
                        <h5 class="text-muted">Shaharlar topilmadi</h5>
                        <p class="text-muted">Hozircha hech qanday shahar mavjud emas</p>
                        <button class="btn btn-primary mt-2" onclick="showAddCityModal()">
                            <i class="fas fa-plus"></i> Birinchi shaharni qo'shing
                        </button>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = cities.map(city => {
        const routes = JSON.parse(localStorage.getItem('routes')) || [];
        const cityRoutes = routes.filter(r => r.departure === city.name || r.arrival === city.name);
        
        return `
            <tr>
                <td>
                    <strong>${city.name}</strong>
                </td>
                <td>
                    ${city.region}
                </td>
                <td>
                    <small>${city.description || 'Tavsif yo\'q'}</small>
                </td>
                <td>
                    <span class="badge bg-info">${cityRoutes.length}</span>
                </td>
                <td>
                    <small>${city.latitude || 'N/A'}, ${city.longitude || 'N/A'}</small>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn action-btn-edit" onclick="editCity(${city.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn action-btn-delete" onclick="deleteCity(${city.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function showAddCityModal() {
    const modal = new bootstrap.Modal(document.getElementById('addCityModal'));
    modal.show();
}

function saveNewCity() {
    const name = document.getElementById('cityName').value;
    const region = document.getElementById('cityRegion').value;
    const description = document.getElementById('cityDescription').value;
    const latitude = document.getElementById('cityLatitude').value;
    const longitude = document.getElementById('cityLongitude').value;
    
    if (!name || !region) {
        showAlert('Iltimos, shahar nomi va viloyatni kiriting', 'warning');
        return;
    }
    
    const newCity = {
        id: Date.now(),
        name,
        region,
        description: description || '',
        latitude: latitude || null,
        longitude: longitude || null
    };
    
    const cities = JSON.parse(localStorage.getItem('cities')) || [];
    cities.push(newCity);
    localStorage.setItem('cities', JSON.stringify(cities));
    
    adminState.cities = cities;
    
    renderCitiesTable(cities);
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('addCityModal'));
    modal.hide();
    
    showAlert('Yangi shahar muvaffaqiyatli qo\'shildi', 'success');
}

function editCity(cityId) {
    adminState.currentEditId = cityId;
    adminState.currentEditType = 'city';
    
    const cities = JSON.parse(localStorage.getItem('cities')) || [];
    const city = cities.find(c => c.id === cityId);
    
    if (!city) {
        showAlert('Shahar topilmadi', 'danger');
        return;
    }
    
    const modalContent = document.getElementById('editModalContent');
    const modalTitle = document.getElementById('editModalTitle');
    const saveBtn = document.getElementById('saveEditBtn');
    
    modalTitle.textContent = 'Shaharni tahrirlash';
    
    modalContent.innerHTML = `
        <form id="editCityForm">
            <div class="mb-3">
                <label class="form-label">Shahar nomi</label>
                <input type="text" class="form-control" id="editCityName" value="${city.name}">
            </div>
            <div class="mb-3">
                <label class="form-label">Viloyat</label>
                <input type="text" class="form-control" id="editCityRegion" value="${city.region}">
            </div>
            <div class="mb-3">
                <label class="form-label">Tavsif</label>
                <textarea class="form-control" id="editCityDescription" rows="3">${city.description || ''}</textarea>
            </div>
        </form>
    `;
    
    saveBtn.onclick = saveCityEdit;
    
    const modal = new bootstrap.Modal(document.getElementById('editModal'));
    modal.show();
}

function saveCityEdit() {
    const cities = JSON.parse(localStorage.getItem('cities')) || [];
    const cityIndex = cities.findIndex(c => c.id === adminState.currentEditId);
    
    if (cityIndex === -1) {
        showAlert('Shahar topilmadi', 'danger');
        return;
    }
    
    const name = document.getElementById('editCityName').value;
    const region = document.getElementById('editCityRegion').value;
    const description = document.getElementById('editCityDescription').value;
    
    cities[cityIndex].name = name;
    cities[cityIndex].region = region;
    cities[cityIndex].description = description;
    
    localStorage.setItem('cities', JSON.stringify(cities));
    adminState.cities = cities;
    
    renderCitiesTable(cities);
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('editModal'));
    modal.hide();
    
    showAlert('Shahar muvaffaqiyatli yangilandi', 'success');
}

function deleteCity(cityId) {
    adminState.currentEditId = cityId;
    adminState.currentEditType = 'city';
    
    const cities = JSON.parse(localStorage.getItem('cities')) || [];
    const city = cities.find(c => c.id === cityId);
    
    if (!city) {
        showAlert('Shahar topilmadi', 'danger');
        return;
    }
    
    const message = `Haqiqatan ham "${city.name}" shahrini o'chirmoqchimisiz?`;
    document.getElementById('deleteMessage').textContent = message;
    
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
}

function deleteCityConfirm() {
    let cities = JSON.parse(localStorage.getItem('cities')) || [];
    cities = cities.filter(c => c.id !== adminState.currentEditId);
    
    localStorage.setItem('cities', JSON.stringify(cities));
    adminState.cities = cities;
    
    renderCitiesTable(cities);
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
    modal.hide();
    
    showAlert('Shahar muvaffaqiyatli o\'chirildi', 'success');
}

// REPORTS PAGE FUNCTIONS
async function loadReportsPage() {
    showLoading(true);
    
    try {
        // Set default dates
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 30);
        
        document.getElementById('reportStartDate').value = startDate.toISOString().split('T')[0];
        document.getElementById('reportEndDate').value = endDate.toISOString().split('T')[0];
        
        // Load initial report
        await generateReport();
        
    } catch (error) {
        console.error('Error loading reports page:', error);
        showAlert('Hisobotlar yuklashda xatolik', 'danger');
    } finally {
        showLoading(false);
    }
}

async function generateReport() {
    const type = document.getElementById('reportType').value;
    const startDate = document.getElementById('reportStartDate').value;
    const endDate = document.getElementById('reportEndDate').value;
    
    if (!startDate || !endDate) {
        showAlert('Iltimos, boshlanish va tugash sanalarini kiriting', 'warning');
        return;
    }
    
    // Update report title
    document.getElementById('reportTitle').textContent = 
        `${type === 'sales' ? 'Savdo' : type === 'bookings' ? 'Bronlar' : type === 'users' ? 'Foydalanuvchilar' : 'Marshrutlar'} hisoboti (${startDate} - ${endDate})`;
    
    // Generate demo chart data
    const ctx = document.getElementById('reportChart');
    if (ctx) {
        // Demo data based on report type
        const labels = [];
        const data = [];
        
        const start = new Date(startDate);
        const end = new Date(endDate);
        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        
        for (let i = 0; i <= days; i++) {
            const date = new Date(start);
            date.setDate(start.getDate() + i);
            labels.push(date.toLocaleDateString('uz-UZ', { day: '2-digit', month: 'short' }));
            
            // Generate different data based on report type
            let value;
            switch (type) {
                case 'sales':
                    value = Math.floor(Math.random() * 5000000) + 1000000;
                    break;
                case 'bookings':
                    value = Math.floor(Math.random() * 50) + 10;
                    break;
                case 'users':
                    value = Math.floor(Math.random() * 20) + 5;
                    break;
                case 'routes':
                    value = Math.floor(Math.random() * 15) + 5;
                    break;
                default:
                    value = Math.floor(Math.random() * 100);
            }
            data.push(value);
        }
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: type === 'sales' ? 'Daromad (UZS)' : 
                           type === 'bookings' ? 'Bronlar soni' :
                           type === 'users' ? 'Yangi foydalanuvchilar' : 'Marshrutlar',
                    data: data,
                    backgroundColor: 'rgba(67, 97, 238, 0.7)',
                    borderColor: 'rgba(67, 97, 238, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Update stats
    const statsElement = document.getElementById('reportStats');
    if (statsElement) {
        const total = data.reduce((a, b) => a + b, 0);
        const average = Math.round(total / data.length);
        const max = Math.max(...data);
        const min = Math.min(...data);
        
        statsElement.innerHTML = `
            <div class="mb-3">
                <small class="text-muted">Jami</small>
                <h3>${type === 'sales' ? total.toLocaleString() + ' UZS' : total}</h3>
            </div>
            <div class="mb-3">
                <small class="text-muted">O'rtacha</small>
                <h5>${type === 'sales' ? average.toLocaleString() + ' UZS' : average}</h5>
            </div>
            <div class="mb-3">
                <small class="text-muted">Maksimal</small>
                <h5>${type === 'sales' ? max.toLocaleString() + ' UZS' : max}</h5>
            </div>
            <div class="mb-3">
                <small class="text-muted">Minimal</small>
                <h5>${type === 'sales' ? min.toLocaleString() + ' UZS' : min}</h5>
            </div>
        `;
    }
}

function generateDailyReport() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('reportStartDate').value = today;
    document.getElementById('reportEndDate').value = today;
    generateReport();
}

function generateMonthlyReport() {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);
    
    document.getElementById('reportStartDate').value = startDate.toISOString().split('T')[0];
    document.getElementById('reportEndDate').value = endDate.toISOString().split('T')[0];
    generateReport();
}

function generateYearlyReport() {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setFullYear(startDate.getFullYear() - 1);
    
    document.getElementById('reportStartDate').value = startDate.toISOString().split('T')[0];
    document.getElementById('reportEndDate').value = endDate.toISOString().split('T')[0];
    generateReport();
}

function exportReport() {
    const type = document.getElementById('reportType').value;
    const startDate = document.getElementById('reportStartDate').value;
    const endDate = document.getElementById('reportEndDate').value;
    
    const reportData = {
        type: type,
        period: `${startDate} - ${endDate}`,
        generatedAt: new Date().toISOString(),
        generatedBy: adminState.currentUser?.username || 'admin',
        stats: {
            // Demo stats
            total: Math.floor(Math.random() * 1000000) + 500000,
            average: Math.floor(Math.random() * 100000) + 50000,
            max: Math.floor(Math.random() * 2000000) + 1000000,
            min: Math.floor(Math.random() * 100000) + 50000
        }
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uzbus-report-${type}-${startDate}-${endDate}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showAlert('Hisobot yuklab olindi', 'success');
}

// SETTINGS PAGE FUNCTIONS
function loadSettingsPage() {
    // Load current settings
    const settings = {
        companyName: localStorage.getItem('companyName') || 'UzBus',
        companyEmail: localStorage.getItem('companyEmail') || 'info@uzbus.uz',
        companyPhone: localStorage.getItem('companyPhone') || '+998901234567',
        bookingTimeout: localStorage.getItem('bookingTimeout') || '30',
        maxSeatsPerBooking: localStorage.getItem('maxSeatsPerBooking') || '10',
        refundPercentage: localStorage.getItem('refundPercentage') || '80'
    };
    
    // Populate form
    Object.keys(settings).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            element.value = settings[key];
        }
    });
}

function saveSettings() {
    const settings = {
        companyName: document.getElementById('companyName').value,
        companyEmail: document.getElementById('companyEmail').value,
        companyPhone: document.getElementById('companyPhone').value,
        bookingTimeout: document.getElementById('bookingTimeout').value,
        maxSeatsPerBooking: document.getElementById('maxSeatsPerBooking').value,
        refundPercentage: document.getElementById('refundPercentage').value
    };
    
    // Save to localStorage
    Object.keys(settings).forEach(key => {
        localStorage.setItem(key, settings[key]);
    });
    
    showAlert('Sozlamalar muvaffaqiyatli saqlandi', 'success');
}

// UTILITY FUNCTIONS
function exportAllData() {
    const allData = {
        bookings: JSON.parse(localStorage.getItem('bookings')) || [],
        routes: JSON.parse(localStorage.getItem('routes')) || [],
        buses: JSON.parse(localStorage.getItem('buses')) || [],
        users: JSON.parse(localStorage.getItem('users')) || [],
        cities: JSON.parse(localStorage.getItem('cities')) || [],
        exportDate: new Date().toISOString(),
        generatedBy: adminState.currentUser?.username || 'admin'
    };
    
    const blob = new Blob([JSON.stringify(allData, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uzbus-full-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showAlert('Barcha ma\'lumotlar yuklab olindi', 'success');
}

function logout() {
    if (confirm('Admin paneldan chiqishni xohlaysizmi?')) {
        localStorage.removeItem('currentUser');
        
        // Show success message
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-success position-fixed';
        alertDiv.style.top = '20px';
        alertDiv.style.right = '20px';
        alertDiv.style.zIndex = '9999';
        alertDiv.innerHTML = 'Muvaffaqiyatli chiqdingiz! Asosiy sahifaga yo\'naltirilmoqdasiz...';
        document.body.appendChild(alertDiv);
        
        // Redirect to home page
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
}

function showLoading(show) {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = show ? 'flex' : 'none';
    }
}

function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '70px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.parentNode.removeChild(alertDiv);
        }
    }, 5000);
}

// Make functions globally available
window.navigateToPage = navigateToPage;
window.refreshDashboard = refreshDashboard;
window.exportDashboard = exportDashboard;
window.filterBookings = filterBookings;
window.changeBookingsPage = changeBookingsPage;
window.viewBooking = viewBooking;
window.editBooking = editBooking;
window.deleteBooking = deleteBooking;
window.printBookings = printBookings;
window.exportBookings = exportBookings;
window.filterRoutes = filterRoutes;
window.showAddRouteModal = showAddRouteModal;
window.saveNewRoute = saveNewRoute;
window.viewRoute = viewRoute;
window.editRoute = editRoute;
window.deleteRoute = deleteRoute;
window.showAddBusModal = showAddBusModal;
window.saveNewBus = saveNewBus;
window.editBus = editBus;
window.deleteBus = deleteBus;
window.filterUsers = filterUsers;
window.showAddUserModal = showAddUserModal;
window.saveNewUser = saveNewUser;
window.editUser = editUser;
window.toggleUserStatus = toggleUserStatus;
window.deleteUser = deleteUser;
window.showAddCityModal = showAddCityModal;
window.saveNewCity = saveNewCity;
window.editCity = editCity;
window.deleteCity = deleteCity;
window.generateReport = generateReport;
window.generateDailyReport = generateDailyReport;
window.generateMonthlyReport = generateMonthlyReport;
window.generateYearlyReport = generateYearlyReport;
window.exportReport = exportReport;
window.saveSettings = saveSettings;
window.confirmDelete = confirmDelete;
window.logout = logout;