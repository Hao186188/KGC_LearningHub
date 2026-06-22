// components/loading/loading.js
(function() {
    'use strict';
    
    class Loading {
        constructor(options = {}) {
            this.options = {
                container: options.container || document.body,
                text: options.text || 'Đang tải...',
                size: options.size || 'medium', // small, medium, large
                inline: options.inline || false
            };
            
            this.element = null;
            this.isVisible = false;
        }
        
        show() {
            if (this.isVisible) return;
            
            this.element = this.createElement();
            this.options.container.appendChild(this.element);
            this.isVisible = true;
            
            return this;
        }
        
        hide() {
            if (!this.isVisible || !this.element) return;
            
            this.element.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                if (this.element && this.element.parentNode) {
                    this.element.parentNode.removeChild(this.element);
                }
                this.element = null;
                this.isVisible = false;
            }, 300);
            
            return this;
        }
        
        createElement() {
            const wrapper = document.createElement('div');
            wrapper.className = `loading-component ${this.options.size}`;
            if (this.options.inline) wrapper.classList.add('inline');
            
            wrapper.innerHTML = `
                <div class="loading-spinner">
                    <div class="spinner-ring"></div>
                    <div class="spinner-ring"></div>
                    <div class="spinner-ring"></div>
                </div>
                <p class="loading-text">${this.options.text}</p>
            `;
            
            wrapper.style.cssText = `
                position: ${this.options.inline ? 'relative' : 'fixed'};
                ${!this.options.inline ? 'top: 0; left: 0; right: 0; bottom: 0;' : ''}
                z-index: 9999;
                background: ${this.options.inline ? 'transparent' : 'rgba(0,0,0,0.3)'};
                backdrop-filter: ${this.options.inline ? 'none' : 'blur(4px)'};
            `;
            
            wrapper.style.animation = 'fadeIn 0.3s ease-out';
            
            return wrapper;
        }
        
        setText(text) {
            if (this.element) {
                const textEl = this.element.querySelector('.loading-text');
                if (textEl) {
                    textEl.textContent = text;
                }
            }
            this.options.text = text;
            return this;
        }
        
        setSize(size) {
            if (this.element) {
                this.element.className = `loading-component ${size}`;
                if (this.options.inline) this.element.classList.add('inline');
            }
            this.options.size = size;
            return this;
        }
    }
    
    // Create skeleton loading
    function createSkeleton(type = 'card', count = 1) {
        let html = '';
        
        for (let i = 0; i < count; i++) {
            switch (type) {
                case 'card':
                    html += `
                        <div class="card-component skeleton-card">
                            <div class="card-body">
                                <div class="skeleton skeleton-title" style="width: 70%;"></div>
                                <div class="skeleton skeleton-text" style="width: 90%;"></div>
                                <div class="skeleton skeleton-text" style="width: 80%;"></div>
                                <div class="skeleton skeleton-text" style="width: 60%;"></div>
                            </div>
                        </div>
                    `;
                    break;
                    
                case 'list':
                    html += `
                        <div class="list-item">
                            <div class="skeleton skeleton-avatar"></div>
                            <div style="flex: 1;">
                                <div class="skeleton skeleton-text" style="width: 80%;"></div>
                                <div class="skeleton skeleton-text" style="width: 60%;"></div>
                            </div>
                        </div>
                    `;
                    break;
                    
                case 'profile':
                    html += `
                        <div style="text-align: center;">
                            <div class="skeleton skeleton-avatar" style="width: 80px; height: 80px; margin: 0 auto;"></div>
                            <div class="skeleton skeleton-title" style="width: 60%; margin: 16px auto;"></div>
                            <div class="skeleton skeleton-text" style="width: 40%; margin: 0 auto;"></div>
                        </div>
                    `;
                    break;
                    
                default:
                    html += `
                        <div class="skeleton skeleton-text"></div>
                    `;
            }
        }
        
        return html;
    }
    
    // Export
    window.Loading = Loading;
    window.createSkeleton = createSkeleton;
})();