// pages/notifications/notifications.js
(function() {
    'use strict';
    
    let currentFilter = 'all';
    let allNotifications = [];
    
    function initNotifications() {
        loadNotifications();
        setupFilters();
    }
    
    function loadNotifications() {
        // Mock data - in real app, fetch from storage or API
        const mockNotifications = generateMockNotifications();
        allNotifications = mockNotifications;
        
        // Apply filter
        let filtered = allNotifications;
        if (currentFilter === 'unread') {
            filtered = allNotifications.filter(n => !n.isRead);
        } else if (currentFilter === 'read') {
            filtered = allNotifications.filter(n => n.isRead);
        }
        
        const list = document.getElementById('notifications-list');
        
        if (filtered.length === 0) {
            list.innerHTML = `
                <div class="notifications-empty">
                    <i class="fas fa-bell-slash"></i>
                    <h3>Không có thông báo</h3>
                    <p>Bạn chưa có thông báo nào trong danh mục này</p>
                </div>
            `;
            return;
        }
        
        list.innerHTML = filtered.map(noti => `
            <div class="notification-item ${noti.isRead ? '' : 'unread'}" onclick="viewNotification('${noti.id}')">
                <div class="noti-icon ${noti.type}">
                    <i class="fas ${noti.icon}"></i>
                </div>
                <div class="noti-content">
                    <div class="noti-title">${noti.title}</div>
                    <div class="noti-message">${noti.message}</div>
                    <div class="noti-time">
                        <i class="fas fa-clock"></i> ${formatDate(noti.createdAt)}
                    </div>
                </div>
                <div class="noti-actions">
                    ${!noti.isRead ? `
                        <button class="mark-read" onclick="event.stopPropagation(); markAsRead('${noti.id}')" title="Đánh dấu đã đọc">
                            <i class="fas fa-check"></i>
                        </button>
                    ` : ''}
                    <button class="delete" onclick="event.stopPropagation(); deleteNotification('${noti.id}')" title="Xóa">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    function generateMockNotifications() {
        const types = ['info', 'success', 'warning', 'error'];
        const icons = {
            'info': 'fa-info-circle',
            'success': 'fa-check-circle',
            'warning': 'fa-exclamation-triangle',
            'error': 'fa-exclamation-circle'
        };
        const titles = [
            'Tài liệu mới được thêm',
            'Bài viết của bạn được duyệt',
            'Nhắc nhở nộp bài tập',
            'Thông báo sự kiện sắp tới',
            'Có người trả lời câu hỏi của bạn',
            'Bạn nhận được huy hiệu mới',
            'Lịch thi đã được cập nhật'
        ];
        const messages = [
            'Giáo trình Lập trình Java vừa được thêm vào kho tài liệu',
            'Bài viết "10 mẹo học lập trình" của bạn đã được duyệt',
            'Hạn nộp bài tập môn Cơ sở dữ liệu là ngày 15/12/2024',
            'Workshop "Lập trình Web với React" sẽ diễn ra vào thứ 7 tuần này',
            'Nguyễn Văn B đã trả lời câu hỏi của bạn',
            'Chúc mừng! Bạn đã nhận được huy hiệu "Người chia sẻ nhiệt tình"',
            'Lịch thi học kỳ 1 đã được cập nhật, vui lòng kiểm tra'
        ];
        
        return titles.map((t, i) => ({
            id: 'noti_' + (i + 1),
            title: t,
            message: messages[i % messages.length],
            type: types[i % types.length],
            icon: icons[types[i % types.length]],
            isRead: i % 2 === 0,
            createdAt: new Date(Date.now() - i * 3 * 60 * 60 * 1000).toISOString()
        }));
    }
    
    function setupFilters() {
        const buttons = document.querySelectorAll('.notifications-filters .filter-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', function() {
                buttons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilter = this.dataset.filter;
                loadNotifications();
            });
        });
    }
    
    window.viewNotification = function(id) {
        const noti = allNotifications.find(n => n.id === id);
        if (noti && !noti.isRead) {
            markAsRead(id);
        }
        showNotification('Đang mở chi tiết thông báo...', 'info');
    };
    
    window.markAsRead = function(id) {
        const noti = allNotifications.find(n => n.id === id);
        if (noti) {
            noti.isRead = true;
            loadNotifications();
            // Update badge
            updateNotificationBadge();
        }
    };
    
    window.markAllRead = function() {
        allNotifications.forEach(n => n.isRead = true);
        loadNotifications();
        updateNotificationBadge();
        showNotification('Đã đánh dấu tất cả thông báo đã đọc', 'success');
    };
    
    window.deleteNotification = function(id) {
        if (confirm('Bạn có chắc muốn xóa thông báo này?')) {
            allNotifications = allNotifications.filter(n => n.id !== id);
            loadNotifications();
            updateNotificationBadge();
        }
    };
    
    window.clearAllNotifications = function() {
        if (confirm('Bạn có chắc muốn xóa tất cả thông báo?')) {
            allNotifications = [];
            loadNotifications();
            updateNotificationBadge();
            showNotification('Đã xóa tất cả thông báo', 'success');
        }
    };
    
    function updateNotificationBadge() {
        const unread = allNotifications.filter(n => !n.isRead).length;
        const badge = document.getElementById('notification-count');
        if (badge) {
            badge.textContent = unread;
            badge.style.display = unread > 0 ? 'inline-block' : 'none';
        }
        // Also update sidebar badge
        const sidebarBadge = document.querySelector('.sidebar-nav .notification-badge');
        if (sidebarBadge) {
            sidebarBadge.textContent = unread;
            sidebarBadge.style.display = unread > 0 ? 'inline-block' : 'none';
        }
    }
    
    // Initialize
    window.initNotifications = initNotifications;
    window.initComponent = initNotifications;
    
    // Update badge when storage changes
    document.addEventListener('notificationUpdate', updateNotificationBadge);
})();