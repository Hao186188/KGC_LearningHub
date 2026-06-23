// pages/learning/learning.js
let currentPage = 1;
let perPage = 12;
let allMaterials = [];
let currentFilter = { search: '', category: '', department: '' };

async function initLearning() {
    await loadMaterials();
    setupFilters();
    setupSearch();
}

async function loadMaterials(page = 1) {
    let materials = dataService.getMaterials().filter(m => m.status === 'approved');
    
    // Apply filters
    if (currentFilter.search) {
        const s = currentFilter.search.toLowerCase();
        materials = materials.filter(m => 
            m.title.toLowerCase().includes(s) || 
            m.description?.toLowerCase().includes(s) ||
            m.author?.toLowerCase().includes(s)
        );
    }
    if (currentFilter.category) {
        materials = materials.filter(m => m.category === currentFilter.category);
    }
    if (currentFilter.department) {
        materials = materials.filter(m => m.department === currentFilter.department);
    }
    
    allMaterials = materials;
    const total = materials.length;
    const start = (page - 1) * perPage;
    const paginated = materials.slice(start, start + perPage);
    
    const grid = document.getElementById('learning-materials');
    if (!grid) return;
    
    if (paginated.length === 0) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><i class="fas fa-search"></i><h3>Không tìm thấy tài liệu</h3><p>Thử thay đổi bộ lọc tìm kiếm</p></div>`;
        updatePagination(total, page);
        return;
    }
    
    grid.innerHTML = paginated.map(m => `
        <div class="material-card" onclick="window.router?.navigate('/learning/material/${m.id}')">
            <div class="material-header">
                <i class="fas ${getFileIcon(getFileExtension(m.fileUrl))}" style="color:#ea4335;font-size:28px;"></i>
                <span class="badge badge-primary">${m.category || 'Khác'}</span>
            </div>
            <h3 class="material-title">${m.title || 'Không có tiêu đề'}</h3>
            <p class="material-description">${truncateText(m.description, 100)}</p>
            <p class="material-author"><i class="fas fa-user"></i> ${m.author || 'Không xác định'}</p>
            <div class="material-tags">
                ${(m.tags || []).map(t => `<span class="badge badge-secondary">#${t}</span>`).join('')}
            </div>
            <div class="material-footer">
                <span><i class="fas fa-download"></i> ${m.downloads || 0}</span>
                <span><i class="fas fa-star" style="color:#fbbc04;"></i> ${(m.rating || 0).toFixed(1)}</span>
                <a href="/learning/material/${m.id}" data-route="/learning/material/${m.id}" class="btn btn-sm btn-primary">Xem</a>
            </div>
        </div>
    `).join('');
    
    updatePagination(total, page);
}

function updatePagination(total, page) {
    const totalPages = Math.ceil(total / perPage);
    const pagination = document.getElementById('learning-pagination');
    if (!pagination || totalPages <= 1) { pagination.innerHTML = ''; return; }
    
    let html = `<button class="btn btn-sm btn-outline" onclick="changePage(${page - 1})" ${page === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>`;
    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="btn btn-sm ${i === page ? 'btn-primary' : 'btn-outline'}" onclick="changePage(${i})">${i}</button>`;
    }
    html += `<button class="btn btn-sm btn-outline" onclick="changePage(${page + 1})" ${page === totalPages ? 'disabled' : ''}><i class="fas fa-chevron-right"></i></button>`;
    pagination.innerHTML = html;
}

function changePage(page) {
    const total = allMaterials.length;
    const totalPages = Math.ceil(total / perPage);
    if (page < 1 || page > totalPages) return;
    currentPage = page;
    loadMaterials(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupFilters() {
    const category = document.getElementById('category-filter');
    const department = document.getElementById('department-filter');
    
    category.addEventListener('change', function() {
        currentFilter.category = this.value;
        currentPage = 1;
        loadMaterials(1);
    });
    
    department.addEventListener('change', function() {
        currentFilter.department = this.value;
        currentPage = 1;
        loadMaterials(1);
    });
}

function setupSearch() {
    const input = document.getElementById('search-input');
    let timeout;
    input.addEventListener('input', function() {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            currentFilter.search = this.value.trim();
            currentPage = 1;
            loadMaterials(1);
        }, 300);
    });
}

window.initComponent = initLearning;
window.changePage = changePage;