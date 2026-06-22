// pages/knowledge/create-article.js
(function() {
    'use strict';
    
    function initCreateArticle() {
        const user = storage.get('user');
        if (!user) {
            showNotification('Vui lòng đăng nhập để viết bài', 'warning');
            setTimeout(() => {
                window.router?.navigate('/login');
            }, 1500);
            return;
        }
        
        setupForm();
    }
    
    function setupForm() {
        const form = document.getElementById('create-article-form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('article-title');
            const category = document.getElementById('article-category');
            const content = document.getElementById('article-content');
            const tags = document.getElementById('article-tags');
            
            // Validate
            let isValid = true;
            
            if (!title.value.trim()) {
                showError('title', 'Vui lòng nhập tiêu đề');
                isValid = false;
            }
            
            if (!category.value) {
                showError('category', 'Vui lòng chọn danh mục');
                isValid = false;
            }
            
            if (!content.value.trim() || content.value.trim().length < 50) {
                showError('content', 'Nội dung phải có ít nhất 50 ký tự');
                isValid = false;
            }
            
            if (!isValid) return;
            
            // Save article
            const user = storage.get('user');
            const articles = storage.get('articles') || [];
            
            const article = {
                id: 'art_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                title: title.value.trim(),
                category: category.value,
                content: content.value.trim(),
                excerpt: content.value.trim().substring(0, 150) + '...',
                author: user.fullName || user.mssv,
                authorId: user.id,
                tags: tags.value.split(',').map(t => t.trim()).filter(t => t),
                views: 0,
                likes: 0,
                status: 'published',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            articles.push(article);
            storage.set('articles', articles);
            
            showNotification('Bài viết đã được đăng thành công!', 'success');
            setTimeout(() => {
                window.router?.navigate('/knowledge');
            }, 1500);
        });
    }
    
    function showError(field, message) {
        const fieldMap = {
            'title': 'article-title',
            'category': 'article-category',
            'content': 'article-content'
        };
        
        const element = document.getElementById(fieldMap[field]);
        if (element) {
            element.style.borderColor = 'var(--danger)';
            setTimeout(() => {
                element.style.borderColor = '';
            }, 3000);
        }
        
        showNotification(message, 'error');
    }
    
    window.initComponent = initCreateArticle;
})();