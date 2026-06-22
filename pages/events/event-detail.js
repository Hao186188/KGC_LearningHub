// pages/events/event-detail.js
(function() {
    'use strict';
    
    let eventId = null;
    let eventData = null;
    
    function initEventDetail(data) {
        eventId = data?.id || window.location.pathname.split('/').pop();
        if (!eventId) {
            showNotification('Không tìm thấy sự kiện', 'error');
            return;
        }
        loadEventDetail();
    }
    
    function loadEventDetail() {
        const events = storage.get('events') || [];
        eventData = events.find(e => e.id === eventId);
        
        if (!eventData) {
            showNotification('Không tìm thấy sự kiện', 'error');
            return;
        }
        
        // Update UI
        document.getElementById('event-title').textContent = eventData.title;
        document.getElementById('event-date').textContent = new Date(eventData.startTime).toLocaleDateString('vi-VN');
        document.getElementById('event-time').textContent = 
            `${new Date(eventData.startTime).toLocaleTimeString('vi-VN')} - ${new Date(eventData.endTime).toLocaleTimeString('vi-VN')}`;
        document.getElementById('event-location').textContent = eventData.location || 'Chưa xác định';
        document.getElementById('event-participants').textContent = 
            `${eventData.registered || 0}/${eventData.maxParticipants || 0} người`;
        document.getElementById('event-description').textContent = eventData.description || 'Không có mô tả';
        
        // Banner
        const banner = document.getElementById('event-banner');
        if (eventData.color) {
            banner.style.background = `linear-gradient(135deg, ${eventData.color} 0%, ${eventData.color}dd 100%)`;
        }
        if (eventData.icon) {
            banner.innerHTML = `<i class="fas ${eventData.icon}" style="font-size: 48px;"></i>`;
        }
    }
    
    window.registerEvent = function() {
        if (!eventData) return;
        
        if (eventData.registered >= eventData.maxParticipants) {
            showNotification('Sự kiện đã đủ số lượng người tham gia', 'warning');
            return;
        }
        
        const user = storage.get('user');
        if (!user) {
            showNotification('Vui lòng đăng nhập để đăng ký', 'warning');
            setTimeout(() => {
                window.router?.navigate('/login');
            }, 1500);
            return;
        }
        
        eventData.registered = (eventData.registered || 0) + 1;
        const events = storage.get('events') || [];
        const index = events.findIndex(e => e.id === eventId);
        if (index > -1) {
            events[index] = eventData;
            storage.set('events', events);
        }
        
        document.getElementById('event-participants').textContent = 
            `${eventData.registered}/${eventData.maxParticipants} người`;
        showNotification('Đăng ký tham gia sự kiện thành công!', 'success');
    };
    
    window.initComponent = initEventDetail;
})();