// assets/js/utils.js - Hoàn chỉnh
(function() {
    'use strict';
    
    // Format date
    window.formatDate = function(date) {
        if (!date) return 'N/A';
        const d = new Date(date);
        if (isNaN(d.getTime())) return 'N/A';
        
        const now = new Date();
        const diff = Math.floor((now - d) / 1000);
        
        if (diff < 60) return 'Vừa xong';
        if (diff < 3600) return Math.floor(diff / 60) + ' phút trước';
        if (diff < 86400) return Math.floor(diff / 3600) + ' giờ trước';
        if (diff < 604800) return Math.floor(diff / 86400) + ' ngày trước';
        if (diff < 2592000) return Math.floor(diff / 604800) + ' tuần trước';
        
        return d.toLocaleDateString('vi-VN');
    };
    
    // Format date full
    window.formatDateFull = function(date) {
        if (!date) return 'N/A';
        const d = new Date(date);
        if (isNaN(d.getTime())) return 'N/A';
        return d.toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };
    
    // Truncate text
    window.truncateText = function(text, maxLength = 100) {
        if (!text) return '';
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    };
    
    // Generate random ID
    window.generateId = function() {
        return Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 9);
    };
    
    // Debounce function
    window.debounce = function(func, wait = 300) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    };
    
    // Throttle function
    window.throttle = function(func, limit = 300) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };
    
    // Get file extension
    window.getFileExtension = function(filename) {
        if (!filename) return '';
        return filename.split('.').pop().toLowerCase();
    };
    
    // Format file size
    window.formatFileSize = function(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };
    
    // Get icon for file type
    window.getFileIcon = function(fileType) {
        const icons = {
            'pdf': 'fa-file-pdf',
            'doc': 'fa-file-word',
            'docx': 'fa-file-word',
            'ppt': 'fa-file-powerpoint',
            'pptx': 'fa-file-powerpoint',
            'xls': 'fa-file-excel',
            'xlsx': 'fa-file-excel',
            'zip': 'fa-file-archive',
            'rar': 'fa-file-archive',
            'mp4': 'fa-file-video',
            'mp3': 'fa-file-audio',
            'jpg': 'fa-file-image',
            'png': 'fa-file-image',
            'gif': 'fa-file-image'
        };
        return icons[fileType] || 'fa-file';
    };
    
    // Get color for category
    window.getCategoryColor = function(category) {
        const colors = {
            'Giáo trình': '#1a73e8',
            'Slide bài giảng': '#34a853',
            'Tài liệu tham khảo': '#ea4335',
            'Đề thi': '#fbbc04',
            'Đáp án': '#ff6d00',
            'Tài liệu thực hành': '#9c27b0',
            'Đồ án mẫu': '#00bcd4',
            'Báo cáo thực tập': '#ff5722',
            'Ebook': '#4caf50'
        };
        return colors[category] || '#1a73e8';
    };
    
    // Get color for role
    window.getRoleColor = function(role) {
        const colors = {
            'admin': '#ea4335',
            'teacher': '#fbbc04',
            'student': '#1a73e8'
        };
        return colors[role] || '#1a73e8';
    };
    
    // Get role name
    window.getRoleName = function(role) {
        const names = {
            'admin': 'Quản trị viên',
            'teacher': 'Giảng viên',
            'student': 'Sinh viên'
        };
        return names[role] || 'Sinh viên';
    };
    
    // Get status badge class
    window.getStatusBadgeClass = function(status) {
        const classes = {
            'pending': 'badge-warning',
            'approved': 'badge-success',
            'rejected': 'badge-danger',
            'active': 'badge-success',
            'inactive': 'badge-secondary',
            'upcoming': 'badge-primary',
            'ongoing': 'badge-success',
            'past': 'badge-secondary'
        };
        return classes[status] || 'badge-secondary';
    };
    
    // Get status name
    window.getStatusName = function(status) {
        const names = {
            'pending': 'Chờ duyệt',
            'approved': 'Đã duyệt',
            'rejected': 'Từ chối',
            'active': 'Hoạt động',
            'inactive': 'Không hoạt động',
            'upcoming': 'Sắp diễn ra',
            'ongoing': 'Đang diễn ra',
            'past': 'Đã kết thúc'
        };
        return names[status] || status;
    };
    
    // Show notification
    window.showNotification = function(message, type = 'info', duration = 3000) {
        const container = document.getElementById('notification-container') || createNotificationContainer();
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icons = {
            'success': 'fa-check-circle',
            'error': 'fa-exclamation-circle',
            'warning': 'fa-exclamation-triangle',
            'info': 'fa-info-circle'
        };
        
        notification.innerHTML = `
            <div class="notification-icon">
                <i class="fas ${icons[type] || icons.info}"></i>
            </div>
            <div class="notification-content">${message}</div>
            <button class="notification-close" onclick="this.parentElement.remove()">&times;</button>
        `;
        
        notification.style.cssText = `
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 16px;
            background: ${type === 'success' ? '#34a853' : 
                         type === 'error' ? '#ea4335' : 
                         type === 'warning' ? '#fbbc04' : 
                         '#1a73e8'};
            color: ${type === 'warning' ? '#333' : 'white'};
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            margin-bottom: 8px;
            animation: slideInRight 0.4s ease-out;
            min-width: 280px;
            max-width: 450px;
            position: relative;
        `;
        
        const closeBtn = notification.querySelector('.notification-close');
        if (closeBtn) {
            closeBtn.style.cssText = `
                background: none;
                border: none;
                color: ${type === 'warning' ? '#333' : 'white'};
                font-size: 20px;
                cursor: pointer;
                padding: 0 4px;
                opacity: 0.7;
                transition: opacity 0.3s ease;
                margin-left: auto;
            `;
            closeBtn.addEventListener('mouseenter', () => {
                closeBtn.style.opacity = '1';
            });
            closeBtn.addEventListener('mouseleave', () => {
                closeBtn.style.opacity = '0.7';
            });
        }
        
        container.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.4s ease-in';
            setTimeout(() => notification.remove(), 400);
        }, duration);
    };
    
    function createNotificationContainer() {
        const container = document.createElement('div');
        container.id = 'notification-container';
        container.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            z-index: 9999;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            max-width: 100%;
            pointer-events: none;
        `;
        container.addEventListener('click', (e) => {
            if (e.target.closest('.notification')) {
                e.stopPropagation();
            }
        });
        document.body.appendChild(container);
        return container;
    }
    
    // Add animation styles if not exists
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        .notification {
            pointer-events: auto;
        }
    `;
    document.head.appendChild(style);
})();