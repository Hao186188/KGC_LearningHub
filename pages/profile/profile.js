// pages/profile/profile.js
(function() {
    'use strict';
    
    function initProfile() {
        const user = storage.get('user');
        if (!user) {
            showNotification('Vui lòng đăng nhập để xem hồ sơ', 'warning');
            setTimeout(() => {
                if (window.router) {
                    window.router.navigate('/login');
                }
            }, 1500);
            return;
        }
        
        // Load user data
        loadUserData(user);
        loadBadges(user);
        loadActivity(user);
        loadStats(user);
    }
    
    function loadUserData(user) {
        document.getElementById('profile-name').textContent = user.fullName || user.mssv;
        document.getElementById('profile-role').textContent = user.role === 'student' ? 'Sinh viên' : user.role === 'teacher' ? 'Giảng viên' : 'Quản trị viên';
        document.getElementById('profile-mssv').textContent = user.mssv || 'N/A';
        document.getElementById('profile-email').textContent = user.email || 'N/A';
        document.getElementById('profile-major').textContent = user.major || 'Chưa cập nhật';
        
        if (user.avatar) {
            document.getElementById('profile-avatar').src = user.avatar;
        }
        
        // Update department
        const dept = CONFIG.DEPARTMENTS.find(d => d.id === user.department);
        if (dept) {
            document.getElementById('profile-role').textContent += ` - ${dept.name}`;
        }
    }
    
    function loadBadges(user) {
        const badges = user.badges || [];
        const grid = document.getElementById('profile-badges');
        
        if (badges.length === 0) {
            grid.innerHTML = `
                <div style="color: var(--text-secondary); font-size: var(--font-size-sm); padding: var(--spacing-md) 0;">
                    Chưa có huy hiệu. Hãy tích cực đóng góp để nhận huy hiệu!
                </div>
            `;
            return;
        }
        
        grid.innerHTML = badges.map(badgeId => {
            const badge = CONFIG.BADGES[badgeId];
            if (!badge) return '';
            return `
                <div class="badge-item">
                    <span class="badge-icon" style="color: ${badge.color}">
                        <i class="fas ${badge.icon}"></i>
                    </span>
                    <span>${badge.name}</span>
                </div>
            `;
        }).join('');
    }
    
    function loadActivity(user) {
        // Mock activity data
        const activities = [
            { icon: 'fa-upload', text: 'Đã chia sẻ tài liệu "Giáo trình Lập trình Java"', time: '2 giờ trước' },
            { icon: 'fa-pen', text: 'Đã viết bài "10 mẹo học lập trình hiệu quả"', time: '5 giờ trước' },
            { icon: 'fa-question', text: 'Đã đặt câu hỏi "Làm thế nào để học tốt môn Cơ sở dữ liệu?"', time: '1 ngày trước' },
            { icon: 'fa-comment', text: 'Đã trả lời câu hỏi "Cách cài đặt môi trường lập trình Java"', time: '2 ngày trước' }
        ];
        
        const list = document.getElementById('profile-activity');
        list.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas ${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <div class="activity-text">${activity.text}</div>
                    <div class="activity-time"><i class="fas fa-clock"></i> ${activity.time}</div>
                </div>
            </div>
        `).join('');
    }
    
    function loadStats(user) {
        // Mock stats - in real app, fetch from services
        const stats = {
            materials: 5,
            articles: 3,
            questions: 4,
            points: user.points || 0
        };
        
        document.getElementById('stat-materials').textContent = stats.materials;
        document.getElementById('stat-articles').textContent = stats.articles;
        document.getElementById('stat-questions').textContent = stats.questions;
        document.getElementById('stat-points').textContent = stats.points;
    }
    
    window.changeAvatar = function() {
        showNotification('Chức năng đang được phát triển', 'info');
    };
    
    window.editProfile = function() {
        showNotification('Đang mở trang chỉnh sửa hồ sơ...', 'info');
    };
    
    // Initialize
    window.initProfile = initProfile;
    window.initComponent = initProfile;
})();