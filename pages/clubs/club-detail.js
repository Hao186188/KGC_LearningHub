// pages/clubs/club-detail.js
(function() {
    'use strict';
    
    let clubId = null;
    let clubData = null;
    
    function initClubDetail(data) {
        clubId = data?.id || window.location.pathname.split('/').pop();
        if (!clubId) {
            showNotification('Không tìm thấy câu lạc bộ', 'error');
            return;
        }
        loadClubDetail();
    }
    
    function loadClubDetail() {
        // Mock data - in real app, fetch from API
        const mockClubs = [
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
            }
        ];
        
        clubData = mockClubs.find(c => c.id === clubId);
        
        if (!clubData) {
            showNotification('Không tìm thấy câu lạc bộ', 'error');
            return;
        }
        
        // Update UI
        document.getElementById('club-name').textContent = clubData.name;
        document.getElementById('club-president').textContent = clubData.president;
        document.getElementById('club-members').textContent = clubData.members;
        document.getElementById('club-meeting').textContent = clubData.meetingTime;
        document.getElementById('club-location').textContent = clubData.location;
        document.getElementById('club-description').textContent = clubData.description;
        
        // Banner
        const banner = document.getElementById('club-banner');
        if (clubData.color) {
            banner.style.background = `linear-gradient(135deg, ${clubData.color} 0%, ${clubData.color}dd 100%)`;
        }
        if (clubData.icon) {
            banner.innerHTML = `<i class="fas ${clubData.icon}" style="font-size: 48px;"></i>`;
        }
    }
    
    window.joinClub = function() {
        const user = storage.get('user');
        if (!user) {
            showNotification('Vui lòng đăng nhập để tham gia CLB', 'warning');
            setTimeout(() => {
                window.router?.navigate('/login');
            }, 1500);
            return;
        }
        
        showNotification(`Đã gửi yêu cầu tham gia ${clubData?.name || 'câu lạc bộ'}`, 'success');
    };
    
    window.initComponent = initClubDetail;
})();