// pages/learning/material-detail.js
(function() {
    'use strict';
    
    let materialId = null;
    let materialData = null;
    
    function initMaterialDetail(data) {
        materialId = data?.id || window.location.pathname.split('/').pop();
        if (!materialId) {
            showNotification('Không tìm thấy tài liệu', 'error');
            return;
        }
        loadMaterialDetail();
    }
    
    function loadMaterialDetail() {
        const materials = storage.get('materials') || [];
        materialData = materials.find(m => m.id === materialId);
        
        if (!materialData) {
            showNotification('Không tìm thấy tài liệu', 'error');
            return;
        }
        
        // Update UI
        document.getElementById('detail-title').textContent = materialData.title || 'Không có tiêu đề';
        document.getElementById('detail-author').textContent = materialData.author || 'Không xác định';
        document.getElementById('detail-date').textContent = formatDate(materialData.createdAt);
        document.getElementById('detail-downloads').textContent = materialData.downloads || 0;
        document.getElementById('detail-views').textContent = materialData.views || 0;
        document.getElementById('detail-description-text').textContent = materialData.description || 'Không có mô tả';
        document.getElementById('detail-category').textContent = materialData.category || '-';
        document.getElementById('detail-subject').textContent = materialData.subject || '-';
        document.getElementById('detail-size').textContent = materialData.size || '-';
        document.getElementById('detail-updated').textContent = formatDate(materialData.updatedAt || materialData.createdAt);
        
        // Update title
        document.getElementById('material-title').textContent = materialData.title || 'Chi tiết tài liệu';
        
        // Update rating
        updateRating(materialData.rating || 0, materialData.reviews || 0);
        
        // Update tags
        const tagsContainer = document.getElementById('detail-tags');
        if (materialData.tags && materialData.tags.length > 0) {
            tagsContainer.innerHTML = materialData.tags.map(tag => 
                `<span class="badge badge-secondary">#${tag}</span>`
            ).join('');
        } else {
            tagsContainer.innerHTML = '<span style="color: var(--text-secondary); font-size: var(--font-size-sm);">Không có tag</span>';
        }
        
        // Load comments
        loadComments();
    }
    
    function updateRating(rating, reviews) {
        const stars = document.getElementById('detail-stars');
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        
        stars.innerHTML = '';
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.innerHTML += '<i class="fas fa-star" style="color: #fbbc04;"></i>';
            } else if (i === fullStars && hasHalfStar) {
                stars.innerHTML += '<i class="fas fa-star-half-alt" style="color: #fbbc04;"></i>';
            } else {
                stars.innerHTML += '<i class="far fa-star" style="color: #fbbc04;"></i>';
            }
        }
        
        document.getElementById('detail-rating-text').textContent = 
            `${rating.toFixed(1)} (${reviews} đánh giá)`;
    }
    
    function loadComments() {
        // Mock comments - in real app, fetch from API
        const comments = [
            { author: 'Nguyễn Văn A', content: 'Tài liệu rất hữu ích! Cảm ơn bạn đã chia sẻ.', time: '2 giờ trước' },
            { author: 'Trần Thị B', content: 'Mình thấy nội dung rất chi tiết và dễ hiểu.', time: '1 ngày trước' }
        ];
        
        const list = document.getElementById('comment-list');
        list.innerHTML = comments.map(comment => `
            <div class="comment-item">
                <div class="comment-author">
                    <i class="fas fa-user-circle"></i>
                    <span>${comment.author}</span>
                    <span class="comment-time">${comment.time}</span>
                </div>
                <div class="comment-content">${comment.content}</div>
            </div>
        `).join('');
    }
    
    window.downloadMaterialDetail = function() {
        if (materialData) {
            materialData.downloads = (materialData.downloads || 0) + 1;
            const materials = storage.get('materials') || [];
            const index = materials.findIndex(m => m.id === materialId);
            if (index > -1) {
                materials[index] = materialData;
                storage.set('materials', materials);
                document.getElementById('detail-downloads').textContent = materialData.downloads;
            }
            showNotification('Đang tải xuống...', 'info');
            setTimeout(() => {
                showNotification('Tải xuống thành công!', 'success');
            }, 1500);
        }
    };
    
    window.previewMaterialDetail = function() {
        showNotification('Đang mở xem trước...', 'info');
    };
    
    window.shareMaterial = function() {
        const url = window.location.href;
        if (navigator.share) {
            navigator.share({
                title: materialData?.title || 'Tài liệu học tập',
                url: url
            }).catch(() => {});
        } else {
            navigator.clipboard.writeText(url).then(() => {
                showNotification('Đã sao chép link chia sẻ', 'success');
            }).catch(() => {
                showNotification('Link: ' + url, 'info');
            });
        }
    };
    
    // Initialize
    window.initMaterialDetail = initMaterialDetail;
    window.initComponent = initMaterialDetail;
})();