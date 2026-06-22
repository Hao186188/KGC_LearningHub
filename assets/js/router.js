// assets/js/router.js - Sửa hoàn chỉnh
(function() {
    'use strict';
    
    class Router {
        constructor() {
            this.routes = {};
            this.currentPath = '';
            this.isLoading = false;
            this.cache = {};
            this.routeParams = {};
            this.isInitialized = false;
            this.pageScripts = {};
            
            this.getContainer = function() {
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
            };
            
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
            
            path = path || '/';
            if (!path.startsWith('/')) {
                path = '/' + path;
            }
            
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
                            const paramNames = routePath.match(/:([^/]+)/g)?.map(p => p.substring(1)) || [];
                            params = paramNames.reduce((acc, name, index) => {
                                acc[name] = match[index + 1];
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
        
        async loadComponent(componentPath, data = null) {
            if (this.isLoading) return;
            this.isLoading = true;
            
            try {
                const container = this.getContainer();
                if (!container) {
                    throw new Error('Container not found');
                }
                
                // Show loading
                container.innerHTML = `
                    <div class="container">
                        <div class="flex-center" style="min-height: 400px;">
                            <div class="loading-spinner"></div>
                        </div>
                    </div>
                `;
                
                // Clear old page scripts
                this.clearPageScripts();
                
                // Load component HTML
                let html = this.cache[componentPath];
                if (!html) {
                    const response = await fetch(componentPath);
                    if (!response.ok) throw new Error(`Component not found: ${componentPath}`);
                    html = await response.text();
                    this.cache[componentPath] = html;
                }
                
                container.innerHTML = html;
                
                // Load component CSS
                const cssPath = componentPath.replace('.html', '.css');
                await this.loadComponentCSS(cssPath);
                
                // Load component JS
                const jsPath = componentPath.replace('.html', '.js');
                await this.loadComponentJS(jsPath, data);
                
                // Re-initialize navbar and sidebar
                this.reinitializeUI();
                
                // Apply animations
                container.classList.add('fade-in');
                setTimeout(() => {
                    container.classList.remove('fade-in');
                }, 500);
                
                // Scroll to top
                window.scrollTo({ top: 0, behavior: 'smooth' });
                
                this.isInitialized = true;
                
            } catch (error) {
                console.error('Component loading error:', error);
                this.showError(error.message);
            } finally {
                this.isLoading = false;
            }
        }
        
        clearPageScripts() {
            // Remove dynamically added component scripts
            document.querySelectorAll('script[data-component-js]').forEach(script => {
                script.remove();
            });
            // Remove dynamically added component CSS
            document.querySelectorAll('link[data-component-css]').forEach(link => {
                link.remove();
            });
            // Reset initComponent
            window.initComponent = null;
        }
        
        async loadComponentCSS(cssPath) {
            try {
                const existing = document.querySelector(`link[data-component-css][href*="${cssPath}"]`);
                if (existing) return;
                
                const link = document.createElement('link');
                link.rel = 'stylesheet';
                link.href = cssPath;
                link.setAttribute('data-component-css', 'true');
                document.head.appendChild(link);
                
                // Wait for CSS to load
                await new Promise((resolve) => {
                    link.onload = resolve;
                    link.onerror = resolve;
                    setTimeout(resolve, 1000);
                });
            } catch (e) {
                console.warn('CSS load error:', e);
            }
        }
        
        async loadComponentJS(jsPath, data) {
            try {
                const existing = document.querySelector(`script[data-component-js][src*="${jsPath}"]`);
                if (existing) {
                    if (typeof window.initComponent === 'function') {
                        await window.initComponent(data);
                    }
                    return;
                }
                
                const script = document.createElement('script');
                script.src = jsPath;
                script.setAttribute('data-component-js', 'true');
                
                await new Promise((resolve, reject) => {
                    script.onload = resolve;
                    script.onerror = () => reject(new Error(`Failed to load: ${jsPath}`));
                    document.body.appendChild(script);
                });
                
                if (typeof window.initComponent === 'function') {
                    await window.initComponent(data);
                }
            } catch (error) {
                console.warn('Component JS load error:', error);
            }
        }
        
        reinitializeUI() {
            // Re-initialize navbar
            if (window.loadNavbarScript) {
                window.loadNavbarScript();
            }
            
            // Re-initialize sidebar
            if (window.initSidebar) {
                window.initSidebar();
            }
            
            // Re-initialize footer
            if (window.initFooter) {
                window.initFooter();
            }
            
            // Re-initialize searchbars
            if (window.initSearchbars) {
                window.initSearchbars();
            }
        }
        
        showError(message) {
            const container = this.getContainer();
            if (!container) return;
            
            container.innerHTML = `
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
            const container = this.getContainer();
            if (!container) return;
            
            container.innerHTML = `
                <div class="container text-center" style="padding: 80px 0;">
                    <i class="fas fa-search" style="font-size: 64px; color: var(--text-secondary); opacity: 0.3;"></i>
                    <h1 style="font-size: 48px; margin: 20px 0;">404</h1>
                    <h2>Không tìm thấy trang</h2>
                    <p style="color: var(--text-secondary);">Trang bạn đang tìm kiếm không tồn tại</p>
                    <a href="/" data-route="/" class="btn btn-primary" style="margin-top: 20px;">
                        <i class="fas fa-home"></i> Về trang chủ
                    </a>
                </div>
            `;
        }
        
        getParams() {
            return this.routeParams;
        }
    }
    
    window.Router = Router;
})();