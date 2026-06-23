// pages/learning/upload-material.js - Tạo nếu chưa có
(function() {
    'use strict';
    
    function initUpload() {
        const user = storage.get('user');
        if (!user) {
            showNotification('Vui lòng đăng nhập để upload tài liệu', 'warning');
            setTimeout(() => window.router?.navigate('/login'), 1500);
            return;
        }
        setupUploadForm();
    }
    
    function setupUploadForm() {
        const form = document.getElementById('upload-form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('upload-title');
            const category = document.getElementById('upload-category');
            const file = document.getElementById('upload-file');
            const terms = document.getElementById('upload-terms');
            
            if (!title.value.trim()) {
                showNotification('Vui lòng nhập tiêu đề', 'error');
                return;
            }
            if (!category.value) {
                showNotification('Vui lòng chọn danh mục', 'error');
                return;
            }
            if (!file.files.length) {
                showNotification('Vui lòng chọn file', 'error');
                return;
            }
            if (!terms.checked) {
                showNotification('Vui lòng đồng ý với điều khoản', 'error');
                return;
            }
            
            const user = storage.get('user');
            const material = {
                id: 'mat_' + generateId(),
                title: title.value.trim(),
                description: document.getElementById('upload-description').value.trim(),
                category: category.value,
                department: document.getElementById('upload-department').value,
                tags: document.getElementById('upload-tags').value.split(',').map(t => t.trim()).filter(t => t),
                author: user.fullName || user.mssv,
                authorId: user.id,
                fileUrl: 'uploads/materials/' + file.files[0].name,
                fileType: getFileExtension(file.files[0].name),
                size: formatFileSize(file.files[0].size),
                downloads: 0,
                views: 0,
                rating: 0,
                reviews: 0,
                status: 'approved',
                comments: [],
                createdAt: new Date().toISOString()
            };
            
            dataService.saveMaterial(material);
            showNotification('Upload tài liệu thành công!', 'success');
            setTimeout(() => window.router?.navigate('/learning'), 1500);
        });
    }
    
    window.initComponent = initUpload;
})();