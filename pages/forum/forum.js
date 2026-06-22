// pages/forum/forum.js
(function() {
    'use strict';
    
    let currentCategory = 'all';
    let currentPage = 1;
    const perPage = 8;
    let allTopics = [];
    
    function initForum() {
        loadTopics();
        setupCategoryFilter();
    }
    
    function loadTopics(page = 1) {
        // Mock data
        const mockTopics = generateMockTopics();
        allTopics = mockTopics;
        
        // Filter by category
        let filtered = allTopics;
        if (currentCategory !== 'all') {
            filtered = allTopics.filter(t => t.category === currentCategory);
        }
        
        // Paginate
        const start = (page - 1) * perPage;
        const end = start + perPage;
        const paginated = filtered.slice(start, end);
        
        const list = document.getElementById('forum-topics');
        
        if (paginated.length === 0) {
            list.innerHTML = `
                <div class="empty-state" style="text-align: center; padding: 60px 0;">
                    <i class="fas fa-comments" style="font-size: 48px; color: var(--text-secondary); opacity: 0.3;"></i>
                    <h3 style="margin: 16px 0 8px;">Chưa có chủ đề</h3>
                    <p style="color: var(--text-secondary);">Hãy là người đầu tiên tạo chủ đề thảo luận!</p>
                </div>
            `;
            document.getElementById('forum-pagination').innerHTML = '';
            return;
        }
        
        list.innerHTML = paginated.map(topic => `
            <div class="topic-item" onclick="viewTopic('${topic.id}')">
                <div class="topic-icon">
                    <i class="fas ${topic.icon}"></i>
                </div>
                <div class="topic-content">
                    <div class="topic-title">${topic.title}</div>
                    <div class="topic-meta">
                        <span><i class="fas fa-user"></i> ${topic.author}</span>
                        <span><i class="fas fa-clock"></i> ${formatDate(topic.createdAt)}</span>
                        <span><i class="fas fa-tag"></i> ${topic.category}</span>
                    </div>
                </div>
                <div class="topic-stats">
                    <div>
                        <span class="number">${topic.replies}</span>
                        <span>Phản hồi</span>
                    </div>
                    <div>
                        <span class="number">${topic.views}</span>
                        <span>Lượt xem</span>
                    </div>
                </div>
                ${topic.isPinned ? '<span class="topic-badge pinned"><i class="fas fa-thumbtack"></i> Ghim</span>' : ''}
                ${topic.isHot ? '<span class="topic-badge hot">🔥 Hot</span>' : ''}
            </div>
        `).join('');
        
        updatePagination(filtered.length, page);
    }
    
    function generateMockTopics() {
        const categories = ['Thảo luận tự do', 'Công nghệ', 'Học tập', 'Câu lạc bộ', 'Đoàn hội'];
        const authors = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D'];
        const topics = [
            { title: 'Kinh nghiệm học lập trình web', icon: 'fa-code' },
            { title: 'Chia sẻ tài liệu ôn thi cuối kỳ', icon: 'fa-book' },
            { title: 'Tuyển thành viên CLB CNTT', icon: 'fa-users' },
            { title: 'Hoạt động tình nguyện sắp tới', icon: 'fa-heart' },
            { title: 'Thảo luận về AI và tương lai', icon: 'fa-robot' },
            { title: 'Kinh nghiệm phỏng vấn thực tập', icon: 'fa-briefcase' },
            { title: 'Góc tâm sự sinh viên', icon: 'fa-comment' },
            { title: 'Chia sẻ khóa học online hay', icon: 'fa-graduation-cap' }
        ];
        
        return topics.map((t, i) => ({
            id: 'topic_' + (i + 1),
            title: t.title,
            icon: t.icon,
            category: categories[i % categories.length],
            author: authors[i % authors.length],
            replies: Math.floor(Math.random() * 100) + 5,
            views: Math.floor(Math.random() * 500) + 50,
            isPinned: i < 2,
            isHot: i < 3,
            createdAt: new Date(Date.now() - i * 12 * 60 * 60 * 1000).toISOString()
        }));
    }
    
    function setupCategoryFilter() {
        const buttons = document.querySelectorAll('.forum-categories .category-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', function() {
                buttons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentCategory = this.dataset.category;
                currentPage = 1;
                loadTopics(currentPage);
            });
        });
    }
    
    function updatePagination(total, currentPage) {
        const totalPages = Math.ceil(total / perPage);
        const pagination = document.getElementById('forum-pagination');
        
        if (totalPages <= 1) {
            pagination.innerHTML = '';
            return;
        }
        
        let html = `<button class="btn btn-sm btn-outline" onclick="changeForumPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>`;
        
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="btn btn-sm ${i === currentPage ? 'btn-primary' : 'btn-outline'}" onclick="changeForumPage(${i})">${i}</button>`;
        }
        
        html += `<button class="btn btn-sm btn-outline" onclick="changeForumPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}><i class="fas fa-chevron-right"></i></button>`;
        
        pagination.innerHTML = html;
    }
    
    window.changeForumPage = function(page) {
        const filtered = allTopics.filter(t => currentCategory === 'all' || t.category === currentCategory);
        const totalPages = Math.ceil(filtered.length / perPage);
        if (page < 1 || page > totalPages) return;
        currentPage = page;
        loadTopics(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    window.viewTopic = function(id) {
        showNotification('Đang mở chủ đề...', 'info');
    };
    
    window.createTopic = function() {
        showNotification('Đang mở trình tạo chủ đề...', 'info');
    };
    
    // Initialize
    window.initForum = initForum;
    window.initComponent = initForum;
})();