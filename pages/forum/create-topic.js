// pages/forum/create-topic.js
(function() {
    'use strict';
    
    function initCreateTopic() {
        const user = storage.get('user');
        if (!user) {
            showNotification('Vui lòng đăng nhập để tạo chủ đề', 'warning');
            setTimeout(() => {
                window.router?.navigate('/login');
            }, 1500);
            return;
        }
        
        setupForm();
    }
    
    function setupForm() {
        const form = document.getElementById('create-topic-form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('topic-title');
            const category = document.getElementById('topic-category');
            const content = document.getElementById('topic-content');
            
            if (!title.value.trim()) {
                showNotification('Vui lòng nhập tiêu đề', 'error');
                return;
            }
            
            if (!category.value) {
                showNotification('Vui lòng chọn danh mục', 'error');
                return;
            }
            
            if (!content.value.trim() || content.value.trim().length < 20) {
                showNotification('Nội dung phải có ít nhất 20 ký tự', 'error');
                return;
            }
            
            const user = storage.get('user');
            const topics = storage.get('forum_topics') || [];
            
            const topic = {
                id: 'topic_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                title: title.value.trim(),
                category: category.value,
                content: content.value.trim(),
                author: user.fullName || user.mssv,
                authorId: user.id,
                replies: 0,
                views: 0,
                isPinned: false,
                isHot: false,
                createdAt: new Date().toISOString()
            };
            
            topics.push(topic);
            storage.set('forum_topics', topics);
            
            showNotification('Chủ đề đã được tạo thành công!', 'success');
            setTimeout(() => {
                window.router?.navigate('/forum');
            }, 1500);
        });
    }
    
    window.initComponent = initCreateTopic;
})();