// pages/qa/qa.js
(function() {
    'use strict';
    
    let currentFilter = 'newest';
    let currentCategory = 'all';
    let currentPage = 1;
    const perPage = 8;
    let allQuestions = [];
    
    function initQA() {
        loadQuestions();
        setupFilters();
        setupCategoryFilter();
    }
    
    function loadQuestions(page = 1) {
        // Mock data
        const mockQuestions = generateMockQuestions();
        allQuestions = mockQuestions;
        
        // Apply filters
        let filtered = allQuestions;
        if (currentCategory !== 'all') {
            filtered = allQuestions.filter(q => q.category === currentCategory);
        }
        
        if (currentFilter === 'unanswered') {
            filtered = filtered.filter(q => q.answers === 0);
        } else if (currentFilter === 'votes') {
            filtered = filtered.sort((a, b) => b.votes - a.votes);
        } else {
            filtered = filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }
        
        // Paginate
        const start = (page - 1) * perPage;
        const end = start + perPage;
        const paginated = filtered.slice(start, end);
        
        const list = document.getElementById('qa-questions');
        
        if (paginated.length === 0) {
            list.innerHTML = `
                <div class="empty-state" style="text-align: center; padding: 60px 0;">
                    <i class="fas fa-question-circle" style="font-size: 48px; color: var(--text-secondary); opacity: 0.3;"></i>
                    <h3 style="margin: 16px 0 8px;">Chưa có câu hỏi</h3>
                    <p style="color: var(--text-secondary);">Hãy là người đầu tiên đặt câu hỏi!</p>
                </div>
            `;
            document.getElementById('qa-pagination').innerHTML = '';
            return;
        }
        
        list.innerHTML = paginated.map(question => `
            <div class="question-item" onclick="viewQuestion('${question.id}')">
                <div class="question-votes">
                    <span class="count">${question.votes}</span>
                    <span class="label">Bình chọn</span>
                </div>
                <div class="question-content">
                    <div class="question-title">${question.title}</div>
                    <div class="question-excerpt">${question.excerpt}</div>
                    <div class="question-meta">
                        <span><i class="fas fa-user"></i> ${question.author}</span>
                        <span><i class="fas fa-clock"></i> ${formatDate(question.createdAt)}</span>
                        <span><i class="fas fa-comment"></i> ${question.answers} trả lời</span>
                        <span><i class="fas fa-eye"></i> ${question.views} lượt xem</span>
                    </div>
                    <div class="question-tags">
                        ${question.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
                    </div>
                </div>
                <span class="question-status ${question.answers > 0 ? 'answered' : 'unanswered'}">
                    ${question.answers > 0 ? '✓ Đã trả lời' : 'Chưa trả lời'}
                </span>
            </div>
        `).join('');
        
        updatePagination(filtered.length, page);
    }
    
    function generateMockQuestions() {
        const categories = ['Học tập', 'Công nghệ', 'Nhà trường', 'Thực tập', 'Việc làm'];
        const authors = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D'];
        const tags = ['Java', 'Python', 'React', 'SQL', 'Mạng', 'AI', 'Kinh nghiệm'];
        const titles = [
            'Làm thế nào để học lập trình hiệu quả?',
            'Có nên học thêm ngoại ngữ khi học CNTT?',
            'Thủ tục đăng ký thực tập tại doanh nghiệp?',
            'Kinh nghiệm phỏng vấn vị trí Fresher?',
            'Máy tính bị chậm đột ngột phải làm sao?',
            'Cách viết báo cáo thực tập chuyên nghiệp?',
            'Nên chọn chuyên ngành nào trong CNTT?',
            'Làm sao để cân bằng giữa học và làm thêm?'
        ];
        
        return titles.map((t, i) => ({
            id: 'q_' + (i + 1),
            title: t,
            excerpt: `Câu hỏi chi tiết về "${t}". Tôi đang gặp vấn đề này và cần sự giúp đỡ từ các bạn sinh viên khác.`,
            category: categories[i % categories.length],
            author: authors[i % authors.length],
            votes: Math.floor(Math.random() * 30) + 1,
            answers: Math.floor(Math.random() * 10),
            views: Math.floor(Math.random() * 200) + 20,
            tags: [tags[i % tags.length], tags[(i + 1) % tags.length]],
            createdAt: new Date(Date.now() - i * 8 * 60 * 60 * 1000).toISOString()
        }));
    }
    
    function setupFilters() {
        const buttons = document.querySelectorAll('.filter-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', function() {
                buttons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilter = this.dataset.filter;
                currentPage = 1;
                loadQuestions(currentPage);
            });
        });
    }
    
    function setupCategoryFilter() {
        const select = document.getElementById('qa-category-filter');
        if (select) {
            select.addEventListener('change', function() {
                currentCategory = this.value;
                currentPage = 1;
                loadQuestions(currentPage);
            });
        }
    }
    
    function updatePagination(total, currentPage) {
        const totalPages = Math.ceil(total / perPage);
        const pagination = document.getElementById('qa-pagination');
        
        if (totalPages <= 1) {
            pagination.innerHTML = '';
            return;
        }
        
        let html = `<button class="btn btn-sm btn-outline" onclick="changeQAPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>`;
        
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="btn btn-sm ${i === currentPage ? 'btn-primary' : 'btn-outline'}" onclick="changeQAPage(${i})">${i}</button>`;
        }
        
        html += `<button class="btn btn-sm btn-outline" onclick="changeQAPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}><i class="fas fa-chevron-right"></i></button>`;
        
        pagination.innerHTML = html;
    }
    
    window.changeQAPage = function(page) {
        let filtered = allQuestions;
        if (currentCategory !== 'all') {
            filtered = allQuestions.filter(q => q.category === currentCategory);
        }
        if (currentFilter === 'unanswered') {
            filtered = filtered.filter(q => q.answers === 0);
        }
        const totalPages = Math.ceil(filtered.length / perPage);
        if (page < 1 || page > totalPages) return;
        currentPage = page;
        loadQuestions(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    window.viewQuestion = function(id) {
        showNotification('Đang mở câu hỏi...', 'info');
    };
    
    window.askQuestion = function() {
        showNotification('Đang mở trình đặt câu hỏi...', 'info');
    };
    
    // Initialize
    window.initQA = initQA;
    window.initComponent = initQA;
})();