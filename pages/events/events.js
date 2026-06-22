// pages/events/events.js
(function() {
    'use strict';
    
    let currentTab = 'upcoming';
    let allEvents = [];
    
    function initEvents() {
        loadEvents();
        setupTabs();
    }
    
    function loadEvents() {
        // Mock data
        const mockEvents = generateMockEvents();
        allEvents = mockEvents;
        
        // Filter by tab
        let filtered = allEvents.filter(e => e.status === currentTab);
        
        const grid = document.getElementById('events-grid');
        
        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 60px 0;">
                    <i class="fas fa-calendar" style="font-size: 48px; color: var(--text-secondary); opacity: 0.3;"></i>
                    <h3 style="margin: 16px 0 8px;">Không có sự kiện</h3>
                    <p style="color: var(--text-secondary);">Chưa có sự kiện nào trong danh mục này</p>
                </div>
            `;
            return;
        }
        
        grid.innerHTML = filtered.map(event => `
            <div class="event-card hover-lift">
                <div class="event-image" style="background: linear-gradient(135deg, ${event.color} 0%, ${event.color}dd 100%); display: flex; align-items: center; justify-content: center; font-size: 48px; color: white;">
                    <i class="fas ${event.icon}"></i>
                </div>
                <div class="event-body">
                    <span class="event-status ${event.status}">${event.status === 'upcoming' ? 'Sắp diễn ra' : event.status === 'ongoing' ? 'Đang diễn ra' : 'Đã kết thúc'}</span>
                    <h3 class="event-title">${event.title}</h3>
                    <p class="event-description">${event.description}</p>
                    <div class="event-meta">
                        <span><i class="fas fa-calendar-alt"></i> ${new Date(event.startTime).toLocaleDateString('vi-VN')}</span>
                        <span><i class="fas fa-clock"></i> ${new Date(event.startTime).toLocaleTimeString('vi-VN')} - ${new Date(event.endTime).toLocaleTimeString('vi-VN')}</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
                        ${event.maxParticipants ? `<span><i class="fas fa-users"></i> ${event.registered}/${event.maxParticipants} người tham gia</span>` : ''}
                    </div>
                    <div class="event-actions">
                        ${event.status !== 'past' ? `
                            <button class="btn btn-primary" onclick="registerEvent('${event.id}')">
                                <i class="fas fa-check"></i> Đăng ký
                            </button>
                        ` : ''}
                        <button class="btn btn-outline" onclick="viewEvent('${event.id}')">
                            <i class="fas fa-info-circle"></i> Chi tiết
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    function generateMockEvents() {
        const events = [
            {
                id: 'evt_1',
                title: 'Workshop Lập trình Web với React',
                description: 'Khám phá cách xây dựng ứng dụng web hiện đại với React và các công cụ liên quan',
                category: 'Workshop',
                location: 'Phòng A101 - Trường Cao đẳng Nghề Kiên Giang',
                startTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000),
                maxParticipants: 50,
                registered: 23,
                status: 'upcoming',
                icon: 'fa-code',
                color: '#1a73e8'
            },
            {
                id: 'evt_2',
                title: 'Seminar: AI và Tương lai Công nghệ',
                description: 'Thảo luận về tác động của AI trong cuộc sống và công việc tương lai',
                category: 'Seminar',
                location: 'Hội trường - Trường Cao đẳng Nghề Kiên Giang',
                startTime: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
                endTime: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000),
                maxParticipants: 100,
                registered: 67,
                status: 'upcoming',
                icon: 'fa-robot',
                color: '#34a853'
            },
            {
                id: 'evt_3',
                title: 'Cuộc thi Lập trình sinh viên KGC 2024',
                description: 'Cuộc thi lập trình dành cho sinh viên các khoa CNTT, Điện tử và Cơ khí',
                category: 'Cuộc thi',
                location: 'Phòng máy tính - Trường Cao đẳng Nghề Kiên Giang',
                startTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
                maxParticipants: 30,
                registered: 28,
                status: 'ongoing',
                icon: 'fa-trophy',
                color: '#fbbc04'
            },
            {
                id: 'evt_4',
                title: 'Ngày hội Tuyển dụng 2024',
                description: 'Cơ hội gặp gỡ và phỏng vấn với các doanh nghiệp hàng đầu',
                category: 'Tuyển dụng',
                location: 'Sân trường - Trường Cao đẳng Nghề Kiên Giang',
                startTime: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
                endTime: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000),
                maxParticipants: 200,
                registered: 145,
                status: 'upcoming',
                icon: 'fa-briefcase',
                color: '#ea4335'
            },
            {
                id: 'evt_5',
                title: 'Workshop Kỹ năng Phỏng vấn',
                description: 'Hướng dẫn cách chuẩn bị và vượt qua các vòng phỏng vấn xin việc',
                category: 'Workshop',
                location: 'Phòng B202 - Trường Cao đẳng Nghề Kiên Giang',
                startTime: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
                endTime: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000),
                maxParticipants: 40,
                registered: 38,
                status: 'past',
                icon: 'fa-handshake',
                color: '#9c27b0'
            }
        ];
        
        return events;
    }
    
    function setupTabs() {
        const buttons = document.querySelectorAll('.events-tabs .tab-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', function() {
                buttons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentTab = this.dataset.tab;
                loadEvents();
            });
        });
    }
    
    window.registerEvent = function(id) {
        const event = allEvents.find(e => e.id === id);
        if (event) {
            if (event.registered < event.maxParticipants) {
                event.registered++;
                loadEvents();
                showNotification('Đăng ký tham gia sự kiện thành công!', 'success');
            } else {
                showNotification('Sự kiện đã đủ số lượng người tham gia', 'warning');
            }
        }
    };
    
    window.viewEvent = function(id) {
        showNotification('Đang mở chi tiết sự kiện...', 'info');
    };
    
    // Initialize
    window.initEvents = initEvents;
    window.initComponent = initEvents;
})();