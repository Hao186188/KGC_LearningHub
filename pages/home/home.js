// pages/home/home.js - Hoàn chỉnh
(function() {
    'use strict';
    
    let isInitialized = false;
    
    async function initHome() {
        if (isInitialized) {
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
        await loadStats();
        await loadMaterials();
        await loadArticles();
        await loadConfessions();
        await loadEvents();
    }
    
    async function loadStats() {
        const users = dataService.getUsers();
        const materials = dataService.getMaterials();
        const articles = dataService.getArticles();
        
        const stats = [
            { icon: 'fa-book', label: 'Tài liệu', value: materials.length, color: '#1a73e8' },
            { icon: 'fa-file-alt', label: 'Giáo trình', value: materials.filter(m => m.category === 'Giáo trình').length, color: '#34a853' },
            { icon: 'fa-users', label: 'Thành viên', value: users.length, color: '#ea4335' },
            { icon: 'fa-pen-fancy', label: 'Bài viết', value: articles.length, color: '#fbbc04' }
        ];
        
        const grid = document.getElementById('stats-grid');
        if (!grid) return;
        
        grid.innerHTML = stats.map(stat => `
            <div class="stat-card" style="border-left: 4px solid ${stat.color}">
                <div class="stat-icon" style="color: ${stat.color}"><i class="fas ${stat.icon}"></i></div>
                <div class="stat-info">
                    <span class="stat-value" data-count="${stat.value}">0</span>
                    <span class="stat-label">${stat.label}</span>
                </div>
            </div>
        `).join('');
        
        document.querySelectorAll('.stat-value').forEach(el => {
            const target = parseInt(el.dataset.count) || 0;
            let current = 0;
            const increment = Math.max(1, Math.ceil(target / 40));
            const interval = setInterval(() => {
                current += increment;
                if (current >= target) { current = target; clearInterval(interval); }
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
            <a href="/learning" data-route="/learning" class="category-card">
                <div class="category-icon" style="background: ${cat.color}20; color: ${cat.color}">
                    <i class="fas ${cat.icon}"></i>
                </div>
                <span class="category-label">${cat.label}</span>
            </a>
        `).join('');
    }
    
    async function loadMaterials() {
        const materials = dataService.getMaterials()
            .filter(m => m.status === 'approved')
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 4);
        
        const grid = document.getElementById('materials-grid');
        if (!grid) return;
        
        if (materials.length === 0) {
            grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><i class="fas fa-book"></i><p>Chưa có tài liệu nào</p></div>`;
            return;
        }
        
        grid.innerHTML = materials.map(m => `
            <div class="material-card" onclick="window.router?.navigate('/learning/material/${m.id}')">
                <div class="material-header">
                    <i class="fas ${getFileIcon(getFileExtension(m.fileUrl))}" style="color:#ea4335;font-size:28px;"></i>
                    <span class="badge badge-primary">${m.category || 'Khác'}</span>
                </div>
                <h3 class="material-title">${m.title || 'Không có tiêu đề'}</h3>
                <p class="material-author"><i class="fas fa-user"></i> ${m.author || 'Không xác định'}</p>
                <div class="material-footer">
                    <span><i class="fas fa-download"></i> ${m.downloads || 0}</span>
                    <span><i class="fas fa-star" style="color:#fbbc04;"></i> ${(m.rating || 0).toFixed(1)}</span>
                    <a href="/learning/material/${m.id}" data-route="/learning/material/${m.id}" class="btn btn-sm btn-primary">Xem</a>
                </div>
            </div>
        `).join('');
    }
    
    async function loadArticles() {
        const articles = dataService.getArticles()
            .filter(a => a.status === 'published')
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 3);
        
        const grid = document.getElementById('articles-grid');
        if (!grid) return;
        
        if (articles.length === 0) {
            grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><i class="fas fa-pen"></i><p>Chưa có bài viết nào</p></div>`;
            return;
        }
        
        grid.innerHTML = articles.map(a => {
            const dateStr = typeof window.formatDate === 'function' 
                ? window.formatDate(a.createdAt) 
                : a.createdAt || 'N/A';
            
            return `
                <div class="article-card" onclick="window.router?.navigate('/knowledge/article/${a.id}')">
                    <div class="article-meta">
                        <span><i class="fas fa-user"></i> ${a.author || 'Không xác định'}</span>
                        <span><i class="fas fa-clock"></i> ${dateStr}</span>
                    </div>
                    <h3 class="article-title">${a.title || 'Không có tiêu đề'}</h3>
                    <div class="article-footer">
                        <span><i class="fas fa-eye"></i> ${a.views || 0} lượt xem</span>
                        <a href="/knowledge/article/${a.id}" data-route="/knowledge/article/${a.id}" class="btn btn-sm btn-outline">Đọc tiếp</a>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    async function loadConfessions() {
        const confessions = dataService.getConfessions()
            .filter(c => c.status === 'approved')
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 3);
        
        const grid = document.getElementById('confessions-grid');
        if (!grid) return;
        
        if (confessions.length === 0) {
            grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><i class="fas fa-heart"></i><p>Chưa có confession nào</p></div>`;
            return;
        }
        
        grid.innerHTML = confessions.map(c => {
            const dateStr = typeof window.formatDate === 'function' 
                ? window.formatDate(c.createdAt) 
                : c.createdAt || 'N/A';
            
            return `
                <div class="confession-card">
                    <div class="confession-content">
                        <i class="fas fa-quote-left" style="color:var(--primary-color);opacity:0.3;font-size:20px;"></i>
                        <p>${c.content || 'Nội dung trống'}</p>
                    </div>
                    <div class="confession-footer">
                        <span><i class="fas fa-heart" style="color:#ea4335;"></i> ${c.likes || 0}</span>
                        <span><i class="fas fa-comment"></i> ${c.comments || 0}</span>
                        <span><i class="fas fa-clock"></i> ${dateStr}</span>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    async function loadEvents() {
        const events = dataService.getEvents()
            .filter(e => e.status === 'upcoming' || e.status === 'ongoing')
            .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
            .slice(0, 3);
        
        const grid = document.getElementById('events-grid');
        if (!grid) return;
        
        if (events.length === 0) {
            grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><i class="fas fa-calendar"></i><p>Chưa có sự kiện sắp diễn ra</p></div>`;
            return;
        }
        
        grid.innerHTML = events.map(e => `
            <div class="event-card" onclick="window.router?.navigate('/events/${e.id}')">
                <div class="event-image" style="background:linear-gradient(135deg,${e.color||'#1a73e8'} 0%,${e.color||'#1a73e8'}dd 100%);">
                    <i class="fas ${e.icon || 'fa-calendar-alt'}"></i>
                </div>
                <h3 class="event-title">${e.title || 'Không có tiêu đề'}</h3>
                <div class="event-meta">
                    <span><i class="fas fa-calendar-alt"></i> ${new Date(e.startTime).toLocaleDateString('vi-VN')}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${e.location || 'Chưa xác định'}</span>
                    <span><i class="fas fa-users"></i> ${e.registered || 0}/${e.maxParticipants || 0} người</span>
                </div>
                <a href="/events/${e.id}" data-route="/events/${e.id}" class="btn btn-sm btn-primary">Chi tiết</a>
            </div>
        `).join('');
    }
    
    window.initComponent = initHome;
})();