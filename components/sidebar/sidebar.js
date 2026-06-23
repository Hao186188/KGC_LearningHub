// components/sidebar/sidebar.js - Hoàn chỉnh
(function() {
    'use strict';
    
    let isCollapsed = false;
    let isMobile = window.innerWidth <= 768;
    
    function initSidebar() {
        const user = storage.get('user');
        const avatar = document.getElementById('sidebar-avatar');
        const username = document.getElementById('sidebar-username');
        const role = document.getElementById('sidebar-role');
        const adminLink = document.getElementById('sidebar-admin-link');
        
        // Update user info
        if (user) {
            if (username) username.textContent = user.fullName || user.mssv || 'User';
            if (role) {
                role.textContent = user.role === 'admin' ? 'Quản trị viên' : 
                                  user.role === 'teacher' ? 'Giảng viên' : 'Sinh viên';
            }
            if (avatar && user.avatar) {
                avatar.src = user.avatar;
            }
            if (adminLink && user.role === 'admin') {
                adminLink.style.display = 'flex';
            }
        } else {
            if (username) username.textContent = 'Khách';
            if (role) role.textContent = 'Chưa đăng nhập';
            if (adminLink) adminLink.style.display = 'none';
        }
        
        // Active link
        const currentPath = window.location.pathname || '/';
        document.querySelectorAll('.sidebar-nav a[data-route]').forEach(link => {
            link.classList.toggle('active', link.dataset.route === currentPath);
        });
        
        // Notification badge
        updateSidebarBadge();
        
        // Setup sidebar toggle (show/hide for mobile)
        setupSidebarToggle();
        
        // Setup sidebar collapse (expand/collapse for desktop)
        setupSidebarCollapse();
        
        // Setup dark mode toggle
        setupDarkModeToggle();
        
        // Restore collapsed state
        restoreCollapsedState();
        
        // Handle resize
        window.addEventListener('resize', handleResize);
    }
    
    // === COLLAPSE/EXPAND ===
    function setupSidebarCollapse() {
        const toggleBtn = document.getElementById('sidebar-collapse-toggle');
        const sidebar = document.querySelector('.sidebar');
        
        if (!toggleBtn || !sidebar) return;
        
        toggleBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleCollapse();
        });
    }
    
    function toggleCollapse() {
        const sidebar = document.querySelector('.sidebar');
        const toggleBtn = document.getElementById('sidebar-collapse-toggle');
        
        if (!sidebar) return;
        
        // Don't allow collapse on mobile
        if (window.innerWidth <= 768) {
            return;
        }
        
        isCollapsed = !isCollapsed;
        sidebar.classList.toggle('collapsed', isCollapsed);
        
        // Update button icon
        if (toggleBtn) {
            const icon = toggleBtn.querySelector('i');
            if (icon) {
                icon.className = isCollapsed ? 'fas fa-chevron-right' : 'fas fa-chevron-left';
            }
        }
        
        // Save state
        storage.set('sidebar_collapsed', isCollapsed);
        
        // Trigger resize event for content adjustment
        window.dispatchEvent(new Event('resize'));
    }
    
    function restoreCollapsedState() {
        const sidebar = document.querySelector('.sidebar');
        const toggleBtn = document.getElementById('sidebar-collapse-toggle');
        
        if (!sidebar) return;
        
        // Only restore on desktop
        if (window.innerWidth > 768) {
            const saved = storage.get('sidebar_collapsed', false);
            isCollapsed = saved;
            sidebar.classList.toggle('collapsed', isCollapsed);
            
            if (toggleBtn) {
                const icon = toggleBtn.querySelector('i');
                if (icon) {
                    icon.className = isCollapsed ? 'fas fa-chevron-right' : 'fas fa-chevron-left';
                }
            }
        }
    }
    
    // === SIDEBAR TOGGLE (Show/Hide for mobile) ===
    function setupSidebarToggle() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        const toggleBtn = document.getElementById('sidebar-toggle-btn');
        
        if (!sidebar) return;
        
        // Toggle button
        if (toggleBtn) {
            toggleBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                toggleSidebar();
            });
        }
        
        // Overlay click
        if (overlay) {
            overlay.addEventListener('click', closeSidebar);
        }
        
        // Close sidebar on route change for mobile
        document.addEventListener('click', function(e) {
            const link = e.target.closest('[data-route]');
            if (link && window.innerWidth <= 768) {
                setTimeout(closeSidebar, 150);
            }
        });
    }
    
    function toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        const toggleBtn = document.getElementById('sidebar-toggle-btn');
        
        if (!sidebar) return;
        
        const isOpen = sidebar.classList.contains('open');
        
        if (isOpen) {
            closeSidebar();
        } else {
            openSidebar();
        }
    }
    
    function openSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        const toggleBtn = document.getElementById('sidebar-toggle-btn');
        
        if (!sidebar) return;
        
        sidebar.classList.add('open');
        if (overlay) overlay.classList.add('active');
        if (toggleBtn) {
            const icon = toggleBtn.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-times';
            }
        }
        document.body.style.overflow = 'hidden';
    }
    
    function closeSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        const toggleBtn = document.getElementById('sidebar-toggle-btn');
        
        if (!sidebar) return;
        
        sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
        if (toggleBtn) {
            const icon = toggleBtn.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-bars';
            }
        }
        document.body.style.overflow = '';
    }
    
    // === HANDLE RESIZE ===
    function handleResize() {
        const wasMobile = isMobile;
        isMobile = window.innerWidth <= 768;
        const sidebar = document.querySelector('.sidebar');
        const toggleBtn = document.getElementById('sidebar-collapse-toggle');
        
        if (!sidebar) return;
        
        // If switching from mobile to desktop
        if (wasMobile && !isMobile) {
            closeSidebar();
            // Restore collapsed state
            const saved = storage.get('sidebar_collapsed', false);
            isCollapsed = saved;
            sidebar.classList.toggle('collapsed', isCollapsed);
            if (toggleBtn) {
                const icon = toggleBtn.querySelector('i');
                if (icon) {
                    icon.className = isCollapsed ? 'fas fa-chevron-right' : 'fas fa-chevron-left';
                }
            }
        }
        
        // If switching from desktop to mobile
        if (!wasMobile && isMobile) {
            sidebar.classList.remove('collapsed');
            isCollapsed = false;
            if (toggleBtn) {
                const icon = toggleBtn.querySelector('i');
                if (icon) {
                    icon.className = 'fas fa-chevron-left';
                }
            }
        }
    }
    
    // === NOTIFICATION BADGE ===
    function updateSidebarBadge() {
        const notifications = storage.get('notifications') || [];
        const unread = notifications.filter(n => !n.isRead).length;
        const badge = document.getElementById('sidebar-noti-count');
        if (badge) {
            badge.textContent = unread;
            badge.style.display = unread > 0 ? 'inline-block' : 'none';
        }
    }
    
    // === DARK MODE ===
    function setupDarkModeToggle() {
        const toggle = document.getElementById('sidebar-dark-toggle');
        if (!toggle) return;
        
        const isDark = ThemeManager.isDark();
        toggle.innerHTML = `
            <i class="fas ${isDark ? 'fa-sun' : 'fa-moon'}"></i>
            <span>${isDark ? 'Chế độ sáng' : 'Chế độ tối'}</span>
        `;
        
        toggle.addEventListener('click', function() {
            ThemeManager.toggle();
            const isDarkNow = ThemeManager.isDark();
            this.innerHTML = `
                <i class="fas ${isDarkNow ? 'fa-sun' : 'fa-moon'}"></i>
                <span>${isDarkNow ? 'Chế độ sáng' : 'Chế độ tối'}</span>
            `;
        });
    }
    
    // === LISTENERS ===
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
    
    window.addEventListener('storage', function(e) {
        if (e.key === CONFIG.STORAGE_PREFIX + 'notifications') {
            updateSidebarBadge();
        }
    });
    
    // === EXPORT ===
    window.initSidebar = initSidebar;
    window.toggleSidebar = toggleSidebar;
    window.openSidebar = openSidebar;
    window.closeSidebar = closeSidebar;
    window.toggleCollapse = toggleCollapse;
    window.updateSidebarBadge = updateSidebarBadge;
    
    // === AUTO INIT ===
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSidebar);
    } else {
        initSidebar();
    }
})();