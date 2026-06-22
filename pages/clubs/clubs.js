// pages/clubs/clubs.js
(function() {
    'use strict';
    
    function initClubs() {
        loadClubs();
    }
    
    function loadClubs() {
        const mockClubs = generateMockClubs();
        
        const grid = document.getElementById('clubs-grid');
        
        grid.innerHTML = mockClubs.map(club => `
            <div class="club-card hover-lift">
                <div class="club-image" style="background: linear-gradient(135deg, ${club.color} 0%, ${club.color}dd 100%);">
                    <i class="fas ${club.icon}"></i>
                </div>
                <div class="club-body">
                    <span class="club-category">${club.category}</span>
                    <h3 class="club-name">${club.name}</h3>
                    <p class="club-description">${club.description}</p>
                    <div class="club-meta">
                        <span><i class="fas fa-user-tie"></i> Chủ nhiệm: ${club.president}</span>
                        <span><i class="fas fa-users"></i> ${club.members} thành viên</span>
                        <span><i class="fas fa-calendar-alt"></i> ${club.meetingTime}</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${club.location}</span>
                    </div>
                    <div class="club-actions">
                        <button class="btn btn-primary" onclick="joinClub('${club.id}')">
                            <i class="fas fa-user-plus"></i> Tham gia
                        </button>
                        <button class="btn btn-outline" onclick="viewClub('${club.id}')">
                            <i class="fas fa-info-circle"></i> Chi tiết
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    function generateMockClubs() {
        return [
            {
                id: 'club_1',
                name: 'CLB Công nghệ thông tin',
                description: 'Nơi giao lưu, học hỏi và phát triển các kỹ năng về công nghệ thông tin, lập trình và mạng máy tính',
                category: 'CNTT',
                president: 'Nguyễn Văn A',
                members: 45,
                meetingTime: 'Thứ 7 hàng tuần, 14:00 - 17:00',
                location: 'Phòng IT Lab',
                icon: 'fa-laptop-code',
                color: '#1a73e8'
            },
            {
                id: 'club_2',
                name: 'CLB Tiếng Anh',
                description: 'Rèn luyện kỹ năng tiếng Anh thông qua các hoạt động giao tiếp, thảo luận và các buổi học nhóm',
                category: 'Ngoại ngữ',
                president: 'Trần Thị B',
                members: 38,
                meetingTime: 'Thứ 4 hàng tuần, 18:00 - 20:00',
                location: 'Phòng Ngoại ngữ',
                icon: 'fa-language',
                color: '#34a853'
            },
            {
                id: 'club_3',
                name: 'CLB Kỹ năng mềm',
                description: 'Phát triển các kỹ năng thuyết trình, làm việc nhóm, lãnh đạo và giao tiếp hiệu quả',
                category: 'Phát triển bản thân',
                president: 'Lê Văn C',
                members: 30,
                meetingTime: 'Thứ 5 hàng tuần, 15:00 - 17:00',
                location: 'Phòng Hội thảo',
                icon: 'fa-handshake',
                color: '#fbbc04'
            },
            {
                id: 'club_4',
                name: 'CLB Thể thao',
                description: 'Nơi tập luyện và thi đấu các môn thể thao như bóng đá, bóng chuyền, cầu lông và bơi lội',
                category: 'Thể thao',
                president: 'Phạm Thị D',
                members: 55,
                meetingTime: 'Thứ 3 và Thứ 6 hàng tuần, 16:00 - 18:00',
                location: 'Sân thể thao trường',
                icon: 'fa-running',
                color: '#ea4335'
            },
            {
                id: 'club_5',
                name: 'CLB Âm nhạc',
                description: 'Giao lưu, học hỏi và biểu diễn các tác phẩm âm nhạc, phát triển năng khiếu nghệ thuật',
                category: 'Nghệ thuật',
                president: 'Hoàng Văn E',
                members: 25,
                meetingTime: 'Thứ 7 hàng tuần, 09:00 - 12:00',
                location: 'Phòng Âm nhạc',
                icon: 'fa-music',
                color: '#9c27b0'
            },
            {
                id: 'club_6',
                name: 'CLB Nhiếp ảnh',
                description: 'Khám phá nghệ thuật nhiếp ảnh, chia sẻ kỹ thuật chụp ảnh và tổ chức các buổi đi thực tế',
                category: 'Nghệ thuật',
                president: 'Vũ Thị F',
                members: 20,
                meetingTime: 'Chủ nhật hàng tuần, 08:00 - 12:00',
                location: 'Điểm hẹn trong thành phố',
                icon: 'fa-camera',
                color: '#ff6d00'
            }
        ];
    }
    
    window.joinClub = function(id) {
        const club = generateMockClubs().find(c => c.id === id);
        if (club) {
            showNotification(`Đã gửi yêu cầu tham gia ${club.name}`, 'success');
        }
    };
    
    window.viewClub = function(id) {
        showNotification('Đang mở chi tiết câu lạc bộ...', 'info');
    };
    
    // Initialize
    window.initClubs = initClubs;
    window.initComponent = initClubs;
})();