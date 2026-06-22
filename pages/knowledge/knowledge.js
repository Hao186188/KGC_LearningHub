// pages/knowledge/knowledge.js
(function() {
    'use strict';
    
    let currentCategory = 'all';
    let currentPage = 1;
    const perPage = 6;
    let allArticles = [];
    
    function initKnowledge() {
        loadArticles();
        setupCategoryFilter();
        setupSearch();
    }
    
    function loadArticles(page = 1) {
        // Mock data - in real app, fetch from API
        const mockArticles = generateMockArticles();
        allArticles = mockArticles;
        
        // Filter by category
        let filtered = allArticles;
        if (currentCategory !== 'all') {
            filtered = allArticles.filter(a => a.category === currentCategory);
        }
        
        // Paginate
        const start = (page - 1) * perPage;
        const end = start + perPage;
        const paginated = filtered.slice(start, end);
        
        const grid = document.getElementById('knowledge-articles');
        
        if (paginated.length === 0) {
            grid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 60px 0;">
                    <i class="fas fa-file-alt" style="font-size: 48px; color: var(--text-secondary); opacity: 0.3;"></i>
                    <h3 style="margin: 16px 0 8px;">Chưa có bài viết</h3>
                    <p style="color: var(--text-secondary);">Hãy là người đầu tiên chia sẻ kiến thức!</p>
                </div>
            `;
            document.getElementById('knowledge-pagination').innerHTML = '';
            return;
        }
        
        grid.innerHTML = paginated.map(article => `
            <div class="article-card hover-lift" onclick="viewArticle('${article.id}')">
                <span class="article-category">${article.category}</span>
                <h3 class="article-title">${article.title}</h3>
                <p class="article-excerpt">${article.excerpt}</p>
                <div class="article-meta">
                    <div class="author">
                        <img src="${article.avatar || 'assets/images/avatars/default.png'}" alt="${article.author}">
                        <span>${article.author}</span>
                    </div>
                    <div class="stats">
                        <span><i class="fas fa-eye"></i> ${article.views}</span>
                        <span><i class="fas fa-heart" style="color: #ea4335;"></i> ${article.likes}</span>
                        <span><i class="fas fa-clock"></i> ${formatDate(article.createdAt)}</span>
                    </div>
                </div>
            </div>
        `).join('');
        
        updatePagination(filtered.length, page);
    }
    
    function generateMockArticles() {
        const categories = ['Học tập', 'Thực tập', 'Phỏng vấn', 'Lập trình', 'Mạng máy tính', 'An ninh mạng', 'AI'];
        const authors = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D', 'Hoàng Văn E'];
        const titles = [
            '10 mẹo học lập trình hiệu quả cho người mới',
            'Kinh nghiệm thực tập tại FPT Software',
            'Hướng dẫn chuẩn bị phỏng vấn vị trí Developer',
            'Tổng quan về Machine Learning và ứng dụng',
            'Cách bảo mật website cơ bản',
            'Lộ trình học Python từ cơ bản đến nâng cao',
            'Kinh nghiệm làm đồ án tốt nghiệp',
            'Các kỹ năng cần có của một lập trình viên',
            'Hướng dẫn cài đặt và cấu hình mạng LAN',
            'Tìm hiểu về AI và tương lai công nghệ'
        ];
        
        const articles = [];
        for (let i = 0; i < 15; i++) {
            articles.push({
                id: 'art_' + (i + 1),
                title: titles[i % titles.length],
                excerpt: `Nội dung tóm tắt của bài viết về ${titles[i % titles.length].toLowerCase()}. Đây là những kinh nghiệm quý báu mà tôi đã tích lũy được trong quá trình học tập và làm việc.`,
                category: categories[i % categories.length],
                author: authors[i % authors.length],
                avatar: null,
                views: Math.floor(Math.random() * 500) + 50,
                likes: Math.floor(Math.random() * 200) + 10,
                createdAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString()
            });
        }
        return articles;
    }
    
    function setupCategoryFilter() {
        const buttons = document.querySelectorAll('.category-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', function() {
                buttons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentCategory = this.dataset.category;
                currentPage = 1;
                loadArticles(currentPage);
            });
        });
    }
    
    function setupSearch() {
        const searchInput = document.getElementById('knowledge-search');
        let timeout;
        
        searchInput.addEventListener('input', function() {
            clearTimeout(timeout);
            timeout = setTimeout(() => {
                const query = this.value.toLowerCase();
                if (query.length === 0) {
                    loadArticles(currentPage);
                    return;
                }
                
                const filtered = allArticles.filter(a => 
                    a.title.toLowerCase().includes(query) ||
                    a.excerpt.toLowerCase().includes(query) ||
                    a.category.toLowerCase().includes(query)
                );
                
                const grid = document.getElementById('knowledge-articles');
                grid.innerHTML = filtered.map(article => `
                    <div class="article-card hover-lift" onclick="viewArticle('${article.id}')">
                        <span class="article-category">${article.category}</span>
                        <h3 class="article-title">${article.title}</h3>
                        <p class="article-excerpt">${article.excerpt}</p>
                        <div class="article-meta">
                            <div class="author">
                                <img src="${article.avatar || 'assets/images/avatars/default.png'}" alt="${article.author}">
                                <span>${article.author}</span>
                            </div>
                            <div class="stats">
                                <span><i class="fas fa-eye"></i> ${article.views}</span>
                                <span><i class="fas fa-heart" style="color: #ea4335;"></i> ${article.likes}</span>
                                <span><i class="fas fa-clock"></i> ${formatDate(article.createdAt)}</span>
                            </div>
                        </div>
                    </div>
                `).join('');
                
                document.getElementById('knowledge-pagination').innerHTML = '';
            }, 300);
        });
    }
    
    function updatePagination(total, currentPage) {
        const totalPages = Math.ceil(total / perPage);
        const pagination = document.getElementById('knowledge-pagination');
        
        if (totalPages <= 1) {
            pagination.innerHTML = '';
            return;
        }
        
        let html = `<button class="btn btn-sm btn-outline" onclick="changeKnowledgePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>`;
        
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="btn btn-sm ${i === currentPage ? 'btn-primary' : 'btn-outline'}" onclick="changeKnowledgePage(${i})">${i}</button>`;
        }
        
        html += `<button class="btn btn-sm btn-outline" onclick="changeKnowledgePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}><i class="fas fa-chevron-right"></i></button>`;
        
        pagination.innerHTML = html;
    }
    
    window.changeKnowledgePage = function(page) {
        const totalPages = Math.ceil(allArticles.filter(a => currentCategory === 'all' || a.category === currentCategory).length / perPage);
        if (page < 1 || page > totalPages) return;
        currentPage = page;
        loadArticles(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    window.viewArticle = function(id) {
        showNotification('Đang mở bài viết...', 'info');
        // In real app, navigate to article detail
    };
    
    window.createArticle = function() {
        showNotification('Đang mở trình soạn thảo bài viết...', 'info');
        // In real app, open create article page
    };
    
    // Initialize
    window.initKnowledge = initKnowledge;
    
    // Override component initialization
    window.initComponent = initKnowledge;
})();