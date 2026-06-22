// pages/admin/users.js
(function() {
    'use strict';
    
    function initAdminUsers() {
        const user = storage.get('user');
        if (!user || user.role !== 'admin') {
            showNotification('Bạn không có quyền truy cập', 'error');
            return;
        }
        loadUsers();
    }
    
    function loadUsers() {
        const users = storage.get('users') || [];
        const tbody = document.getElementById('users-table-body');
        
        if (users.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" style="text-align: center; padding: 40px; color: var(--text-secondary);">
                        Chưa có người dùng nào
                    </td>
                </tr>
            `;
            return;
        }
        
        tbody.innerHTML = users.map((user, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${user.fullName || 'N/A'}</td>
                <td>${user.mssv || 'N/A'}</td>
                <td>${user.email || 'N/A'}</td>
                <td>${user.department || 'N/A'}</td>
                <td><span class="role-badge ${user.role || 'student'}">${user.role === 'admin' ? 'Admin' : user.role === 'teacher' ? 'Giảng viên' : 'Sinh viên'}</span></td>
                <td>${user.points || 0}</td>
                <td>
                    <button class="btn btn-sm btn-outline" onclick="editUser('${user.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteUser('${user.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }
    
    window.addUser = function() {
        showNotification('Đang mở form thêm người dùng...', 'info');
    };
    
    window.editUser = function(id) {
        showNotification('Đang mở form chỉnh sửa...', 'info');
    };
    
    window.deleteUser = function(id) {
        if (confirm('Bạn có chắc muốn xóa người dùng này?')) {
            const users = storage.get('users') || [];
            const filtered = users.filter(u => u.id !== id);
            storage.set('users', filtered);
            loadUsers();
            showNotification('Đã xóa người dùng', 'success');
        }
    };
    
    window.initAdminUsers = initAdminUsers;
    window.initComponent = initAdminUsers;
})();