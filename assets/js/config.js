// assets/js/config.js
const CONFIG = {
    APP_NAME: 'KGC LearningHub',
    APP_VERSION: '1.0.0',
    APP_DESCRIPTION: 'Nền tảng học tập dành riêng cho sinh viên Trường Cao đẳng Nghề Kiên Giang',
    STORAGE_PREFIX: 'kgc_',
    DEFAULT_THEME: 'light',
    
    DEPARTMENTS: [
        { id: 'cntt', name: 'Công nghệ thông tin' },
        { id: 'dien', name: 'Điện - Điện tử' },
        { id: 'cokhi', name: 'Cơ khí' },
        { id: 'ketoan', name: 'Kế toán' },
        { id: 'qtkd', name: 'Quản trị kinh doanh' },
        { id: 'dulich', name: 'Du lịch' },
        { id: 'ngoaingu', name: 'Ngoại ngữ' }
    ],
    
    MATERIAL_CATEGORIES: [
        'Giáo trình', 'Slide bài giảng', 'Tài liệu tham khảo',
        'Đề thi', 'Đáp án', 'Tài liệu thực hành',
        'Đồ án mẫu', 'Báo cáo thực tập', 'Ebook'
    ],
    
    UPLOAD: {
        MAX_FILE_SIZE: 50 * 1024 * 1024,
        ALLOWED_TYPES: ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'zip', 'rar'],
        MAX_FILES: 5
    },
    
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
        document.dispatchEvent(new CustomEvent('themeChanged'));
    },
    
    updateToggleButton() {
        document.querySelectorAll('.dark-mode-toggle').forEach(el => {
            if (el) {
                el.innerHTML = this.currentTheme === 'light' 
                    ? '<i class="fas fa-moon"></i>' 
                    : '<i class="fas fa-sun"></i>';
                el.setAttribute('aria-label', 
                    this.currentTheme === 'light' ? 'Chuyển sang chế độ tối' : 'Chuyển sang chế độ sáng'
                );
            }
        });
    },
    
    applyTheme() {
        // Cập nhật meta theme-color
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.content = this.currentTheme === 'dark' ? '#1a1a2e' : '#ffffff';
        }
    },
    
    isDark() {
        return this.currentTheme === 'dark';
    }
};

window.CONFIG = CONFIG;
window.ThemeManager = ThemeManager;