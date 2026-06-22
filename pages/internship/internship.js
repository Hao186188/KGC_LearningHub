// pages/internship/internship.js
(function() {
    'use strict';
    
    let currentFilter = 'all';
    let currentCategory = 'all';
    let currentPage = 1;
    const perPage = 5;
    let allJobs = [];
    
    function initInternship() {
        loadJobs();
        setupFilters();
        setupCategoryFilter();
    }
    
    function loadJobs(page = 1) {
        const mockJobs = generateMockJobs();
        allJobs = mockJobs;
        
        // Apply filters
        let filtered = allJobs;
        if (currentFilter !== 'all') {
            filtered = allJobs.filter(j => j.type === currentFilter);
        }
        if (currentCategory !== 'all') {
            filtered = allJobs.filter(j => j.category === currentCategory);
        }
        
        // Paginate
        const start = (page - 1) * perPage;
        const end = start + perPage;
        const paginated = filtered.slice(start, end);
        
        const list = document.getElementById('jobs-list');
        
        if (paginated.length === 0) {
            list.innerHTML = `
                <div class="empty-state" style="text-align: center; padding: 60px 0;">
                    <i class="fas fa-briefcase" style="font-size: 48px; color: var(--text-secondary); opacity: 0.3;"></i>
                    <h3 style="margin: 16px 0 8px;">Không có tin tuyển dụng</h3>
                    <p style="color: var(--text-secondary);">Hiện tại chưa có tin tuyển dụng nào phù hợp</p>
                </div>
            `;
            document.getElementById('internship-pagination').innerHTML = '';
            return;
        }
        
        list.innerHTML = paginated.map(job => `
            <div class="job-item">
                <div class="job-header">
                    <div>
                        <div class="job-title">${job.title}</div>
                        <div class="job-company"><i class="fas fa-building"></i> ${job.company}</div>
                    </div>
                    <span class="job-badge ${job.type}">
                        ${job.type === 'internship' ? 'Thực tập' : 
                          job.type === 'parttime' ? 'Part-time' : 
                          job.type === 'fulltime' ? 'Full-time' : 'Freelance'}
                    </span>
                </div>
                <p class="job-description">${job.description}</p>
                <div class="job-meta">
                    <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                    <span><i class="fas fa-money-bill"></i> ${job.salary}</span>
                    <span><i class="fas fa-calendar-alt"></i> Hạn nộp: ${new Date(job.deadline).toLocaleDateString('vi-VN')}</span>
                    <span><i class="fas fa-tag"></i> ${job.category}</span>
                </div>
                <div class="job-actions">
                    <button class="btn btn-primary" onclick="applyJob('${job.id}')">
                        <i class="fas fa-paper-plane"></i> Ứng tuyển
                    </button>
                    <button class="btn btn-outline" onclick="viewJob('${job.id}')">
                        <i class="fas fa-info-circle"></i> Chi tiết
                    </button>
                </div>
            </div>
        `).join('');
        
        updatePagination(filtered.length, page);
    }
    
    function generateMockJobs() {
        const companies = ['FPT Software', 'Viettel', 'CMC Global', 'TMA Solutions', 'KMS Technology', 'Samsung'];
        const types = ['internship', 'parttime', 'fulltime', 'freelance'];
        const categories = ['cntt', 'dien', 'cokhi', 'ketoan', 'qtkd'];
        const titles = [
            'Lập trình viên Java', 'Developer React', 'Kỹ sư Mạng', 'Nhân viên Kế toán',
            'Chuyên viên Marketing', 'Kỹ sư Điện tử', 'Lập trình viên Python',
            'Nhân viên IT Support', 'Thiết kế UI/UX', 'Phân tích dữ liệu'
        ];
        
        return titles.map((t, i) => ({
            id: 'job_' + (i + 1),
            title: t,
            company: companies[i % companies.length],
            description: `Mô tả công việc chi tiết cho vị trí ${t}. Yêu cầu ứng viên có kiến thức và kỹ năng phù hợp.`,
            type: types[i % types.length],
            category: categories[i % categories.length],
            location: ['Hà Nội', 'TP.HCM', 'Đà Nẵng', 'Cần Thơ', 'Bình Dương'][i % 5],
            salary: ['8-15 triệu', '10-20 triệu', '15-30 triệu', 'Thỏa thuận', '5-10 triệu'][i % 5],
            deadline: new Date(Date.now() + (15 + i * 5) * 24 * 60 * 60 * 1000),
            createdAt: new Date(Date.now() - i * 2 * 24 * 60 * 60 * 1000).toISOString()
        }));
    }
    
    function setupFilters() {
        const buttons = document.querySelectorAll('.internship-filters .filter-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', function() {
                buttons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilter = this.dataset.filter;
                currentPage = 1;
                loadJobs(currentPage);
            });
        });
    }
    
    function setupCategoryFilter() {
        const select = document.getElementById('internship-category');
        if (select) {
            select.addEventListener('change', function() {
                currentCategory = this.value;
                currentPage = 1;
                loadJobs(currentPage);
            });
        }
    }
    
    function updatePagination(total, currentPage) {
        const totalPages = Math.ceil(total / perPage);
        const pagination = document.getElementById('internship-pagination');
        
        if (totalPages <= 1) {
            pagination.innerHTML = '';
            return;
        }
        
        let html = `<button class="btn btn-sm btn-outline" onclick="changeInternshipPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>`;
        
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="btn btn-sm ${i === currentPage ? 'btn-primary' : 'btn-outline'}" onclick="changeInternshipPage(${i})">${i}</button>`;
        }
        
        html += `<button class="btn btn-sm btn-outline" onclick="changeInternshipPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}><i class="fas fa-chevron-right"></i></button>`;
        
        pagination.innerHTML = html;
    }
    
    window.changeInternshipPage = function(page) {
        let filtered = allJobs;
        if (currentFilter !== 'all') {
            filtered = allJobs.filter(j => j.type === currentFilter);
        }
        if (currentCategory !== 'all') {
            filtered = allJobs.filter(j => j.category === currentCategory);
        }
        const totalPages = Math.ceil(filtered.length / perPage);
        if (page < 1 || page > totalPages) return;
        currentPage = page;
        loadJobs(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    window.applyJob = function(id) {
        const job = allJobs.find(j => j.id === id);
        if (job) {
            showNotification(`Đã gửi đơn ứng tuyển cho vị trí ${job.title}`, 'success');
        }
    };
    
    window.viewJob = function(id) {
        showNotification('Đang mở chi tiết tin tuyển dụng...', 'info');
    };
    
    // Initialize
    window.initInternship = initInternship;
    window.initComponent = initInternship;
})();