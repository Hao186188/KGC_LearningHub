// pages/confession/confession.js - Hoàn chỉnh
(function() {
    'use strict';
    
    let currentCategory = 'all';
    let currentPage = 1;
    const perPage = 6;
    let allConfessions = [];
    
    function initConfession() {
        loadConfessions();
        setupCategoryFilter();
    }
    
    function loadConfessions(page = 1) {
        // Mock data
        const mockConfessions = generateMockConfessions();
        allConfessions = mockConfessions;
        
        // Filter by category
        let filtered = allConfessions;
        if (currentCategory !== 'all') {
            filtered = allConfessions.filter(c => c.category === currentCategory);
        }
        
        // Paginate
        const start = (page - 1) * perPage;
        const end = start + perPage;
        const paginated = filtered.slice(start, end);
        
        const grid = document.getElementById('confession-list');
        if (!grid) return;
        
        if (paginated.length === 0) {
            grid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <i class="fas fa-heart"></i>
                    <h3>Chưa có confession</h3>
                    <p>Hãy là người đầu tiên chia sẻ tâm sự!</p>
                </div>
            `;
            document.getElementById('confession-pagination').innerHTML = '';
            return;
        }
        
        grid.innerHTML = paginated.map(confession => {
            // Sử dụng formatDate từ window
            const dateStr = typeof window.formatDate === 'function' 
                ? window.formatDate(confession.createdAt) 
                : confession.createdAt || 'N/A';
            
            return `
                <div class="confession-card">
                    <div class="confession-header-card">
                        <span class="confession-category-badge">${confession.category || 'Khác'}</span>
                        <span class="confession-anonymous">
                            <i class="fas fa-user-secret"></i> Ẩn danh
                        </span>
                    </div>
                    <p class="confession-content">${confession.content || 'Nội dung trống'}</p>
                    <div class="confession-footer">
                        <div class="confession-actions">
                            <button onclick="likeConfession('${confession.id}')" class="${confession.isLiked ? 'liked' : ''}">
                                <i class="fas fa-heart"></i> ${confession.likes || 0}
                            </button>
                            <button onclick="commentConfession('${confession.id}')">
                                <i class="fas fa-comment"></i> ${confession.comments || 0}
                            </button>
                        </div>
                        <span class="confession-time"><i class="fas fa-clock"></i> ${dateStr}</span>
                    </div>
                </div>
            `;
        }).join('');
        
        updatePagination(filtered.length, page);
    }
    
    function generateMockConfessions() {
        const categories = ['Học tập', 'Tình cảm', 'Tâm sự', 'Góc khuất'];
        const contents = [
            'Mình cảm thấy áp lực quá với kỳ thi sắp tới. Không biết có ai giống mình không?',
            'Mình thích một bạn trong lớp nhưng không dám nói. Có ai cho mình lời khuyên không?',
            'Thực sự mình đang rất mệt mỏi với việc đi làm thêm và học hành.',
            'Mình vừa chia tay người yêu sau 2 năm bên nhau. Cảm thấy trống trải quá!',
            'Có ai đã từng thất bại trong kỳ thi và đứng dậy không? Mình đang rất cần động lực.',
            'Mình muốn học thêm một ngôn ngữ mới nhưng không biết bắt đầu từ đâu.',
            'Mình cảm thấy mình không đủ giỏi so với các bạn trong lớp.'
        ];
        
        return contents.map((c, i) => ({
            id: 'conf_' + (i + 1),
            content: c,
            category: categories[i % categories.length],
            likes: Math.floor(Math.random() * 50) + 5,
            comments: Math.floor(Math.random() * 20) + 1,
            isLiked: false,
            createdAt: new Date(Date.now() - i * 6 * 60 * 60 * 1000).toISOString()
        }));
    }
    
    function setupCategoryFilter() {
        const buttons = document.querySelectorAll('.confession-categories .category-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', function() {
                buttons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentCategory = this.dataset.category;
                currentPage = 1;
                loadConfessions(currentPage);
            });
        });
    }
    
    function updatePagination(total, currentPage) {
        const totalPages = Math.ceil(total / perPage);
        const pagination = document.getElementById('confession-pagination');
        if (!pagination) return;
        
        if (totalPages <= 1) {
            pagination.innerHTML = '';
            return;
        }
        
        let html = `<button class="btn btn-sm btn-outline" onclick="changeConfessionPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>`;
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="btn btn-sm ${i === currentPage ? 'btn-primary' : 'btn-outline'}" onclick="changeConfessionPage(${i})">${i}</button>`;
        }
        html += `<button class="btn btn-sm btn-outline" onclick="changeConfessionPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}><i class="fas fa-chevron-right"></i></button>`;
        pagination.innerHTML = html;
    }
    
    window.changeConfessionPage = function(page) {
        const filtered = allConfessions.filter(c => currentCategory === 'all' || c.category === currentCategory);
        const totalPages = Math.ceil(filtered.length / perPage);
        if (page < 1 || page > totalPages) return;
        currentPage = page;
        loadConfessions(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    window.likeConfession = function(id) {
        const confession = allConfessions.find(c => c.id === id);
        if (confession) {
            confession.isLiked = !confession.isLiked;
            confession.likes += confession.isLiked ? 1 : -1;
            loadConfessions(currentPage);
        }
    };
    
    window.commentConfession = function(id) {
        showNotification('Đang mở phần bình luận...', 'info');
    };
    
    window.createConfession = function() {
        showNotification('Đang mở trình tạo confession...', 'info');
    };
    
    // Initialize
    window.initConfession = initConfession;
    window.initComponent = initConfession;
})();