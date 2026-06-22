// pages/admin/admin.js
(function() {
    'use strict';
    
    function initAdmin() {
        // Check if user is admin
        const user = storage.get('user');
        if (!user || user.role !== 'admin') {
            showNotification('Bạn không có quyền truy cập trang này', 'error');
            setTimeout(() => {
                if (window.router) {
                    window.router.navigate('/');
                }
            }, 1500);
            return;
        }
        
        loadAdminStats();
        loadAdminActivity();
    }
    
    function loadAdminStats() {
        // Mock stats - in real app, fetch from services
        const users = storage.get('users') || [];
        const materials = storage.get('materials') || [];
        const articles = storage.get('articles') || [];
        const confessions = storage.get('confessions') || [];
        
        document.getElementById('admin-users').textContent = users.length;
        document.getElementById('admin-materials').textContent = materials.length;
        document.getElementById('admin-articles').textContent = articles.length;
        document.getElementById('admin-confessions').textContent = confessions.length;
    }
    
    function loadAdminActivity() {
        // Mock activity
        const activities = [
            { text: 'Nguyễn Văn A đã đăng ký tài khoản mới', time: '5 phút trước' },
            { text: 'Tài liệu "Giáo trình Java" được thêm mới', time: '15 phút trước' },
            { text: 'Bài viết "10 mẹo học tập" được duyệt', time: '30 phút trước' },
            { text: 'Có 5 confession mới cần kiểm duyệt', time: '1 giờ trước' },
            { text: 'Sự kiện "Workshop React" được tạo', time: '2 giờ trước' }
        ];
        
        const container = document.getElementById('admin-activity');
        container.innerHTML = activities.map(item => `
            <div class="activity-item">
                <span>${item.text}</span>
                <span class="time">${item.time}</span>
            </div>
        `).join('');
    }
    
    // Initialize
    window.initAdmin = initAdmin;
    window.initComponent = initAdmin;
})();