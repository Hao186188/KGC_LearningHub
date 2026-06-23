// components/navbar/navbar.js
(function() {
    'use strict';
    
    function loadNavbarScript() {
        const user = storage.get('user');
        const authButtons = document.getElementById('auth-buttons');
        const userMenu = document.getElementById('user-menu');
        const userName = document.getElementById('user-name');
        const adminLink = document.getElementById('admin-link');
        
        // Update auth state
        if (user) {
            if (authButtons) authButtons.style.display = 'none';
            if (userMenu) {
                userMenu.style.display = 'flex';
                userMenu.classList.add('show');
            }
            if (userName) {
                userName.textContent = user.fullName || user.mssv || 'User';
            }
            if (adminLink && user.role === 'admin') {
                adminLink.style.display = 'block';
            }
        } else {
            if (authButtons) authButtons.style.display = 'flex';
            if (userMenu) {
                userMenu.style.display = 'none';
                userMenu.classList.remove('show');
            }
            if (adminLink) adminLink.style.display = 'none';
        }
        
        // Active link
        const currentPath = window.location.pathname || '/';
        document.querySelectorAll('.navbar-menu a[data-route]').forEach(link => {
            link.classList.toggle('active', link.dataset.route === currentPath);
        });
        
        // Dropdown toggle
        const dropdownToggle = document.getElementById('user-dropdown');
        const dropdownMenu = document.getElementById('dropdown-menu');
        if (dropdownToggle && dropdownMenu) {
            dropdownToggle.addEventListener('click', function(e) {
                e.stopPropagation();
                dropdownMenu.classList.toggle('show');
            });
            document.addEventListener('click', function() {
                dropdownMenu.classList.remove('show');
            });
        }
        
        // Mobile menu toggle
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const navbarMenu = document.querySelector('.navbar-menu');
        if (mobileToggle && navbarMenu) {
            mobileToggle.addEventListener('click', function(e) {
                e.stopPropagation();
                navbarMenu.classList.toggle('active');
                const icon = this.querySelector('i');
                if (icon) {
                    icon.className = navbarMenu.classList.contains('active') 
                        ? 'fas fa-times' 
                        : 'fas fa-bars';
                }
            });
        }
        
        // Close mobile menu on link click
        document.querySelectorAll('.navbar-menu a[data-route]').forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    const menu = document.querySelector('.navbar-menu');
                    if (menu) menu.classList.remove('active');
                    const toggle = document.querySelector('.mobile-menu-toggle i');
                    if (toggle) toggle.className = 'fas fa-bars';
                }
            });
        });
    }
    
    // Logout
    window.logout = function() {
        storage.remove('user');
        storage.remove('token');
        
        // Update UI
        const authButtons = document.getElementById('auth-buttons');
        const userMenu = document.getElementById('user-menu');
        const adminLink = document.getElementById('admin-link');
        
        if (authButtons) authButtons.style.display = 'flex';
        if (userMenu) {
            userMenu.style.display = 'none';
            userMenu.classList.remove('show');
        }
        if (adminLink) adminLink.style.display = 'none';
        
        // Close menus
        document.querySelector('.navbar-menu')?.classList.remove('active');
        document.querySelector('.dropdown-menu')?.classList.remove('show');
        
        showNotification('Đã đăng xuất', 'info');
        window.router?.navigate('/');
    };
    
    // Export
    window.loadNavbarScript = loadNavbarScript;
    
    // Auto init
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadNavbarScript);
    } else {
        loadNavbarScript();
    }
})();