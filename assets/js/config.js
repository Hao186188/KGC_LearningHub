// assets/js/config.js - Hoàn chỉnh
const CONFIG = {
    APP_NAME: 'KGC LearningHub',
    APP_VERSION: '1.0.0',
    APP_DESCRIPTION: 'Nền tảng học tập dành riêng cho sinh viên Trường Cao đẳng Nghề Kiên Giang',
    API_BASE_URL: 'http://localhost:3000/api',
    STORAGE_PREFIX: 'kgc_',
    DEFAULT_THEME: 'light',
    
    // Các danh mục
    CATEGORIES: {
        LEARNING: [
            'Giáo trình',
            'Slide bài giảng',
            'Tài liệu tham khảo',
            'Đề thi',
            'Đáp án',
            'Tài liệu thực hành',
            'Đồ án mẫu',
            'Báo cáo thực tập',
            'Ebook'
        ],
        KNOWLEDGE: [
            'Học tập',
            'Thủ thuật học tập',
            'Kinh nghiệm thực tập',
            'Kinh nghiệm phỏng vấn',
            'Lập trình',
            'Mạng máy tính',
            'An ninh mạng',
            'AI',
            'Khoa học'
        ],
        FORUM: [
            'Thảo luận tự do',
            'Công nghệ',
            'Học tập',
            'Câu lạc bộ',
            'Hoạt động đoàn hội'
        ],
        QA: [
            'Học tập',
            'Công nghệ',
            'Nhà trường',
            'Thực tập',
            'Việc làm'
        ],
        CONFESSION: [
            'Chuyện học tập',
            'Chuyện tình cảm',
            'Tâm sự sinh viên',
            'Góc khuất đời sinh viên'
        ],
        EVENTS: [
            'Workshop',
            'Seminar',
            'Cuộc thi',
            'Tuyển dụng'
        ],
        JOBS: [
            'Thực tập sinh',
            'Part-time',
            'Full-time',
            'Freelancer'
        ],
        CLUBS: [
            'CNTT',
            'Tiếng Anh',
            'Kỹ năng mềm',
            'Thể thao',
            'Âm nhạc',
            'Nhiếp ảnh'
        ]
    },
    
    // Các khoa
    DEPARTMENTS: [
        { id: 'cntt', name: 'Công nghệ thông tin' },
        { id: 'dien', name: 'Điện - Điện tử' },
        { id: 'cokhi', name: 'Cơ khí' },
        { id: 'ketoan', name: 'Kế toán' },
        { id: 'qtkd', name: 'Quản trị kinh doanh' },
        { id: 'dulich', name: 'Du lịch' },
        { id: 'ngoaingu', name: 'Ngoại ngữ' }
    ],
    
    // Các ngành học
    MAJORS: {
        'cntt': [
            'Lập trình Web',
            'Lập trình Mobile',
            'Khoa học dữ liệu',
            'An ninh mạng',
            'Mạng máy tính',
            'Quản trị hệ thống'
        ],
        'dien': [
            'Điện công nghiệp',
            'Điện tử viễn thông',
            'Tự động hóa'
        ],
        'cokhi': [
            'Cơ khí chế tạo',
            'Cơ khí ô tô',
            'Cơ khí xây dựng'
        ],
        'ketoan': [
            'Kế toán doanh nghiệp',
            'Kế toán ngân hàng',
            'Kiểm toán'
        ],
        'qtkd': [
            'Quản trị doanh nghiệp',
            'Quản trị nhân sự',
            'Marketing',
            'Logistics'
        ],
        'dulich': [
            'Quản trị khách sạn',
            'Hướng dẫn du lịch',
            'Sự kiện và tổ chức'
        ],
        'ngoaingu': [
            'Tiếng Anh thương mại',
            'Tiếng Trung',
            'Tiếng Nhật'
        ]
    },
    
    // Các huy hiệu
    BADGES: {
        'first_share': {
            name: 'Người chia sẻ đầu tiên',
            icon: 'fa-star',
            color: '#FFD700'
        },
        'top_contributor': {
            name: 'Đóng góp xuất sắc',
            icon: 'fa-trophy',
            color: '#FF6B35'
        },
        'helpful': {
            name: 'Hỗ trợ tích cực',
            icon: 'fa-hand-holding-heart',
            color: '#34A853'
        },
        'expert': {
            name: 'Chuyên gia',
            icon: 'fa-crown',
            color: '#9C27B0'
        },
        'popular': {
            name: 'Phổ biến',
            icon: 'fa-fire',
            color: '#EA4335'
        }
    },
    
    // Cấu hình file upload
    UPLOAD: {
        MAX_FILE_SIZE: 50 * 1024 * 1024,
        ALLOWED_TYPES: ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'zip', 'rar', 'mp4', 'mp3', 'jpg', 'png', 'gif'],
        MAX_FILES: 5
    },
    
    // Phân trang
    PAGINATION: {
        DEFAULT_PER_PAGE: 12,
        PER_PAGE_OPTIONS: [6, 12, 24, 48]
    }
};

// Theme Manager
const ThemeManager = {
    currentTheme: localStorage.getItem('theme') || CONFIG.DEFAULT_THEME,
    
    init() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        this.updateToggleButton();
        this.applyTheme();
    },
    
    toggle() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
        this.updateToggleButton();
        this.applyTheme();
        // Dispatch event
        document.dispatchEvent(new CustomEvent('themeChanged', { 
            detail: { theme: this.currentTheme } 
        }));
    },
    
    updateToggleButton() {
        const toggles = document.querySelectorAll('.dark-mode-toggle');
        toggles.forEach(toggle => {
            if (toggle) {
                toggle.innerHTML = this.currentTheme === 'light' 
                    ? '<i class="fas fa-moon"></i>' 
                    : '<i class="fas fa-sun"></i>';
                toggle.setAttribute('aria-label', 
                    this.currentTheme === 'light' ? 'Chuyển sang chế độ tối' : 'Chuyển sang chế độ sáng'
                );
            }
        });
    },
    
    applyTheme() {
        document.body.style.backgroundColor = this.currentTheme === 'dark' ? '#1a1a2e' : '#f8f9fa';
        document.body.style.color = this.currentTheme === 'dark' ? '#e8eaed' : '#202124';
        
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.content = this.currentTheme === 'dark' ? '#1a1a2e' : '#ffffff';
        }
    },
    
    getCurrentTheme() {
        return this.currentTheme;
    },
    
    isDark() {
        return this.currentTheme === 'dark';
    }
};

// Export
window.CONFIG = CONFIG;
window.ThemeManager = ThemeManager;