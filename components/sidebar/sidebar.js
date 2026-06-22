// components/sidebar/sidebar.js
(function() {
    'use strict';
    
    let sidebarInitialized = false;
    
    function initSidebar() {
        if (sidebarInitialized) return;
        sidebarInitialized = true;
        
        // Update user info
        updateUserInfo();
        
        // Set active link
        const currentPath = window.location.pathname || '/';
        document.querySelectorAll('.sidebar-nav a[data-route]').forEach(link => {
            const route = link.dataset.route;
            if (route === currentPath || (currentPath === '/' && route === '/')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Setup sidebar toggle for mobile
        setupSidebarToggle();
        
        // Setup notification badge
        updateNotificationBadge();
        
        // Setup dark mode toggle in sidebar
        setupDarkModeToggle();
    }
    
    function updateUserInfo() {
        const user = storage.get('user');
        const avatarEl = document.getElementById('sidebar-avatar');
        const usernameEl = document.getElementById('sidebar-username');
        const roleEl = document.getElementById('sidebar-role');
        
        if (user) {
            if (avatarEl) {
                avatarEl.src = user.avatar || 'assets/images/avatars/default.png';
            }
            if (usernameEl) {
                usernameEl.textContent = user.fullName || user.mssv || 'User';
            }
            if (roleEl) {
                const roleMap = {
                    'student': 'Sinh viên',
                    'teacher': 'Giảng viên',
                    'admin': 'Quản trị viên'
                };
                roleEl.textContent = roleMap[user.role] || 'Sinh viên';
            }
        } else {
            if (avatarEl) {
                avatarEl.src = 'assets/images/avatars/default.png';
            }
            if (usernameEl) {
                usernameEl.textContent = 'Khách';
            }
            if (roleEl) {
                roleEl.textContent = 'Chưa đăng nhập';
            }
        }
    }
    
    function setupSidebarToggle() {
        // Create overlay if not exists
        let overlay = document.querySelector('.sidebar-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay';
            document.body.appendChild(overlay);
            
            overlay.addEventListener('click', function() {
                closeSidebar();
            });
        }
        
        // Create toggle button if not exists
        let toggleBtn = document.querySelector('.sidebar-toggle');
        if (!toggleBtn) {
            toggleBtn = document.createElement('button');
            toggleBtn.className = 'sidebar-toggle';
            toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
            toggleBtn.setAttribute('aria-label', 'Toggle sidebar');
            document.body.appendChild(toggleBtn);
            
            toggleBtn.addEventListener('click', function() {
                toggleSidebar();
            });
        }
        
        // Close sidebar on route change
        document.addEventListener('click', function(e) {
            const link = e.target.closest('[data-route]');
            if (link && window.innerWidth <= 768) {
                setTimeout(closeSidebar, 100);
            }
        });
    }
    
    function toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        const toggleBtn = document.querySelector('.sidebar-toggle');
        
        if (!sidebar) return;
        
        sidebar.classList.toggle('open');
        if (overlay) overlay.classList.toggle('active');
        if (toggleBtn) {
            const icon = toggleBtn.querySelector('i');
            if (icon) {
                icon.className = sidebar.classList.contains('open') 
                    ? 'fas fa-times' 
                    : 'fas fa-bars';
            }
        }
    }
    
    function closeSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        const toggleBtn = document.querySelector('.sidebar-toggle');
        
        if (!sidebar) return;
        
        sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
        if (toggleBtn) {
            const icon = toggleBtn.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-bars';
            }
        }
    }
    
    function updateNotificationBadge() {
        const badge = document.getElementById('notification-count');
        if (!badge) return;
        
        const notifications = storage.get('notifications') || [];
        const unread = notifications.filter(n => !n.is_read).length;
        badge.textContent = unread;
        badge.style.display = unread > 0 ? 'inline-block' : 'none';
    }
    
    function setupDarkModeToggle() {
        const toggle = document.getElementById('sidebar-dark-toggle');
        if (!toggle) return;
        
        // Update icon based on current theme
        const isDark = ThemeManager.isDark();
        toggle.innerHTML = `
            <i class="fas ${isDark ? 'fa-sun' : 'fa-moon'}"></i>
            <span>${isDark ? 'Chế độ sáng' : 'Chế độ tối'}</span>
        `;
        
        toggle.addEventListener('click', function() {
            ThemeManager.toggle();
            // Update this button
            const isDarkNow = ThemeManager.isDark();
            this.innerHTML = `
                <i class="fas ${isDarkNow ? 'fa-sun' : 'fa-moon'}"></i>
                <span>${isDarkNow ? 'Chế độ sáng' : 'Chế độ tối'}</span>
            `;
        });
    }
    
    // Listen for theme changes
    document.addEventListener('themeChanged', function() {
        const toggle = document.getElementById('sidebar-dark-toggle');
        if (toggle) {
            const isDark = ThemeManager.isDark();
            toggle.innerHTML = `
                <i class="fas ${isDark ? 'fa-sun' : 'fa-moon'}"></i>
                <span>${isDark ? 'Chế độ sáng' : 'Chế độ tối'}</span>
            `;
        }
    });
    
    // Export
    window.initSidebar = initSidebar;
    window.toggleSidebar = toggleSidebar;
    window.closeSidebar = closeSidebar;
    window.updateNotificationBadge = updateNotificationBadge;
    
    // Auto-initialize
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSidebar);
    } else {
        setTimeout(initSidebar, 50);
    }
})();