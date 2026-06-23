// assets/js/utils.js - Hoàn chỉnh
(function() {
    'use strict';
    
    // === DATE FORMAT ===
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
    
    // === GENERATE ID ===
    window.generateId = function() {
        return Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 9);
    };
    
    // === TEXT UTILITIES ===
    window.truncateText = function(text, maxLength = 100) {
        if (!text) return '';
        return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
    };
    
    window.capitalizeFirst = function(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    };
    
    // === FILE UTILITIES ===
    window.getFileExtension = function(filename) {
        if (!filename) return '';
        return filename.split('.').pop().toLowerCase();
    };
    
    window.getFileIcon = function(type) {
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
        return icons[type] || 'fa-file';
    };
    
    window.formatFileSize = function(bytes) {
        if (!bytes || bytes === 0) return '0 B';
        const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(1024));
        return (bytes / Math.pow(1024, i)).toFixed(2) + ' ' + sizes[i];
    };
    
    // === DEBOUNCE & THROTTLE ===
    window.debounce = function(func, wait = 300) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    };
    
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
    
    // === NOTIFICATION ===
    window.showNotification = function(message, type = 'info', duration = 3000) {
        const container = document.getElementById('notification-container') || createNotificationContainer();
        
        const colors = {
            success: '#34a853',
            error: '#ea4335',
            warning: '#fbbc04',
            info: '#1a73e8'
        };
        
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        
        const el = document.createElement('div');
        el.className = `notification-${type}`;
        el.innerHTML = `
            <i class="fas ${icons[type]}"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">&times;</button>
        `;
        el.style.cssText = `
            display: flex; 
            align-items: center; 
            gap: 12px;
            padding: 12px 20px; 
            background: ${colors[type]}; 
            color: ${type === 'warning' ? '#333' : 'white'};
            border-radius: 8px; 
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            margin-bottom: 8px; 
            animation: slideInRight 0.3s ease-out;
            min-width: 280px; 
            max-width: 450px;
        `;
        
        const closeBtn = el.querySelector('button');
        closeBtn.style.cssText = `
            background: none; 
            border: none; 
            color: inherit;
            font-size: 20px; 
            cursor: pointer; 
            margin-left: auto; 
            opacity: 0.7;
            padding: 0 4px;
        `;
        closeBtn.addEventListener('mouseenter', () => closeBtn.style.opacity = '1');
        closeBtn.addEventListener('mouseleave', () => closeBtn.style.opacity = '0.7');
        
        container.appendChild(el);
        
        setTimeout(() => {
            el.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => el.remove(), 300);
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
            pointer-events: none;
            max-width: 100%;
        `;
        container.addEventListener('click', e => {
            if (e.target.closest('.notification-success, .notification-error, .notification-warning, .notification-info')) {
                e.stopPropagation();
            }
        });
        document.body.appendChild(container);
        
        // Add animation styles if not exists
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
                .notification-success, .notification-error, .notification-warning, .notification-info {
                    pointer-events: auto;
                }
            `;
            document.head.appendChild(style);
        }
        
        return container;
    }
    
    // === DOM UTILITIES ===
    window.$ = function(selector, context = document) {
        return context.querySelector(selector);
    };
    
    window.$$ = function(selector, context = document) {
        return [...context.querySelectorAll(selector)];
    };
    
    window.on = function(element, event, handler) {
        if (typeof element === 'string') {
            element = document.querySelector(element);
        }
        if (element) {
            element.addEventListener(event, handler);
        }
    };
    
    // === VALIDATION ===
    window.isEmail = function(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };
    
    window.isMSSV = function(mssv) {
        return /^CDK\d{5}$/.test(mssv);
    };
    
    window.isPhone = function(phone) {
        return /^[0-9]{10,11}$/.test(phone);
    };
    
    // === COLOR UTILITIES ===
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
    
    window.getRoleName = function(role) {
        const names = {
            'admin': 'Quản trị viên',
            'teacher': 'Giảng viên',
            'student': 'Sinh viên'
        };
        return names[role] || 'Sinh viên';
    };
    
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
    
    // Đảm bảo các hàm được export
    console.log('Utils loaded successfully');
})();