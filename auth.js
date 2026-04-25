// auth.js - To'liq versiya

document.addEventListener('DOMContentLoaded', function() {
    initializeAuthPage();
    
    // URL parametrlarini tekshirish
    const urlParams = new URLSearchParams(window.location.search);
    const action = urlParams.get('action');
    const redirect = urlParams.get('redirect');
    
    if (action === 'register') {
        switchToRegister();
    }
    
    if (redirect) {
        localStorage.setItem('redirectAfterAuth', redirect);
    }
});

function initializeAuthPage() {
    // Form switch
    document.getElementById('switchToRegister').addEventListener('click', switchToRegister);
    document.getElementById('switchToLogin').addEventListener('click', switchToLogin);
    
    // Parol ko'rsatish
    document.getElementById('togglePassword').addEventListener('click', togglePassword);
    
    // Parol kuchini tekshirish
    document.getElementById('password').addEventListener('input', checkPasswordStrength);
    
    // Form submit
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
}

function switchToRegister(e) {
    if (e) e.preventDefault();
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
}

function switchToLogin(e) {
    if (e) e.preventDefault();
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
}

function togglePassword() {
    const passwordInput = document.getElementById('loginPassword');
    const toggleBtn = document.getElementById('togglePassword');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        passwordInput.type = 'password';
        toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

function checkPasswordStrength() {
    const password = document.getElementById('password').value;
    const strengthBar = document.getElementById('passwordStrength');
    
    let strength = 0;
    
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    
    strengthBar.style.width = strength + '%';
    
    if (strength < 50) {
        strengthBar.className = 'progress-bar bg-danger';
    } else if (strength < 75) {
        strengthBar.className = 'progress-bar bg-warning';
    } else {
        strengthBar.className = 'progress-bar bg-success';
    }
}

async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Validatsiya
    if (!email || !password) {
        showAlert('Iltimos, barcha maydonlarni to\'ldiring', 'warning');
        return;
    }
    
    // Simulate API call
    showLoading(true);
    
    try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Demo autentifikatsiya
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => 
            (u.email === email || u.phone === email) && u.password === password
        );
        
        if (!user) {
            // Admin kirish tekshiruvi
            if (email === 'admin@uzbus.uz' && password === 'admin123') {
                const adminUser = {
                    id: 1,
                    firstName: 'Admin',
                    lastName: 'User',
                    email: 'admin@uzbus.uz',
                    phone: '+998901234567',
                    username: 'admin',
                    role: 'admin',
                    createdAt: new Date().toISOString()
                };
                
                localStorage.setItem('currentUser', JSON.stringify(adminUser));
                showAlert('Admin sifatida muvaffaqiyatli kirdingiz', 'success');
                
                // Admin sahifasiga yo'naltirish
                setTimeout(() => {
                    window.location.href = 'admin.html';
                }, 1500);
                return;
            }
            
            showAlert('Noto\'g\'ri email/telefon yoki parol', 'danger');
            return;
        }
        
        // Foydalanuvchini saqlash (parolni olib tashlash)
        const { password: _, ...userWithoutPassword } = user;
        localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
        
        showAlert('Muvaffaqiyatli kirdingiz', 'success');
        redirectAfterAuth();
        
    } catch (error) {
        console.error('Login error:', error);
        showAlert('Xatolik yuz berdi, qayta urinib ko\'ring', 'danger');
    } finally {
        showLoading(false);
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const phone = '+998' + document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validatsiya
    if (!firstName || !lastName || !phone || !email || !password || !confirmPassword) {
        showAlert('Iltimos, barcha maydonlarni to\'ldiring', 'warning');
        return;
    }
    
    if (password !== confirmPassword) {
        showAlert('Parollar mos kelmadi', 'danger');
        return;
    }
    
    if (password.length < 8) {
        showAlert('Parol kamida 8 ta belgidan iborat bo\'lishi kerak', 'danger');
        return;
    }
    
    if (!document.getElementById('terms').checked) {
        showAlert('Foydalanish shartlari bilan roziligingizni bildiring', 'warning');
        return;
    }
    
    // Simulate API call
    showLoading(true);
    
    try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Foydalanuvchilarni olish
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Email/Telefon bandligini tekshirish
        if (users.some(u => u.email === email)) {
            showAlert('Bu email allaqachon ro\'yxatdan o\'tgan', 'danger');
            return;
        }
        
        if (users.some(u => u.phone === phone)) {
            showAlert('Bu telefon raqami allaqachon ro\'yxatdan o\'tgan', 'danger');
            return;
        }
        
        // Yangi foydalanuvchi
        const newUser = {
            id: Date.now(),
            firstName,
            lastName,
            phone,
            email,
            password, // Real loyihada hash qilinadi
            username: email.split('@')[0],
            role: 'user',
            createdAt: new Date().toISOString(),
            profileImage: null,
            bookings: []
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Avtomatik kirish
        const { password: _, ...userWithoutPassword } = newUser;
        localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
        
        showAlert('Muvaffaqiyatli ro\'yxatdan o\'tdingiz', 'success');
        redirectAfterAuth();
        
    } catch (error) {
        console.error('Register error:', error);
        showAlert('Xatolik yuz berdi, qayta urinib ko\'ring', 'danger');
    } finally {
        showLoading(false);
    }
}

function redirectAfterAuth() {
    const redirect = localStorage.getItem('redirectAfterAuth');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    setTimeout(() => {
        // Agar admin bo'lsa, admin panelga o'tish
        if (currentUser && currentUser.role === 'admin') {
            window.location.href = 'admin.html';
            return;
        }
        
        // Agar boshqa sahifaga yo'naltirish bo'lsa
        if (redirect) {
            localStorage.removeItem('redirectAfterAuth');
            window.location.href = redirect + '.html';
        } else {
            // Oddiy foydalanuvchi bo'lsa, asosiy sahifaga
            window.location.href = 'index.html';
        }
    }, 1500);
}

function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

function showLoading(show) {
    const buttons = document.querySelectorAll('button[type="submit"]');
    
    buttons.forEach(button => {
        if (show) {
            button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Yuklanmoqda...';
            button.disabled = true;
        } else {
            // Kirish tugmasi
            const loginBtn = document.querySelector('#loginForm button[type="submit"]');
            if (loginBtn) {
                loginBtn.innerHTML = '<i class="fas fa-sign-in-alt me-2"></i>Kirish';
                loginBtn.disabled = false;
            }
            
            // Ro'yxatdan o'tish tugmasi
            const registerBtn = document.querySelector('#registerForm button[type="submit"]');
            if (registerBtn) {
                registerBtn.innerHTML = '<i class="fas fa-user-plus me-2"></i>Ro\'yxatdan o\'tish';
                registerBtn.disabled = false;
            }
        }
    });
}