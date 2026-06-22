// pages/profile/edit-profile.js
(function() {
    'use strict';
    
    function initEditProfile() {
        const user = storage.get('user');
        if (!user) {
            showNotification('Vui lòng đăng nhập', 'warning');
            setTimeout(() => {
                window.router?.navigate('/login');
            }, 1500);
            return;
        }
        
        loadUserData(user);
        setupForm();
    }
    
    function loadUserData(user) {
        document.getElementById('edit-fullname').value = user.fullName || '';
        document.getElementById('edit-email').value = user.email || '';
        document.getElementById('edit-mssv').value = user.mssv || '';
        document.getElementById('edit-major').value = user.major || '';
        
        const deptSelect = document.getElementById('edit-department');
        if (user.department) {
            deptSelect.value = user.department;
        }
    }
    
    function setupForm() {
        const form = document.getElementById('edit-profile-form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fullname = document.getElementById('edit-fullname');
            const department = document.getElementById('edit-department');
            const major = document.getElementById('edit-major');
            const password = document.getElementById('edit-password');
            const confirm = document.getElementById('edit-confirm-password');
            
            // Validate
            if (!fullname.value.trim()) {
                showNotification('Vui lòng nhập họ và tên', 'error');
                return;
            }
            
            if (password.value && password.value !== confirm.value) {
                showNotification('Mật khẩu xác nhận không khớp', 'error');
                return;
            }
            
            // Update user
            const users = storage.get('users') || [];
            const currentUser = storage.get('user');
            const index = users.findIndex(u => u.id === currentUser.id);
            
            if (index > -1) {
                users[index].fullName = fullname.value.trim();
                users[index].department = department.value;
                users[index].major = major.value.trim();
                if (password.value) {
                    users[index].password = password.value;
                }
                storage.set('users', users);
                
                // Update session
                const updatedUser = {
                    ...currentUser,
                    fullName: fullname.value.trim(),
                    department: department.value,
                    major: major.value.trim()
                };
                storage.set('user', updatedUser);
                
                showNotification('Cập nhật hồ sơ thành công!', 'success');
                setTimeout(() => {
                    window.router?.navigate('/profile');
                }, 1500);
            }
        });
    }
    
    window.initComponent = initEditProfile;
})();