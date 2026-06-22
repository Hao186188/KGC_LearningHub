// pages/qa/ask-question.js
(function() {
    'use strict';
    
    function initAskQuestion() {
        const user = storage.get('user');
        if (!user) {
            showNotification('Vui lòng đăng nhập để đặt câu hỏi', 'warning');
            setTimeout(() => {
                window.router?.navigate('/login');
            }, 1500);
            return;
        }
        
        setupForm();
    }
    
    function setupForm() {
        const form = document.getElementById('ask-question-form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('question-title');
            const category = document.getElementById('question-category');
            const content = document.getElementById('question-content');
            const tags = document.getElementById('question-tags');
            
            // Validate
            if (!title.value.trim()) {
                showNotification('Vui lòng nhập tiêu đề câu hỏi', 'error');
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
            
            // Save question
            const user = storage.get('user');
            const questions = storage.get('questions') || [];
            
            const question = {
                id: 'q_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                title: title.value.trim(),
                category: category.value,
                content: content.value.trim(),
                excerpt: content.value.trim().substring(0, 150) + '...',
                author: user.fullName || user.mssv,
                authorId: user.id,
                tags: tags.value.split(',').map(t => t.trim()).filter(t => t),
                votes: 0,
                answers: 0,
                views: 0,
                createdAt: new Date().toISOString()
            };
            
            questions.push(question);
            storage.set('questions', questions);
            
            showNotification('Câu hỏi đã được đăng thành công!', 'success');
            setTimeout(() => {
                window.router?.navigate('/qa');
            }, 1500);
        });
    }
    
    window.initComponent = initAskQuestion;
})();