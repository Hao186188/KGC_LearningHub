// components/footer/footer.js
(function() {
    'use strict';
    
    function initFooter() {
        const footer = document.querySelector('.footer');
        if (!footer) return;
        
        // Update current year
        const yearEl = footer.querySelector('.current-year');
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }
    }
    
    // Export
    window.initFooter = initFooter;
    
    // Auto-initialize
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFooter);
    } else {
        setTimeout(initFooter, 50);
    }
})();