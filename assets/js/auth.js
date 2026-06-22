// assets/js/auth.js - Hoàn chỉnh
(function() {
    'use strict';
    
    // Toggle password visibility
    window.togglePassword = function(inputId) {
        const input = document.getElementById(inputId);
        if (!input) return;
        
        const button = input.parentElement?.querySelector('.password-toggle i');
        if (input.type === 'password') {
            input.type = 'text';
            if (button) button.className = 'fas fa-eye-slash';
        } else {
            input.type = 'password';
            if (button) button.className = 'fas fa-eye';
        }
    };
    
    // Check password strength
    window.checkPasswordStrength = function(password) {
        if (!password) {
            return { score: 0, level: 'Chưa nhập', color: '#ea4335', width: '0%' };
        }
        
        let score = 0;
        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^a-zA-Z0-9]/.test(password)) score++;
        
        const levels = ['Rất yếu', 'Yếu', 'Trung bình', 'Khá', 'Mạnh', 'Rất mạnh'];
        const colors = ['#ea4335', '#ea4335', '#fbbc04', '#ff6d00', '#4285f4', '#34a853'];
        const widths = ['0%', '20%', '40%', '60%', '80%', '100%'];
        
        const index = Math.min(score, 5);
        return {
            score: score,
            level: levels[index],
            color: colors[index],
            width: widths[index]
        };
    };
    
    // Show error
    window.showError = function(id, message) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = message;
            element.style.display = 'block';
            element.style.color = 'var(--danger)';
        }
    };
    
    // Clear error
    window.clearError = function(id) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = '';
            element.style.display = 'none';
        }
    };
    
    // Clear all errors in a form
    window.clearAllErrors = function(form) {
        form.querySelectorAll('.form-error').forEach(el => {
            el.textContent = '';
            el.style.display = 'none';
        });
    };
    
    // Validate email
    window.validateEmail = function(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };
    
    // Validate MSSV
    window.validateMSSV = function(mssv) {
        return /^CDK\d{5}$/.test(mssv);
    };
    
    // Setup password strength for register form
    function setupPasswordStrength() {
        const passwordInput = document.getElementById('register-password');
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        
        if (passwordInput && strengthBar && strengthText) {
            passwordInput.addEventListener('input', function() {
                const result = window.checkPasswordStrength(this.value);
                strengthBar.style.width = result.width;
                strengthBar.style.background = result.color;
                strengthText.textContent = result.level;
                strengthText.style.color = result.color;
            });
        }
    }
    
    // Setup register form
    function setupRegisterForm() {
        const form = document.getElementById('register-form');
        if (!form) return;
        
        // Real-time validation
        const inputs = form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            input.addEventListener('input', function() {
                if (this.dataset.touched) {
                    validateField(this);
                }
            });
            input.addEventListener('focus', function() {
                this.dataset.touched = 'true';
            });
        });
        
        function validateField(field) {
            const id = field.id;
            const value = field.value.trim();
            let isValid = true;
            let error = '';
            
            switch (id) {
                case 'register-fullname':
                    if (value.length < 2) {
                        isValid = false;
                        error = 'Họ tên phải có ít nhất 2 ký tự';
                    }
                    break;
                case 'register-mssv':
                    if (!window.validateMSSV(value)) {
                        isValid = false;
                        error = 'MSSV không hợp lệ (ví dụ: CDK12345)';
                    }
                    break;
                case 'register-email':
                    if (!window.validateEmail(value)) {
                        isValid = false;
                        error = 'Email không hợp lệ';
                    }
                    break;
                case 'register-department':
                    if (!value) {
                        isValid = false;
                        error = 'Vui lòng chọn khoa';
                    }
                    break;
                case 'register-major':
                    if (value.length < 2) {
                        isValid = false;
                        error = 'Vui lòng nhập ngành học';
                    }
                    break;
                case 'register-password':
                    const strength = window.checkPasswordStrength(value);
                    if (strength.score < 3) {
                        isValid = false;
                        error = 'Mật khẩu quá yếu';
                    }
                    break;
                case 'register-confirm-password':
                    const password = document.getElementById('register-password');
                    if (value !== password.value) {
                        isValid = false;
                        error = 'Mật khẩu xác nhận không khớp';
                    }
                    break;
            }
            
            const errorEl = document.getElementById(id + '-error');
            if (errorEl) {
                if (!isValid) {
                    errorEl.textContent = error;
                    errorEl.style.display = 'block';
                } else {
                    errorEl.textContent = '';
                    errorEl.style.display = 'none';
                }
            }
            
            return isValid;
        }
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            clearAllErrors(this);
            
            const fullname = document.getElementById('register-fullname');
            const mssv = document.getElementById('register-mssv');
            const email = document.getElementById('register-email');
            const department = document.getElementById('register-department');
            const major = document.getElementById('register-major');
            const password = document.getElementById('register-password');
            const confirm = document.getElementById('register-confirm-password');
            const terms = document.getElementById('register-terms');
            
            let isValid = true;
            
            // Validate all fields
            const fields = [fullname, mssv, email, department, major, password, confirm];
            fields.forEach(field => {
                if (!validateField(field)) {
                    isValid = false;
                }
            });
            
            // Validate terms
            if (!terms.checked) {
                showError('terms-error', 'Vui lòng đồng ý với điều khoản sử dụng');
                isValid = false;
            }
            
            if (isValid) {
                // Check if MSSV already exists
                const users = storage.get('users') || [];
                if (users.find(u => u.mssv === mssv.value.trim())) {
                    showError('mssv-error', 'MSSV đã được đăng ký');
                    return;
                }
                
                if (users.find(u => u.email === email.value.trim())) {
                    showError('email-error', 'Email đã được đăng ký');
                    return;
                }
                
                // Save user data
                const userData = {
                    id: 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                    fullName: fullname.value.trim(),
                    mssv: mssv.value.trim(),
                    email: email.value.trim(),
                    department: department.value,
                    major: major.value.trim(),
                    password: password.value,
                    role: 'student',
                    avatar: null,
                    points: 0,
                    badges: [],
                    createdAt: new Date().toISOString()
                };
                
                users.push(userData);
                storage.set('users', users);
                
                // Auto login
                const { password: _, ...userWithoutPassword } = userData;
                storage.set('user', userWithoutPassword);
                
                showNotification('Đăng ký thành công! Chào mừng bạn đến với KGC LearningHub', 'success');
                setTimeout(() => {
                    if (window.router) {
                        window.router.navigate('/');
                    } else {
                        window.location.href = '/';
                    }
                }, 1500);
            }
        });
    }
    
    // Setup login form
    function setupLoginForm() {
        const form = document.getElementById('login-form');
        if (!form) return;
        
        // Check remember me
        const rememberData = storage.get('remember');
        if (rememberData && rememberData.identifier) {
            const identifierInput = document.getElementById('login-identifier');
            const rememberCheck = document.getElementById('remember-me');
            if (identifierInput) identifierInput.value = rememberData.identifier;
            if (rememberCheck) rememberCheck.checked = true;
        }
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            clearAllErrors(this);
            
            const identifier = document.getElementById('login-identifier');
            const password = document.getElementById('login-password');
            const remember = document.getElementById('remember-me');
            
            let isValid = true;
            
            if (!identifier.value.trim()) {
                showError('identifier-error', 'Vui lòng nhập MSSV hoặc Email');
                isValid = false;
            }
            
            if (!password.value.trim()) {
                showError('password-error', 'Vui lòng nhập mật khẩu');
                isValid = false;
            }
            
            if (isValid) {
                const users = storage.get('users') || [];
                const user = users.find(u => 
                    (u.mssv === identifier.value.trim() || u.email === identifier.value.trim()) &&
                    u.password === password.value
                );
                
                if (user) {
                    const { password: _, ...userWithoutPassword } = user;
                    storage.set('user', userWithoutPassword);
                    
                    if (remember.checked) {
                        storage.set('remember', {
                            identifier: identifier.value.trim(),
                            remember: true
                        });
                    } else {
                        storage.remove('remember');
                    }
                    
                    showNotification('Đăng nhập thành công!', 'success');
                    setTimeout(() => {
                        if (window.router) {
                            window.router.navigate('/');
                        } else {
                            window.location.href = '/';
                        }
                    }, 1000);
                } else {
                    showError('password-error', 'Thông tin đăng nhập không chính xác');
                }
            }
        });
    }
    
    // Setup forgot password form
    function setupForgotPasswordForm() {
        const form = document.getElementById('forgot-password-form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('forgot-email');
            const errorEl = document.getElementById('email-error');
            
            if (!email.value.trim() || !window.validateEmail(email.value.trim())) {
                if (errorEl) {
                    errorEl.textContent = 'Vui lòng nhập email hợp lệ';
                    errorEl.style.display = 'block';
                }
                return;
            }
            
            if (errorEl) {
                errorEl.textContent = '';
                errorEl.style.display = 'none';
            }
            
            const users = storage.get('users') || [];
            const user = users.find(u => u.email === email.value.trim());
            
            if (user) {
                // Generate reset token
                const resetToken = 'reset_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
                storage.set('reset_token_' + resetToken, {
                    email: email.value.trim(),
                    userId: user.id,
                    createdAt: new Date().toISOString()
                });
                
                showNotification('Hướng dẫn đặt lại mật khẩu đã được gửi đến email của bạn', 'success');
                setTimeout(() => {
                    if (window.router) {
                        window.router.navigate('/login');
                    } else {
                        window.location.href = '/login';
                    }
                }, 3000);
            } else {
                showNotification('Email không tồn tại trong hệ thống', 'error');
            }
        });
    }
    
    // Initialize
    document.addEventListener('DOMContentLoaded', function() {
        setupPasswordStrength();
        setupRegisterForm();
        setupLoginForm();
        setupForgotPasswordForm();
    });
})();