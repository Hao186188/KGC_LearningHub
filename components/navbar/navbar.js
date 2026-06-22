// components/navbar/navbar.js
(function() {
    'use strict';
    
    let navbarInitialized = false;
    
    function loadNavbarScript() {
        if (navbarInitialized) return;
        navbarInitialized = true;
        
        // Check authentication state
        const user = storage.get('user');
        const authButtons = document.getElementById('auth-buttons');
        const userMenu = document.getElementById('user-menu');
        const userName = document.getElementById('user-name');
        
        if (user) {
            if (authButtons) authButtons.style.display = 'none';
            if (userMenu) {
                userMenu.style.display = 'flex';
                userMenu.classList.add('show');
            }
            if (userName) {
                userName.textContent = user.fullName || user.mssv || 'User';
            }
        } else {
            if (authButtons) authButtons.style.display = 'flex';
            if (userMenu) {
                userMenu.style.display = 'none';
                userMenu.classList.remove('show');
            }
        }
        
        // Set active link
        const currentPath = window.location.pathname || '/';
        document.querySelectorAll('.navbar-menu a[data-route]').forEach(link => {
            const route = link.dataset.route;
            if (route === currentPath || (currentPath === '/' && route === '/')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Setup dropdown toggle
        const dropdownToggle = document.querySelector('.dropdown-toggle');
        if (dropdownToggle) {
            dropdownToggle.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                const menu = this.nextElementSibling;
                if (menu) {
                    menu.classList.toggle('show');
                }
            });
        }
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.dropdown')) {
                document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
                    menu.classList.remove('show');
                });
            }
        });
        
        // Mobile menu toggle
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const navbarMenu = document.querySelector('.navbar-menu');
        
        if (mobileToggle && navbarMenu) {
            // Remove old event listeners by cloning
            const newToggle = mobileToggle.cloneNode(true);
            mobileToggle.parentNode.replaceChild(newToggle, mobileToggle);
            
            newToggle.addEventListener('click', function(e) {
                e.preventDefault();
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
        
        // Close mobile menu when clicking a link
        document.querySelectorAll('.navbar-menu a').forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    const menu = document.querySelector('.navbar-menu');
                    if (menu) {
                        menu.classList.remove('active');
                        const toggle = document.querySelector('.mobile-menu-toggle i');
                        if (toggle) {
                            toggle.className = 'fas fa-bars';
                        }
                    }
                }
            });
        });
    }
    
    // Logout function
    window.logout = function() {
        storage.remove('user');
        storage.remove('token');
        // Update UI
        const authButtons = document.getElementById('auth-buttons');
        const userMenu = document.getElementById('user-menu');
        if (authButtons) authButtons.style.display = 'flex';
        if (userMenu) {
            userMenu.style.display = 'none';
            userMenu.classList.remove('show');
        }
        // Close mobile menu
        const navbarMenu = document.querySelector('.navbar-menu');
        if (navbarMenu) navbarMenu.classList.remove('active');
        // Redirect to home
        if (window.router) {
            window.router.navigate('/');
        } else {
            window.location.href = '/';
        }
    };
    
    // Export for global use
    window.loadNavbarScript = loadNavbarScript;
    
    // Auto-initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadNavbarScript);
    } else {
        // DOM already loaded, but wait a tick for other scripts
        setTimeout(loadNavbarScript, 50);
    }
})();