// components/footer/footer.js
(function() {
    'use strict';
    
    function initFooter() {
        // Update current year
        const yearEl = document.querySelector('.current-year');
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }
    }
    
    window.initFooter = initFooter;
    
    // Auto init
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFooter);
    } else {
        initFooter();
    }
})();