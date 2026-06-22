// pages/auth/forgot-password.js
(function() {
    'use strict';
    
    function setupForgotPasswordForm() {
        const form = document.getElementById('forgot-password-form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('forgot-email');
            const errorEl = document.getElementById('email-error');
            
            if (!email.value.trim() || !email.value.trim().match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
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
            
            // Check if email exists
            const users = storage.get('users') || [];
            const user = users.find(u => u.email === email.value.trim());
            
            if (user) {
                showNotification('Hướng dẫn đặt lại mật khẩu đã được gửi đến email của bạn', 'success');
                // In real app, send reset email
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
    document.addEventListener('DOMContentLoaded', setupForgotPasswordForm);
})();