// assets/js/app.js - Sửa hoàn chỉnh
(function() {
    'use strict';
    
    class App {
        constructor() {
            this.router = null;
            this.isInitialized = false;
            this.init();
        }
        
        async init() {
            if (this.isInitialized) return;
            this.isInitialized = true;
            
            try {
                // Đảm bảo main-content tồn tại
                this.ensureContainer();
                
                // Initialize theme
                if (typeof ThemeManager !== 'undefined') {
                    ThemeManager.init();
                }
                
                // Load layout components
                await this.loadLayout();
                
                // Initialize router
                this.router = new Router();
                window.router = this.router;
                
                // Setup routes
                this.setupRoutes();
                
                // Handle initial route
                const path = window.location.pathname || '/';
                await this.router.handleRoute(null, path);
                
                // Setup event listeners
                this.setupEventListeners();
                
                console.log(`${CONFIG.APP_NAME} v${CONFIG.APP_VERSION} initialized`);
            } catch (error) {
                console.error('App initialization error:', error);
                this.showError('Không thể khởi tạo ứng dụng. Vui lòng tải lại trang.');
            }
        }
        
        ensureContainer() {
            let container = document.getElementById('main-content');
            if (!container) {
                const main = document.querySelector('main');
                if (main) {
                    main.id = 'main-content';
                    container = main;
                } else {
                    container = document.createElement('main');
                    container.id = 'main-content';
                    container.style.cssText = 'flex: 1; padding: 20px 0;';
                    const app = document.getElementById('app');
                    if (app) {
                        app.appendChild(container);
                    } else {
                        document.body.appendChild(container);
                    }
                }
            }
            return container;
        }
        
        async loadLayout() {
            try {
                // Load navbar
                const navbarContainer = document.getElementById('main-header');
                if (navbarContainer && !navbarContainer.querySelector('.navbar')) {
                    try {
                        const response = await fetch('components/navbar/navbar.html');
                        if (response.ok) {
                            navbarContainer.innerHTML = await response.text();
                            if (typeof window.loadNavbarScript === 'function') {
                                window.loadNavbarScript();
                            }
                        }
                    } catch (e) {
                        console.warn('Navbar load error:', e);
                    }
                }
                
                // Load sidebar
                const sidebarContainer = document.getElementById('main-sidebar');
                if (sidebarContainer && !sidebarContainer.querySelector('.sidebar')) {
                    try {
                        const response = await fetch('components/sidebar/sidebar.html');
                        if (response.ok) {
                            sidebarContainer.innerHTML = await response.text();
                            if (typeof window.initSidebar === 'function') {
                                window.initSidebar();
                            }
                        }
                    } catch (e) {
                        console.warn('Sidebar load error:', e);
                    }
                }
                
                // Load footer
                const footerContainer = document.getElementById('main-footer');
                if (footerContainer && !footerContainer.querySelector('.footer')) {
                    try {
                        const response = await fetch('components/footer/footer.html');
                        if (response.ok) {
                            footerContainer.innerHTML = await response.text();
                            if (typeof window.initFooter === 'function') {
                                window.initFooter();
                            }
                        }
                    } catch (e) {
                        console.warn('Footer load error:', e);
                    }
                }
            } catch (error) {
                console.warn('Layout loading error:', error);
            }
        }
        
        setupRoutes() {
            this.router
                .addRoute('/', 'pages/home/home.html', 'Trang chủ')
                .addRoute('/login', 'pages/auth/login.html', 'Đăng nhập')
                .addRoute('/register', 'pages/auth/register.html', 'Đăng ký')
                .addRoute('/forgot-password', 'pages/auth/forgot-password.html', 'Quên mật khẩu')
                .addRoute('/learning', 'pages/learning/learning.html', 'Học tập')
                .addRoute('/learning/upload', 'pages/learning/upload-material.html', 'Upload tài liệu')
                .addRoute('/learning/material/:id', 'pages/learning/material-detail.html', 'Chi tiết tài liệu')
                .addRoute('/knowledge', 'pages/knowledge/knowledge.html', 'Chia sẻ kiến thức')
                .addRoute('/knowledge/create', 'pages/knowledge/create-article.html', 'Tạo bài viết')
                .addRoute('/knowledge/article/:id', 'pages/knowledge/article-detail.html', 'Chi tiết bài viết')
                .addRoute('/forum', 'pages/forum/forum.html', 'Diễn đàn')
                .addRoute('/forum/create', 'pages/forum/create-topic.html', 'Tạo chủ đề')
                .addRoute('/forum/topic/:id', 'pages/forum/topic-detail.html', 'Chi tiết chủ đề')
                .addRoute('/qa', 'pages/qa/qa.html', 'Hỏi đáp')
                .addRoute('/qa/ask', 'pages/qa/ask-question.html', 'Đặt câu hỏi')
                .addRoute('/qa/question/:id', 'pages/qa/question-detail.html', 'Chi tiết câu hỏi')
                .addRoute('/confession', 'pages/confession/confession.html', 'Confession')
                .addRoute('/confession/create', 'pages/confession/create-confession.html', 'Tạo confession')
                .addRoute('/library', 'pages/library/video-library.html', 'Thư viện video')
                .addRoute('/library/ebooks', 'pages/library/ebook-library.html', 'Thư viện ebook')
                .addRoute('/internship', 'pages/internship/internship.html', 'Việc làm & Thực tập')
                .addRoute('/internship/job/:id', 'pages/internship/job.html', 'Chi tiết công việc')
                .addRoute('/internship/company/:id', 'pages/internship/company-detail.html', 'Chi tiết công ty')
                .addRoute('/events', 'pages/events/events.html', 'Sự kiện')
                .addRoute('/events/:id', 'pages/events/event-detail.html', 'Chi tiết sự kiện')
                .addRoute('/clubs', 'pages/clubs/clubs.html', 'Câu lạc bộ')
                .addRoute('/clubs/:id', 'pages/clubs/club-detail.html', 'Chi tiết CLB')
                .addRoute('/ranking', 'pages/ranking/ranking.html', 'Bảng xếp hạng')
                .addRoute('/profile', 'pages/profile/profile.html', 'Hồ sơ cá nhân')
                .addRoute('/profile/edit', 'pages/profile/edit-profile.html', 'Chỉnh sửa hồ sơ')
                .addRoute('/notifications', 'pages/notifications/notifications.html', 'Thông báo')
                .addRoute('/admin', 'pages/admin/dashboard.html', 'Quản trị')
                .addRoute('/admin/users', 'pages/admin/users.html', 'Quản lý người dùng')
                .addRoute('/admin/materials', 'pages/admin/materials.html', 'Quản lý tài liệu')
                .addRoute('/admin/reports', 'pages/admin/reports.html', 'Báo cáo thống kê');
        }
        
        setupEventListeners() {
            // Dark mode toggle
            document.addEventListener('click', (e) => {
                const toggle = e.target.closest('.dark-mode-toggle');
                if (toggle) {
                    e.preventDefault();
                    if (typeof ThemeManager !== 'undefined') {
                        ThemeManager.toggle();
                    }
                }
            });
            
            // Handle resize
            const handleResize = window.throttle ? 
                window.throttle(() => this.handleResize(), 200) : 
                () => this.handleResize();
            window.addEventListener('resize', handleResize);
            
            // Keyboard shortcuts
            document.addEventListener('keydown', (e) => {
                if (e.ctrlKey && e.key === '/') {
                    e.preventDefault();
                    const searchInput = document.querySelector('.searchbar-input');
                    if (searchInput) {
                        searchInput.focus();
                    }
                }
                if (e.key === 'Escape') {
                    const menu = document.querySelector('.navbar-menu');
                    if (menu && menu.classList.contains('active')) {
                        menu.classList.remove('active');
                    }
                }
            });
        }
        
        handleResize() {
            if (window.innerWidth > 768) {
                const menu = document.querySelector('.navbar-menu');
                if (menu) {
                    menu.classList.remove('active');
                }
                const sidebar = document.querySelector('.sidebar');
                if (sidebar) {
                    sidebar.classList.remove('open');
                }
                const overlay = document.querySelector('.sidebar-overlay');
                if (overlay) {
                    overlay.classList.remove('active');
                }
            }
        }
        
        showError(message) {
            const container = document.getElementById('main-content');
            if (container) {
                container.innerHTML = `
                    <div class="container text-center" style="padding: 60px 0;">
                        <i class="fas fa-exclamation-triangle" style="font-size: 48px; color: var(--danger);"></i>
                        <h2 style="margin: 16px 0 8px;">Lỗi hệ thống</h2>
                        <p style="color: var(--text-secondary);">${message}</p>
                        <button onclick="location.reload()" class="btn btn-primary" style="margin-top: 20px;">
                            <i class="fas fa-sync"></i> Tải lại trang
                        </button>
                    </div>
                `;
            }
        }
    }
    
    // Initialize app when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            window.app = new App();
        });
    } else {
        setTimeout(() => {
            window.app = new App();
        }, 50);
    }
})();