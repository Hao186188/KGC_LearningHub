// assets/js/app.js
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
            // Khởi tạo theme
            if (typeof ThemeManager !== 'undefined') {
                ThemeManager.init();
            }
            
            // Load layout
            await this.loadLayout();
            
            // Khởi tạo router
            this.router = new Router();
            window.router = this.router;
            
            // Setup routes
            this.setupRoutes();
            
            // Xử lý route hiện tại
            const path = window.location.pathname || '/';
            await this.router.handleRoute(null, path);
            
            // Setup events
            this.setupEvents();
            
            console.log(`${CONFIG.APP_NAME} v${CONFIG.APP_VERSION} initialized`);
        } catch (error) {
            console.error('App init error:', error);
            this.showError('Không thể khởi tạo ứng dụng');
        }
    }
    
    async loadLayout() {
        const navbar = document.getElementById('main-header');
        const sidebar = document.getElementById('main-sidebar');
        const footer = document.getElementById('main-footer');
        
        if (!navbar || !sidebar || !footer) {
            console.warn('Layout containers not found');
            return;
        }
        
        try {
            // Load navbar
            if (!navbar.querySelector('.navbar')) {
                const navRes = await fetch('components/navbar/navbar.html');
                if (navRes.ok) {
                    navbar.innerHTML = await navRes.text();
                    if (window.loadNavbarScript) window.loadNavbarScript();
                }
            }
            
            // Load sidebar
            if (!sidebar.querySelector('.sidebar')) {
                const sideRes = await fetch('components/sidebar/sidebar.html');
                if (sideRes.ok) {
                    sidebar.innerHTML = await sideRes.text();
                    if (window.initSidebar) window.initSidebar();
                }
            }
            
            // Load footer
            if (!footer.querySelector('.footer')) {
                const footRes = await fetch('components/footer/footer.html');
                if (footRes.ok) {
                    footer.innerHTML = await footRes.text();
                    if (window.initFooter) window.initFooter();
                }
            }
        } catch (e) {
            console.warn('Layout load error:', e);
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
            .addRoute('/library', 'pages/library/library.html', 'Thư viện')
            .addRoute('/internship', 'pages/internship/internship.html', 'Thực tập')
            .addRoute('/events', 'pages/events/events.html', 'Sự kiện')
            .addRoute('/clubs', 'pages/clubs/clubs.html', 'Câu lạc bộ')
            .addRoute('/ranking', 'pages/ranking/ranking.html', 'Bảng xếp hạng')
            .addRoute('/profile', 'pages/profile/profile.html', 'Hồ sơ cá nhân')
            .addRoute('/profile/edit', 'pages/profile/edit-profile.html', 'Chỉnh sửa hồ sơ')
            .addRoute('/notifications', 'pages/notifications/notifications.html', 'Thông báo')
            .addRoute('/admin', 'pages/admin/dashboard.html', 'Quản trị')
            .addRoute('/admin/users', 'pages/admin/users.html', 'Quản lý người dùng')
            .addRoute('/admin/materials', 'pages/admin/materials.html', 'Quản lý tài liệu')
            .addRoute('/admin/reports', 'pages/admin/reports.html', 'Báo cáo thống kê');
    }
    
    setupEvents() {
        // Dark mode toggle
        document.addEventListener('click', e => {
            const toggle = e.target.closest('.dark-mode-toggle');
            if (toggle) {
                e.preventDefault();
                if (typeof ThemeManager !== 'undefined') {
                    ThemeManager.toggle();
                }
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', e => {
            // Ctrl + / = Focus search
            if (e.ctrlKey && e.key === '/') {
                e.preventDefault();
                const searchInput = document.querySelector('.searchbar-input');
                if (searchInput) searchInput.focus();
            }
            // Escape = Close menus
            if (e.key === 'Escape') {
                document.querySelector('.navbar-menu')?.classList.remove('active');
                document.querySelector('.dropdown-menu')?.classList.remove('show');
                document.querySelector('.sidebar')?.classList.remove('open');
                document.querySelector('.sidebar-overlay')?.classList.remove('active');
            }
        });
        
        // Handle resize
        window.addEventListener('resize', this.handleResize.bind(this));
    }
    
    handleResize() {
        if (window.innerWidth > 768) {
            document.querySelector('.navbar-menu')?.classList.remove('active');
            document.querySelector('.sidebar')?.classList.remove('open');
            document.querySelector('.sidebar-overlay')?.classList.remove('active');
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

// Khởi tạo app khi DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.app = new App();
    });
} else {
    window.app = new App();
}