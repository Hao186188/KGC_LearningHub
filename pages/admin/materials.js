// pages/admin/materials.js
(function() {
    'use strict';
    
    let currentFilter = 'all';
    
    function initAdminMaterials() {
        const user = storage.get('user');
        if (!user || user.role !== 'admin') {
            showNotification('Bạn không có quyền truy cập', 'error');
            return;
        }
        loadMaterials();
        setupFilter();
    }
    
    function loadMaterials() {
        const materials = storage.get('materials') || [];
        const users = storage.get('users') || [];
        
        let filtered = materials;
        if (currentFilter !== 'all') {
            filtered = materials.filter(m => m.status === currentFilter);
        }
        
        const tbody = document.getElementById('materials-table-body');
        
        if (filtered.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-secondary);">
                        Chưa có tài liệu nào
                    </td>
                </tr>
            `;
            return;
        }
        
        tbody.innerHTML = filtered.map((material, index) => {
            const author = users.find(u => u.id === material.authorId);
            return `
                <tr>
                    <td>${index + 1}</td>
                    <td>${material.title || 'N/A'}</td>
                    <td>${material.category || 'N/A'}</td>
                    <td>${author ? author.fullName : 'Không xác định'}</td>
                    <td>
                        <span class="status-badge ${material.status || 'pending'}">
                            ${material.status === 'approved' ? 'Đã duyệt' : 
                              material.status === 'rejected' ? 'Từ chối' : 'Chờ duyệt'}
                        </span>
                    </td>
                    <td>${material.downloads || 0}</td>
                    <td>
                        ${material.status === 'pending' ? `
                            <button class="btn btn-sm btn-success" onclick="approveMaterial('${material.id}')">
                                <i class="fas fa-check"></i>
                            </button>
                            <button class="btn btn-sm btn-danger" onclick="rejectMaterial('${material.id}')">
                                <i class="fas fa-times"></i>
                            </button>
                        ` : ''}
                        <button class="btn btn-sm btn-danger" onclick="deleteMaterial('${material.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }
    
    function setupFilter() {
        const select = document.getElementById('material-status-filter');
        if (select) {
            select.addEventListener('change', function() {
                currentFilter = this.value;
                loadMaterials();
            });
        }
    }
    
    window.approveMaterial = function(id) {
        const materials = storage.get('materials') || [];
        const material = materials.find(m => m.id === id);
        if (material) {
            material.status = 'approved';
            storage.set('materials', materials);
            loadMaterials();
            showNotification('Đã duyệt tài liệu', 'success');
        }
    };
    
    window.rejectMaterial = function(id) {
        const materials = storage.get('materials') || [];
        const material = materials.find(m => m.id === id);
        if (material) {
            material.status = 'rejected';
            storage.set('materials', materials);
            loadMaterials();
            showNotification('Đã từ chối tài liệu', 'warning');
        }
    };
    
    window.deleteMaterial = function(id) {
        if (confirm('Bạn có chắc muốn xóa tài liệu này?')) {
            const materials = storage.get('materials') || [];
            const filtered = materials.filter(m => m.id !== id);
            storage.set('materials', filtered);
            loadMaterials();
            showNotification('Đã xóa tài liệu', 'success');
        }
    };
    
    window.initAdminMaterials = initAdminMaterials;
    window.initComponent = initAdminMaterials;
})();