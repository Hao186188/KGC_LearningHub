// pages/admin/reports.js
(function() {
    'use strict';
    
    function initAdminReports() {
        const user = storage.get('user');
        if (!user || user.role !== 'admin') {
            showNotification('Bạn không có quyền truy cập', 'error');
            return;
        }
        loadReports();
    }
    
    function loadReports() {
        const users = storage.get('users') || [];
        const materials = storage.get('materials') || [];
        const articles = storage.get('articles') || [];
        const confessions = storage.get('confessions') || [];
        
        // User stats
        document.getElementById('report-total-users').textContent = users.length;
        document.getElementById('report-students').textContent = users.filter(u => u.role === 'student').length;
        document.getElementById('report-teachers').textContent = users.filter(u => u.role === 'teacher').length;
        document.getElementById('report-admins').textContent = users.filter(u => u.role === 'admin').length;
        
        // Material stats
        document.getElementById('report-total-materials').textContent = materials.length;
        document.getElementById('report-approved-materials').textContent = materials.filter(m => m.status === 'approved').length;
        document.getElementById('report-pending-materials').textContent = materials.filter(m => m.status === 'pending').length;
        document.getElementById('report-rejected-materials').textContent = materials.filter(m => m.status === 'rejected').length;
        
        // Article stats
        document.getElementById('report-total-articles').textContent = articles.length;
        document.getElementById('report-published-articles').textContent = articles.filter(a => a.status === 'published').length;
        document.getElementById('report-draft-articles').textContent = articles.filter(a => a.status === 'draft').length;
        
        // Confession stats
        document.getElementById('report-total-confessions').textContent = confessions.length;
        document.getElementById('report-approved-confessions').textContent = confessions.filter(c => c.status === 'approved').length;
        document.getElementById('report-pending-confessions').textContent = confessions.filter(c => c.status === 'pending').length;
        
        // Activity
        loadActivity();
    }
    
    function loadActivity() {
        const activities = [
            { text: 'Nguyễn Văn A đã đăng ký tài khoản mới', time: '5 phút trước' },
            { text: 'Tài liệu "Giáo trình Java" được thêm mới', time: '15 phút trước' },
            { text: 'Bài viết "10 mẹo học tập" được duyệt', time: '30 phút trước' },
            { text: 'Có 5 confession mới cần kiểm duyệt', time: '1 giờ trước' },
            { text: 'Sự kiện "Workshop React" được tạo', time: '2 giờ trước' }
        ];
        
        const container = document.getElementById('report-activity');
        container.innerHTML = activities.map(item => `
            <div class="activity-item">
                <span>${item.text}</span>
                <span class="time">${item.time}</span>
            </div>
        `).join('');
    }
    
    window.initAdminReports = initAdminReports;
    window.initComponent = initAdminReports;
})();