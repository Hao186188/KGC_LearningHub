// pages/library/library.js
(function() {
    'use strict';
    
    let currentCategory = 'all';
    
    function initLibrary() {
        loadVideos();
        setupCategories();
    }
    
    function loadVideos() {
        const mockVideos = generateMockVideos();
        
        let filtered = mockVideos;
        if (currentCategory !== 'all') {
            filtered = mockVideos.filter(v => v.category === currentCategory);
        }
        
        const grid = document.getElementById('videos-grid');
        
        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 60px 0;">
                    <i class="fas fa-video" style="font-size: 48px; color: var(--text-secondary); opacity: 0.3;"></i>
                    <h3 style="margin: 16px 0 8px;">Chưa có video</h3>
                    <p style="color: var(--text-secondary);">Chưa có video nào trong danh mục này</p>
                </div>
            `;
            return;
        }
        
        grid.innerHTML = filtered.map(video => `
            <div class="video-card hover-lift">
                <div class="video-thumbnail" onclick="playVideo('${video.id}')">
                    <div style="background: linear-gradient(135deg, ${video.color} 0%, ${video.color}dd 100%); width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 48px; color: white; opacity: 0.8;">
                        <i class="fas ${video.icon}"></i>
                    </div>
                    <div class="play-icon">
                        <i class="fas fa-play"></i>
                    </div>
                    <span class="video-duration">${video.duration}</span>
                </div>
                <div class="video-body">
                    <span class="video-category">${video.category}</span>
                    <h3 class="video-title">${video.title}</h3>
                    <div class="video-meta">
                        <span><i class="fas fa-eye"></i> ${video.views} lượt xem</span>
                        <span><i class="fas fa-clock"></i> ${video.uploadDate}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    function generateMockVideos() {
        const categories = ['bai-giang', 'huong-dan', 'tutorial', 'ky-nang'];
        const categoryNames = {
            'bai-giang': 'Bài giảng',
            'huong-dan': 'Hướng dẫn',
            'tutorial': 'Tutorial',
            'ky-nang': 'Kỹ năng mềm'
        };
        const titles = [
            'Bài giảng Lập trình Java cơ bản',
            'Hướng dẫn cài đặt môi trường lập trình',
            'Tutorial React Native cho người mới',
            'Kỹ năng thuyết trình hiệu quả',
            'Bài giảng Mạng máy tính',
            'Hướng dẫn sử dụng Git và GitHub',
            'Tutorial Python cho Data Science',
            'Kỹ năng viết CV và phỏng vấn'
        ];
        const durations = ['45:20', '30:15', '1:15:30', '25:40', '50:10', '35:25', '1:30:00', '20:15'];
        
        return titles.map((t, i) => ({
            id: 'vid_' + (i + 1),
            title: t,
            category: categories[i % categories.length],
            categoryName: categoryNames[categories[i % categories.length]],
            duration: durations[i % durations.length],
            views: Math.floor(Math.random() * 1000) + 100,
            uploadDate: new Date(Date.now() - i * 5 * 24 * 60 * 60 * 1000).toLocaleDateString('vi-VN'),
            icon: ['fa-play-circle', 'fa-code', 'fa-database', 'fa-users'][i % 4],
            color: ['#1a73e8', '#34a853', '#fbbc04', '#ea4335', '#9c27b0', '#ff6d00'][i % 6]
        }));
    }
    
    function setupCategories() {
        const buttons = document.querySelectorAll('.library-categories .category-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', function() {
                buttons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentCategory = this.dataset.category;
                loadVideos();
            });
        });
    }
    
    window.playVideo = function(id) {
        showNotification('Đang mở video...', 'info');
    };
    
    // Initialize
    window.initLibrary = initLibrary;
    window.initComponent = initLibrary;
})();