// pages/home/home.js - Sửa hoàn chỉnh
(function() {
    'use strict';
    
    let isInitialized = false;
    
    async function initHome() {
        // Prevent multiple initialization
        if (isInitialized) {
            // Re-load data if already initialized
            await reloadData();
            return;
        }
        isInitialized = true;
        
        try {
            await loadAllData();
        } catch (error) {
            console.error('Home init error:', error);
        }
    }
    
    async function loadAllData() {
        await loadStats();
        await loadCategories();
        await loadMaterials();
        await loadArticles();
        await loadConfessions();
        await loadEvents();
    }
    
    async function reloadData() {
        // Only reload dynamic content, keep structure
        await loadStats();
        await loadMaterials();
        await loadArticles();
        await loadConfessions();
        await loadEvents();
    }
    
    async function loadStats() {
        const users = storage.get('users') || [];
        const materials = storage.get('materials') || [];
        const articles = storage.get('articles') || [];
        
        const stats = [
            { icon: 'fa-book', label: 'Tài liệu', value: materials.length, color: '#1a73e8' },
            { icon: 'fa-file-alt', label: 'Giáo trình', value: materials.filter(m => m.category === 'Giáo trình').length, color: '#34a853' },
            { icon: 'fa-users', label: 'Thành viên', value: users.length, color: '#ea4335' },
            { icon: 'fa-pen-fancy', label: 'Bài viết', value: articles.length, color: '#fbbc04' }
        ];
        
        const grid = document.getElementById('stats-grid');
        if (!grid) return;
        
        grid.innerHTML = stats.map(stat => `
            <div class="stat-card hover-lift" style="border-left: 4px solid ${stat.color}">
                <div class="stat-icon" style="color: ${stat.color}">
                    <i class="fas ${stat.icon}"></i>
                </div>
                <div class="stat-info">
                    <span class="stat-value" data-count="${stat.value}">0</span>
                    <span class="stat-label">${stat.label}</span>
                </div>
            </div>
        `).join('');
        
        // Animate numbers
        document.querySelectorAll('.stat-value').forEach(el => {
            const target = parseInt(el.dataset.count) || 0;
            let current = 0;
            const increment = Math.max(1, Math.ceil(target / 50));
            const interval = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(interval);
                }
                el.textContent = current.toLocaleString();
            }, 30);
        });
    }
    
    async function loadCategories() {
        const categories = [
            { icon: 'fa-graduation-cap', label: 'Giáo trình', color: '#1a73e8' },
            { icon: 'fa-chalkboard-teacher', label: 'Slide bài giảng', color: '#34a853' },
            { icon: 'fa-file-pdf', label: 'Tài liệu tham khảo', color: '#ea4335' },
            { icon: 'fa-pencil-alt', label: 'Đề thi', color: '#fbbc04' },
            { icon: 'fa-code', label: 'Lập trình', color: '#4285f4' },
            { icon: 'fa-network-wired', label: 'Mạng máy tính', color: '#0d47a1' }
        ];
        
        const grid = document.getElementById('categories-grid');
        if (!grid) return;
        
        grid.innerHTML = categories.map(cat => `
            <a href="/learning?category=${encodeURIComponent(cat.label)}" class="category-card hover-scale" data-route="/learning">
                <div class="category-icon" style="background: ${cat.color}20; color: ${cat.color}">
                    <i class="fas ${cat.icon}"></i>
                </div>
                <span class="category-label">${cat.label}</span>
            </a>
        `).join('');
    }
    
    async function loadMaterials() {
        const materials = storage.get('materials') || [];
        const latest = materials
            .filter(m => m.status === 'approved')
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 4);
        
        const grid = document.getElementById('materials-grid');
        if (!grid) return;
        
        if (latest.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 40px 0; color: var(--text-secondary);">
                    <i class="fas fa-book" style="font-size: 32px; opacity: 0.3; display: block; margin-bottom: 12px;"></i>
                    <p>Chưa có tài liệu nào</p>
                    <p style="font-size: var(--font-size-sm);">Hãy là người đầu tiên chia sẻ tài liệu!</p>
                </div>
            `;
            return;
        }
        
        grid.innerHTML = latest.map(material => {
            const fileExt = getFileExtension(material.fileUrl || '');
            const icon = getFileIcon(fileExt);
            return `
                <div class="material-card hover-lift" onclick="window.router?.navigate('/learning/material/${material.id}')">
                    <div class="material-header">
                        <i class="fas ${icon}" style="color: #ea4335; font-size: 32px;"></i>
                        <span class="badge badge-primary">${material.category || 'Khác'}</span>
                    </div>
                    <h3 class="material-title">${material.title || 'Không có tiêu đề'}</h3>
                    <p class="material-author"><i class="fas fa-user"></i> ${material.author || 'Không xác định'}</p>
                    <div class="material-footer">
                        <span><i class="fas fa-download"></i> ${material.downloads || 0}</span>
                        <span><i class="fas fa-star" style="color: #fbbc04;"></i> ${(material.rating || 0).toFixed(1)}</span>
                        <a href="/learning/material/${material.id}" data-route="/learning/material/${material.id}" class="btn btn-sm btn-primary">Xem</a>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    async function loadArticles() {
        const articles = storage.get('articles') || [];
        const latest = articles
            .filter(a => a.status === 'published')
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 3);
        
        const grid = document.getElementById('articles-grid');
        if (!grid) return;
        
        if (latest.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 40px 0; color: var(--text-secondary);">
                    <i class="fas fa-pen" style="font-size: 32px; opacity: 0.3; display: block; margin-bottom: 12px;"></i>
                    <p>Chưa có bài viết nào</p>
                    <p style="font-size: var(--font-size-sm);">Hãy là người đầu tiên chia sẻ kiến thức!</p>
                </div>
            `;
            return;
        }
        
        grid.innerHTML = latest.map(article => `
            <div class="article-card hover-lift" onclick="window.router?.navigate('/knowledge/article/${article.id}')">
                <div class="article-meta">
                    <span><i class="fas fa-user"></i> ${article.author || 'Không xác định'}</span>
                    <span><i class="fas fa-clock"></i> ${formatDate(article.createdAt)}</span>
                </div>
                <h3 class="article-title">${article.title || 'Không có tiêu đề'}</h3>
                <div class="article-footer">
                    <span><i class="fas fa-eye"></i> ${article.views || 0} lượt xem</span>
                    <a href="/knowledge/article/${article.id}" data-route="/knowledge/article/${article.id}" class="btn btn-sm btn-outline">Đọc tiếp</a>
                </div>
            </div>
        `).join('');
    }
    
    async function loadConfessions() {
        const confessions = storage.get('confessions') || [];
        const latest = confessions
            .filter(c => c.status === 'approved')
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 3);
        
        const grid = document.getElementById('confessions-grid');
        if (!grid) return;
        
        if (latest.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 40px 0; color: var(--text-secondary);">
                    <i class="fas fa-heart" style="font-size: 32px; opacity: 0.3; display: block; margin-bottom: 12px;"></i>
                    <p>Chưa có confession nào</p>
                    <p style="font-size: var(--font-size-sm);">Hãy là người đầu tiên chia sẻ tâm sự!</p>
                </div>
            `;
            return;
        }
        
        grid.innerHTML = latest.map(confession => `
            <div class="confession-card hover-lift">
                <div class="confession-content">
                    <i class="fas fa-quote-left" style="color: var(--primary-color); opacity: 0.3; font-size: 20px; display: block; margin-bottom: 8px;"></i>
                    <p>${confession.content || 'Nội dung trống'}</p>
                </div>
                <div class="confession-footer">
                    <span><i class="fas fa-heart" style="color: #ea4335;"></i> ${confession.likes || 0}</span>
                    <span><i class="fas fa-comment"></i> ${confession.comments || 0}</span>
                    <span><i class="fas fa-clock"></i> ${formatDate(confession.createdAt)}</span>
                </div>
            </div>
        `).join('');
    }
    
    async function loadEvents() {
        const events = storage.get('events') || [];
        const upcoming = events
            .filter(e => e.status === 'upcoming' || e.status === 'ongoing')
            .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
            .slice(0, 3);
        
        const grid = document.getElementById('events-grid');
        if (!grid) return;
        
        if (upcoming.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 40px 0; color: var(--text-secondary);">
                    <i class="fas fa-calendar" style="font-size: 32px; opacity: 0.3; display: block; margin-bottom: 12px;"></i>
                    <p>Chưa có sự kiện sắp diễn ra</p>
                </div>
            `;
            return;
        }
        
        grid.innerHTML = upcoming.map(event => `
            <div class="event-card hover-lift" onclick="window.router?.navigate('/events/${event.id}')">
                <div class="event-image" style="background: linear-gradient(135deg, ${event.color || '#1a73e8'} 0%, ${event.color || '#1a73e8'}dd 100%);">
                    <i class="fas ${event.icon || 'fa-calendar-alt'}"></i>
                </div>
                <h3 class="event-title">${event.title || 'Không có tiêu đề'}</h3>
                <div class="event-meta">
                    <span><i class="fas fa-calendar-alt"></i> ${new Date(event.startTime).toLocaleDateString('vi-VN')}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${event.location || 'Chưa xác định'}</span>
                    <span><i class="fas fa-users"></i> ${event.registered || 0}/${event.maxParticipants || 0} người</span>
                </div>
                <a href="/events/${event.id}" data-route="/events/${event.id}" class="btn btn-sm btn-primary">Chi tiết</a>
            </div>
        `).join('');
    }
    
    // Override component initialization
    window.initComponent = initHome;
})();