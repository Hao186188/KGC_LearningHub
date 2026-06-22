// components/searchbar/searchbar.js
(function() {
    'use strict';
    
    class Searchbar {
        constructor(container) {
            this.container = container || document.querySelector('.searchbar');
            if (!this.container) return;
            
            this.input = this.container.querySelector('.searchbar-input');
            this.suggestions = this.container.querySelector('.searchbar-suggestions');
            this.btn = this.container.querySelector('.searchbar-btn');
            this.icon = this.container.querySelector('.searchbar-icon');
            
            this.cache = new Map();
            this.debounceTimeout = null;
            
            this.setupEvents();
        }
        
        setupEvents() {
            if (!this.input) return;
            
            // Input events
            this.input.addEventListener('input', () => {
                clearTimeout(this.debounceTimeout);
                this.debounceTimeout = setTimeout(() => {
                    this.handleSearch(this.input.value);
                }, 300);
            });
            
            this.input.addEventListener('focus', () => {
                if (this.input.value.length > 0) {
                    this.showSuggestions();
                }
            });
            
            this.input.addEventListener('blur', () => {
                setTimeout(() => this.hideSuggestions(), 200);
            });
            
            // Keyboard events
            this.input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.performSearch(this.input.value);
                }
                
                if (e.key === 'Escape') {
                    this.hideSuggestions();
                    this.input.blur();
                }
                
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    this.navigateSuggestions(e.key === 'ArrowDown' ? 1 : -1);
                }
            });
            
            // Search button
            if (this.btn) {
                this.btn.addEventListener('click', () => {
                    this.performSearch(this.input.value);
                });
            }
            
            // Click on suggestions
            if (this.suggestions) {
                this.suggestions.addEventListener('click', (e) => {
                    const item = e.target.closest('.suggestion-item');
                    if (item) {
                        const value = item.dataset.value || item.textContent.trim();
                        this.input.value = value;
                        this.performSearch(value);
                        this.hideSuggestions();
                    }
                });
            }
        }
        
        handleSearch(query) {
            if (query.length < 2) {
                this.hideSuggestions();
                return;
            }
            
            // Check cache
            if (this.cache.has(query)) {
                this.showSuggestions(this.cache.get(query));
                return;
            }
            
            // Get suggestions (mock data)
            const suggestions = this.getSuggestions(query);
            this.cache.set(query, suggestions);
            this.showSuggestions(suggestions);
        }
        
        getSuggestions(query) {
            // Mock suggestions - In real app, fetch from API
            const allSuggestions = [
                'Giáo trình Lập trình Java',
                'Đề thi Mạng máy tính',
                'Slide bài giảng Cơ sở dữ liệu',
                'Báo cáo thực tập CNTT',
                'Kinh nghiệm phỏng vấn FPT',
                'Học Python cho người mới',
                'An ninh mạng cơ bản',
                'AI và Machine Learning',
                'Lập trình Web với React'
            ];
            
            return allSuggestions
                .filter(s => s.toLowerCase().includes(query.toLowerCase()))
                .slice(0, 5);
        }
        
        showSuggestions(suggestions = []) {
            if (!this.suggestions) return;
            
            if (suggestions.length === 0) {
                this.suggestions.innerHTML = `
                    <div class="suggestion-item">
                        <i class="fas fa-search"></i>
                        <span>Không tìm thấy kết quả</span>
                    </div>
                `;
            } else {
                this.suggestions.innerHTML = suggestions.map(item => `
                    <div class="suggestion-item" data-value="${item}">
                        <i class="fas fa-search"></i>
                        <span>${this.highlightText(item, this.input.value)}</span>
                    </div>
                `).join('');
            }
            
            this.suggestions.classList.add('active');
        }
        
        hideSuggestions() {
            if (this.suggestions) {
                this.suggestions.classList.remove('active');
            }
        }
        
        highlightText(text, query) {
            const index = text.toLowerCase().indexOf(query.toLowerCase());
            if (index === -1) return text;
            
            return text.substring(0, index) +
                   '<span class="highlight">' + text.substring(index, index + query.length) + '</span>' +
                   text.substring(index + query.length);
        }
        
        performSearch(query) {
            if (!query.trim()) return;
            
            // Emit search event
            const event = new CustomEvent('search', {
                detail: { query: query.trim() }
            });
            this.container.dispatchEvent(event);
            
            // Navigate to search page or filter results
            if (window.router) {
                window.router.navigate(`/search?q=${encodeURIComponent(query)}`);
            }
        }
        
        navigateSuggestions(direction) {
            const items = this.suggestions?.querySelectorAll('.suggestion-item');
            if (!items || items.length === 0) return;
            
            let currentIndex = -1;
            items.forEach((item, index) => {
                if (item.classList.contains('active')) {
                    currentIndex = index;
                    item.classList.remove('active');
                }
            });
            
            let newIndex = currentIndex + direction;
            if (newIndex < 0) newIndex = items.length - 1;
            if (newIndex >= items.length) newIndex = 0;
            
            items[newIndex].classList.add('active');
            items[newIndex].scrollIntoView({ block: 'nearest' });
            
            // Update input value
            this.input.value = items[newIndex].textContent.trim();
        }
        
        setValue(value) {
            if (this.input) {
                this.input.value = value;
            }
        }
        
        getValue() {
            return this.input?.value || '';
        }
        
        clear() {
            if (this.input) {
                this.input.value = '';
            }
            this.hideSuggestions();
        }
    }
    
    // Initialize searchbars
    function initSearchbars() {
        document.querySelectorAll('.searchbar').forEach(container => {
            if (!container.dataset.initialized) {
                container.dataset.initialized = 'true';
                new Searchbar(container);
            }
        });
    }
    
    // Export
    window.Searchbar = Searchbar;
    window.initSearchbars = initSearchbars;
    
    // Auto-initialize
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSearchbars);
    } else {
        setTimeout(initSearchbars, 50);
    }
})();