// pages/auth/auth.js
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.password-toggle i');
    
    if (input.type === 'password') {
        input.type = 'text';
        button.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        button.className = 'fas fa-eye';
    }
}

// Password strength checker
function checkPasswordStrength(password) {
    let strength = 0;
    const indicators = [];
    
    if (password.length >= 8) strength += 1;
    if (password.match(/[a-z]/)) strength += 1;
    if (password.match(/[A-Z]/)) strength += 1;
    if (password.match(/[0-9]/)) strength += 1;
    if (password.match(/[^a-zA-Z0-9]/)) strength += 1;
    
    const levels = ['Rất yếu', 'Yếu', 'Trung bình', 'Mạnh', 'Rất mạnh'];
    const colors = ['#ea4335', '#fbbc04', '#ff6d00', '#4285f4', '#34a853'];
    const widths = ['20%', '40%', '60%', '80%', '100%'];
    
    return {
        level: levels[strength - 1] || 'Rất yếu',
        color: colors[strength - 1] || '#ea4335',
        width: widths[strength - 1] || '20%',
        score: strength
    };
}

// Register form handler
document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        const passwordInput = document.getElementById('register-password');
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        
        // Real-time password strength
        passwordInput.addEventListener('input', function() {
            const result = checkPasswordStrength(this.value);
            strengthBar.style.width = result.width;
            strengthBar.style.background = result.color;
            strengthText.textContent = result.level;
            strengthText.style.color = result.color;
        });
        
        // Form validation
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fullname = document.getElementById('register-fullname');
            const mssv = document.getElementById('register-mssv');
            const email = document.getElementById('register-email');
            const department = document.getElementById('register-department');
            const major = document.getElementById('register-major');
            const password = document.getElementById('register-password');
            const confirm = document.getElementById('register-confirm-password');
            const terms = document.getElementById('register-terms');
            
            let isValid = true;
            
            // Validate fullname
            if (fullname.value.trim().length < 2) {
                showError('fullname-error', 'Họ tên phải có ít nhất 2 ký tự');
                isValid = false;
            } else {
                clearError('fullname-error');
            }
            
            // Validate MSSV
            if (!mssv.value.trim().match(/^CDK\d{5}$/)) {
                showError('mssv-error', 'MSSV không hợp lệ (ví dụ: CDK12345)');
                isValid = false;
            } else {
                clearError('mssv-error');
            }
            
            // Validate email
            if (!email.value.trim().match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
                showError('email-error', 'Email không hợp lệ');
                isValid = false;
            } else {
                clearError('email-error');
            }
            
            // Validate department
            if (!department.value) {
                showError('department-error', 'Vui lòng chọn khoa');
                isValid = false;
            } else {
                clearError('department-error');
            }
            
            // Validate major
            if (major.value.trim().length < 2) {
                showError('major-error', 'Vui lòng nhập ngành học');
                isValid = false;
            } else {
                clearError('major-error');
            }
            
            // Validate password
            const strength = checkPasswordStrength(password.value);
            if (strength.score < 3) {
                showError('password-error', 'Mật khẩu quá yếu. Vui lòng nhập mật khẩu mạnh hơn');
                isValid = false;
            } else {
                clearError('password-error');
            }
            
            // Validate confirm password
            if (password.value !== confirm.value) {
                showError('confirm-error', 'Mật khẩu xác nhận không khớp');
                isValid = false;
            } else {
                clearError('confirm-error');
            }
            
            // Validate terms
            if (!terms.checked) {
                showError('terms-error', 'Vui lòng đồng ý với điều khoản');
                isValid = false;
            } else {
                clearError('terms-error');
            }
            
            if (isValid) {
                // Save user data
                const userData = {
                    fullName: fullname.value.trim(),
                    mssv: mssv.value.trim(),
                    email: email.value.trim(),
                    department: department.value,
                    major: major.value.trim(),
                    password: password.value,
                    role: 'student',
                    createdAt: new Date().toISOString()
                };
                
                // Store in localStorage
                const users = storage.get('users') || [];
                users.push(userData);
                storage.set('users', users);
                
                // Auto login
                storage.set('user', {
                    fullName: userData.fullName,
                    mssv: userData.mssv,
                    email: userData.email,
                    role: userData.role
                });
                
                showNotification('Đăng ký thành công!', 'success');
                setTimeout(() => {
                    window.location.href = '/';
                }, 1500);
            }
        });
    }
    
    // Login form handler
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const identifier = document.getElementById('login-identifier');
            const password = document.getElementById('login-password');
            const remember = document.getElementById('remember-me');
            
            let isValid = true;
            
            if (!identifier.value.trim()) {
                showError('identifier-error', 'Vui lòng nhập MSSV hoặc Email');
                isValid = false;
            } else {
                clearError('identifier-error');
            }
            
            if (!password.value.trim()) {
                showError('password-error', 'Vui lòng nhập mật khẩu');
                isValid = false;
            } else {
                clearError('password-error');
            }
            
            if (isValid) {
                // Check credentials
                const users = storage.get('users') || [];
                const user = users.find(u => 
                    (u.mssv === identifier.value.trim() || u.email === identifier.value.trim()) &&
                    u.password === password.value
                );
                
                if (user) {
                    // Save session
                    storage.set('user', {
                        fullName: user.fullName,
                        mssv: user.mssv,
                        email: user.email,
                        role: user.role
                    });
                    
                    if (remember.checked) {
                        storage.set('remember', {
                            identifier: identifier.value.trim(),
                            remember: true
                        });
                    }
                    
                    showNotification('Đăng nhập thành công!', 'success');
                    setTimeout(() => {
                        window.location.href = '/';
                    }, 1000);
                } else {
                    showError('password-error', 'Thông tin đăng nhập không chính xác');
                }
            }
        });
    }
});

// Utility functions
function showError(id, message) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
    }
}

function clearError(id) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = '';
        element.style.display = 'none';
    }
}

function showNotification(message, type = 'info') {
    // Simple notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#34a853' : '#1a73e8'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideInRight 0.5s ease-out;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-in';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}