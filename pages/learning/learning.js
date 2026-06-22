// pages/learning/learning.js
let currentPage = 1;
let materialsPerPage = 12;
let currentMaterials = [];

async function initLearning() {
    await loadMaterials();
    setupFilters();
    setupSearch();
}

async function loadMaterials(page = 1) {
    // Mock data - In real app, fetch from API
    const mockMaterials = generateMockMaterials();
    currentMaterials = mockMaterials;
    
    const start = (page - 1) * materialsPerPage;
    const end = start + materialsPerPage;
    const paginated = mockMaterials.slice(start, end);
    
    const grid = document.getElementById('learning-materials');
    grid.innerHTML = paginated.map(material => `
        <div class="material-card card hover-lift">
            <div class="material-header">
                <div class="material-type">
                    <i class="fas ${getFileIcon(material.fileType)}"></i>
                    <span class="badge badge-primary">${material.category}</span>
                </div>
                <div class="material-rating">
                    <i class="fas fa-star" style="color: #fbbc04;"></i>
                    <span>${material.rating}</span>
                </div>
            </div>
            <h3 class="material-title">${material.title}</h3>
            <p class="material-description">${material.description}</p>
            <div class="material-meta">
                <span><i class="fas fa-user"></i> ${material.author}</span>
                <span><i class="fas fa-download"></i> ${material.downloads}</span>
                <span><i class="fas fa-eye"></i> ${material.views}</span>
            </div>
            <div class="material-tags">
                ${material.tags.map(tag => `<span class="badge badge-secondary">${tag}</span>`).join('')}
            </div>
            <div class="material-actions">
                <button class="btn btn-sm btn-primary" onclick="previewMaterial(${material.id})">
                    <i class="fas fa-eye"></i> Xem
                </button>
                <button class="btn btn-sm btn-success" onclick="downloadMaterial(${material.id})">
                    <i class="fas fa-download"></i> Tải
                </button>
                <button class="btn btn-sm btn-outline" onclick="rateMaterial(${material.id})">
                    <i class="fas fa-star"></i> Đánh giá
                </button>
            </div>
        </div>
    `).join('');
    
    // Update pagination
    updatePagination(mockMaterials.length, page);
}

function generateMockMaterials() {
    const categories = ['Giáo trình', 'Slide bài giảng', 'Tài liệu tham khảo', 'Đề thi', 'Đáp án', 'Tài liệu thực hành', 'Đồ án mẫu', 'Báo cáo thực tập', 'Ebook'];
    const authors = ['ThS. Nguyễn Văn A', 'ThS. Trần Thị B', 'TS. Lê Văn C', 'ThS. Phạm Thị D', 'TS. Hoàng Văn E'];
    const tags = ['Java', 'Python', 'JavaScript', 'SQL', 'C++', 'HTML/CSS', 'Network', 'Security', 'AI', 'Data Science'];
    const materials = [];
    
    for (let i = 1; i <= 50; i++) {
        materials.push({
            id: i,
            title: `Tài liệu học tập ${i}`,
            description: `Mô tả chi tiết về tài liệu học tập số ${i}`,
            category: categories[i % categories.length],
            author: authors[i % authors.length],
            fileType: ['pdf', 'doc', 'ppt', 'zip'][i % 4],
            downloads: Math.floor(Math.random() * 500) + 50,
            views: Math.floor(Math.random() * 1000) + 100,
            rating: (Math.random() * 1.5 + 3.5).toFixed(1),
            tags: [tags[i % tags.length], tags[(i + 1) % tags.length]],
            createdAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString()
        });
    }
    
    return materials;
}

function getFileIcon(fileType) {
    const icons = {
        'pdf': 'fa-file-pdf',
        'doc': 'fa-file-word',
        'docx': 'fa-file-word',
        'ppt': 'fa-file-powerpoint',
        'pptx': 'fa-file-powerpoint',
        'zip': 'fa-file-archive'
    };
    return icons[fileType] || 'fa-file';
}

function setupFilters() {
    const categoryFilter = document.getElementById('category-filter');
    const departmentFilter = document.getElementById('department-filter');
    
    categoryFilter.addEventListener('change', filterMaterials);
    departmentFilter.addEventListener('change', filterMaterials);
}

function setupSearch() {
    const searchInput = document.getElementById('search-input');
    let timeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(timeout);
        timeout = setTimeout(filterMaterials, 300);
    });
}

function filterMaterials() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const category = document.getElementById('category-filter').value;
    const department = document.getElementById('department-filter').value;
    
    let filtered = currentMaterials;
    
    if (searchTerm) {
        filtered = filtered.filter(m => 
            m.title.toLowerCase().includes(searchTerm) ||
            m.description.toLowerCase().includes(searchTerm) ||
            m.author.toLowerCase().includes(searchTerm) ||
            m.tags.some(tag => tag.toLowerCase().includes(searchTerm))
        );
    }
    
    if (category) {
        filtered = filtered.filter(m => m.category === category);
    }
    
    if (department) {
        // In real app, filter by department
        filtered = filtered.filter(m => m.id % 2 === 0);
    }
    
    currentMaterials = filtered;
    loadMaterials(1);
}

function updatePagination(total, currentPage) {
    const totalPages = Math.ceil(total / materialsPerPage);
    const pagination = document.getElementById('pagination');
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let html = '<button class="btn btn-sm btn-outline" onclick="changePage(' + (currentPage - 1) + ')" ' + (currentPage === 1 ? 'disabled' : '') + '><i class="fas fa-chevron-left"></i></button>';
    
    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="btn btn-sm ${i === currentPage ? 'btn-primary' : 'btn-outline'}" onclick="changePage(${i})">${i}</button>`;
    }
    
    html += '<button class="btn btn-sm btn-outline" onclick="changePage(' + (currentPage + 1) + ')" ' + (currentPage === totalPages ? 'disabled' : '') + '><i class="fas fa-chevron-right"></i></button>';
    
    pagination.innerHTML = html;
}

function changePage(page) {
    const totalPages = Math.ceil(currentMaterials.length / materialsPerPage);
    if (page < 1 || page > totalPages) return;
    currentPage = page;
    loadMaterials(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openUploadModal() {
    document.getElementById('upload-modal').classList.add('active');
}

function closeUploadModal() {
    document.getElementById('upload-modal').classList.remove('active');
}

function previewMaterial(id) {
    showNotification('Đang mở xem trước tài liệu...', 'info');
}

function downloadMaterial(id) {
    showNotification('Đang tải tài liệu...', 'info');
    // Simulate download
    setTimeout(() => {
        showNotification('Tải xuống thành công!', 'success');
    }, 1500);
}

function rateMaterial(id) {
    showNotification('Đánh giá tài liệu thành công!', 'success');
}

// Upload form handler
document.addEventListener('DOMContentLoaded', () => {
    const uploadForm = document.getElementById('upload-form');
    if (uploadForm) {
        uploadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('upload-title');
            const category = document.getElementById('upload-category');
            const file = document.getElementById('upload-file');
            
            if (title.value && category.value && file.files.length > 0) {
                // Simulate upload
                showNotification('Đang upload tài liệu...', 'info');
                
                setTimeout(() => {
                    closeUploadModal();
                    showNotification('Upload tài liệu thành công!', 'success');
                    loadMaterials(currentPage);
                }, 2000);
            }
        });
    }
});

// Initialize learning page
window.initComponent = initLearning;