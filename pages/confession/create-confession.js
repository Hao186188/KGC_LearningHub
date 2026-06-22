// pages/confession/create-confession.js
(function() {
    'use strict';
    
    function initCreateConfession() {
        setupForm();
    }
    
    function setupForm() {
        const form = document.getElementById('create-confession-form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const category = document.getElementById('confession-category');
            const content = document.getElementById('confession-content');
            const anonymous = document.getElementById('confession-anonymous');
            
            // Validate
            if (!category.value) {
                showNotification('Vui lòng chọn danh mục', 'error');
                return;
            }
            
            if (!content.value.trim() || content.value.trim().length < 10) {
                showNotification('Nội dung phải có ít nhất 10 ký tự', 'error');
                return;
            }
            
            // Save confession
            const confessions = storage.get('confessions') || [];
            const user = storage.get('user');
            
            const confession = {
                id: 'conf_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                content: content.value.trim(),
                category: category.value,
                likes: 0,
                comments: 0,
                isAnonymous: anonymous.checked,
                authorId: user?.id || null,
                status: 'approved',
                createdAt: new Date().toISOString()
            };
            
            confessions.push(confession);
            storage.set('confessions', confessions);
            
            showNotification('Confession đã được gửi thành công!', 'success');
            setTimeout(() => {
                window.router?.navigate('/confession');
            }, 1500);
        });
    }
    
    window.initComponent = initCreateConfession;
})();