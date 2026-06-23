// pages/learning/material-detail.js
let materialId = null;
let materialData = null;

async function initMaterialDetail(data) {
    materialId = data?.id || window.location.pathname.split('/').pop();
    if (!materialId) { showNotification('Không tìm thấy tài liệu', 'error'); return; }
    await loadMaterialDetail();
}

async function loadMaterialDetail() {
    materialData = dataService.getMaterial(materialId);
    if (!materialData) { showNotification('Không tìm thấy tài liệu', 'error'); return; }
    
    // Increment views
    dataService.incrementViews(materialId);
    
    document.getElementById('detail-title').textContent = materialData.title || 'Không có tiêu đề';
    document.getElementById('detail-category').textContent = materialData.category || 'Khác';
    document.getElementById('detail-type').textContent = (materialData.fileType || 'file').toUpperCase();
    document.getElementById('detail-author').textContent = materialData.author || 'Không xác định';
    document.getElementById('detail-date').textContent = formatDate(materialData.createdAt);
    document.getElementById('detail-downloads').textContent = materialData.downloads || 0;
    document.getElementById('detail-views').textContent = (materialData.views || 0) + 1;
    document.getElementById('detail-description').textContent = materialData.description || 'Không có mô tả';
    
    // Rating
    const rating = materialData.rating || 0;
    const reviews = materialData.reviews || 0;
    const stars = document.getElementById('detail-stars');
    stars.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const star = document.createElement('i');
        star.className = i < Math.floor(rating) ? 'fas fa-star' : (i < Math.ceil(rating) ? 'fas fa-star-half-alt' : 'far fa-star');
        star.style.color = '#fbbc04';
        stars.appendChild(star);
    }
    document.getElementById('detail-rating-text').textContent = `${rating.toFixed(1)} (${reviews} đánh giá)`;
    
    // Tags
    const tagsContainer = document.getElementById('detail-tags');
    if (materialData.tags?.length) {
        tagsContainer.innerHTML = materialData.tags.map(t => `<span class="badge badge-secondary">#${t}</span>`).join('');
    } else {
        tagsContainer.innerHTML = '<span style="color:var(--text-secondary);font-size:var(--font-size-sm);">Không có tag</span>';
    }
    
    // Comments
    loadComments();
}

function loadComments() {
    const comments = materialData.comments || [];
    const list = document.getElementById('comment-list');
    if (comments.length === 0) {
        list.innerHTML = '<p style="color:var(--text-secondary);text-align:center;padding:20px 0;">Chưa có bình luận nào</p>';
        return;
    }
    list.innerHTML = comments.map(c => `
        <div class="comment-item">
            <div class="comment-author"><i class="fas fa-user-circle"></i> ${c.author || 'Ẩn danh'} <span class="comment-time">${formatDate(c.createdAt)}</span></div>
            <div class="comment-content">${c.content}</div>
        </div>
    `).join('');
}

function addComment() {
    const input = document.getElementById('comment-input');
    const content = input.value.trim();
    if (!content) { showNotification('Vui lòng nhập nội dung', 'warning'); return; }
    
    const user = storage.get('user');
    const comment = {
        author: user?.fullName || 'Ẩn danh',
        content: content,
        createdAt: new Date().toISOString()
    };
    
    if (!materialData.comments) materialData.comments = [];
    materialData.comments.push(comment);
    dataService.saveMaterial(materialData);
    input.value = '';
    loadComments();
    showNotification('Đã thêm bình luận', 'success');
}

function downloadMaterial() {
    if (!materialData) return;
    dataService.incrementDownloads(materialId);
    document.getElementById('detail-downloads').textContent = materialData.downloads || 0;
    showNotification('Đang tải xuống...', 'info');
    setTimeout(() => showNotification('Tải xuống thành công!', 'success'), 1500);
}

function previewMaterial() {
    showNotification('Đang mở xem trước...', 'info');
}

function shareMaterial() {
    const url = window.location.href;
    if (navigator.share) {
        navigator.share({ title: materialData?.title, url }).catch(() => {});
    } else {
        navigator.clipboard.writeText(url).then(() => showNotification('Đã sao chép link', 'success'));
    }
}

window.initComponent = initMaterialDetail;