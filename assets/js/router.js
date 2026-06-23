// assets/js/router.js - Hoàn chỉnh
class Router {
    constructor() {
        this.routes = {};
        this.currentPath = '/';
        this.container = document.getElementById('main-content');
        this.cache = {};
        this.isLoading = false;
        this.routeParams = {};
        this.bindEvents();
    }
    
    bindEvents() {
        window.addEventListener('popstate', (e) => {
            const path = window.location.pathname || '/';
            this.handleRoute(e.state?.data, path);
        });
        
        document.addEventListener('click', (e) => {
            const link = e.target.closest('[data-route]');
            if (link) {
                e.preventDefault();
                const route = link.dataset.route;
                if (route) {
                    this.navigate(route);
                }
            }
        });
    }
    
    addRoute(path, component, title = '') {
        this.routes[path] = { component, title };
        return this;
    }
    
    navigate(path, data = null) {
        if (this.isLoading) return;
        if (!path) path = '/';
        if (!path.startsWith('/')) path = '/' + path;
        
        this.currentPath = path;
        window.history.pushState({ path, data }, '', path);
        this.handleRoute(data, path);
    }
    
    async handleRoute(data = null, path = null) {
        if (this.isLoading) return;
        
        const currentPath = path || window.location.pathname || '/';
        let route = this.routes[currentPath];
        let params = {};
        
        if (!route) {
            for (const [routePath, routeConfig] of Object.entries(this.routes)) {
                if (routePath.includes(':')) {
                    const pattern = routePath.replace(/:[^/]+/g, '([^/]+)');
                    const regex = new RegExp(`^${pattern}$`);
                    const match = currentPath.match(regex);
                    if (match) {
                        const names = routePath.match(/:([^/]+)/g)?.map(p => p.substring(1)) || [];
                        params = names.reduce((acc, name, i) => {
                            acc[name] = match[i + 1];
                            return acc;
                        }, {});
                        route = routeConfig;
                        break;
                    }
                }
            }
        }
        
        if (route) {
            document.title = route.title ? `${route.title} - ${CONFIG.APP_NAME}` : CONFIG.APP_NAME;
            this.routeParams = params;
            await this.loadComponent(route.component, { ...data, ...params });
        } else {
            this.show404();
        }
    }
    
    async loadComponent(path, data = null) {
    if (this.isLoading) return;
    this.isLoading = true;
    
    try {
        this.showLoading();
        
        let html = this.cache[path];
        if (!html) {
            const response = await fetch(path);
            if (!response.ok) {
                // Nếu file không tồn tại, thử tìm file .html thay vì .css/.js
                if (path.endsWith('.css') || path.endsWith('.js')) {
                    console.warn('File not found, skipping:', path);
                    return;
                }
                throw new Error(`Component not found: ${path}`);
            }
            html = await response.text();
            this.cache[path] = html;
        }
        this.container.innerHTML = html;
        
        // Load CSS - bỏ qua nếu không tìm thấy
        const cssPath = path.replace('.html', '.css');
        await this.loadCSS(cssPath);
        
        // Load JS - bỏ qua nếu không tìm thấy
        const jsPath = path.replace('.html', '.js');
        await this.loadJS(jsPath, data);
        
        this.reinitUI();
        
        this.container.classList.add('fade-in');
        setTimeout(() => {
            this.container.classList.remove('fade-in');
        }, 500);
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
    } catch (error) {
        console.error('Load error:', error);
        this.showError(error.message);
    } finally {
        this.isLoading = false;
    }
}
    
    showLoading() {
        this.container.innerHTML = `
            <div class="container">
                <div class="flex-center" style="min-height: 400px;">
                    <div class="loading-spinner"></div>
                </div>
            </div>
        `;
    }
    
    async loadCSS(path) {
    try {
        const response = await fetch(path);
        if (!response.ok) return; // Bỏ qua nếu không tìm thấy
        
        if (document.querySelector(`link[data-component-css][href="${path}"]`)) return;
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = path;
        link.setAttribute('data-component-css', 'true');
        document.head.appendChild(link);
    } catch (e) {
        // Bỏ qua lỗi CSS
        console.debug('CSS not found:', path);
    }
}
    
    async loadJS(path, data) {
    try {
        const response = await fetch(path);
        if (!response.ok) return; // Bỏ qua nếu không tìm thấy
        
        const existing = document.querySelector(`script[data-component-js][src="${path}"]`);
        if (existing) {
            if (typeof window.initComponent === 'function') {
                await window.initComponent(data);
            }
            return;
        }
        const script = document.createElement('script');
        script.src = path;
        script.setAttribute('data-component-js', 'true');
        await new Promise((resolve, reject) => {
            script.onload = resolve;
            script.onerror = () => resolve(); // Không reject để tiếp tục
            document.body.appendChild(script);
        });
        if (typeof window.initComponent === 'function') {
            await window.initComponent(data);
        }
    } catch (e) {
        // Bỏ qua lỗi JS
        console.debug('JS not found:', path);
    }
}
    
    reinitUI() {
        if (window.loadNavbarScript) window.loadNavbarScript();
        if (window.initSidebar) window.initSidebar();
        if (window.initFooter) window.initFooter();
    }
    
    showError(message) {
        this.container.innerHTML = `
            <div class="container text-center" style="padding: 60px 0;">
                <i class="fas fa-exclamation-circle" style="font-size: 48px; color: var(--danger);"></i>
                <h2 style="margin: 16px 0 8px;">Không thể tải trang</h2>
                <p style="color: var(--text-secondary);">${message || 'Vui lòng thử lại sau'}</p>
                <div style="margin-top: 20px; display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                    <button onclick="location.reload()" class="btn btn-primary">
                        <i class="fas fa-sync"></i> Tải lại
                    </button>
                    <a href="/" data-route="/" class="btn btn-outline">
                        <i class="fas fa-home"></i> Về trang chủ
                    </a>
                </div>
            </div>
        `;
    }
    
    show404() {
        this.container.innerHTML = `
            <div class="container text-center" style="padding: 80px 0;">
                <i class="fas fa-search" style="font-size: 64px; color: var(--text-secondary); opacity: 0.3;"></i>
                <h1 style="font-size: 48px; margin: 20px 0;">404</h1>
                <h2>Không tìm thấy trang</h2>
                <p style="color: var(--text-secondary);">Trang bạn tìm kiếm không tồn tại</p>
                <a href="/" data-route="/" class="btn btn-primary" style="margin-top: 20px;">
                    <i class="fas fa-home"></i> Về trang chủ
                </a>
            </div>
        `;
    }
    
    getParams() {
        return this.routeParams || {};
    }
}

window.Router = Router;