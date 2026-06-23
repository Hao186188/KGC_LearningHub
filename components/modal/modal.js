// components/modal/modal.js
(function() {
    'use strict';
    
    const overlay = document.getElementById('modal-overlay');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    const confirmBtn = document.getElementById('modal-confirm');
    const closeBtn = document.querySelector('.modal-close');
    
    let onConfirmCallback = null;
    let onCloseCallback = null;
    
    // Open modal
    window.openModal = function(options = {}) {
        const {
            title: modalTitle = 'Modal',
            content = '',
            confirmText = 'Xác nhận',
            showFooter = true,
            size = 'medium',
            onConfirm = null,
            onClose = null
        } = options;
        
        if (title) title.textContent = modalTitle;
        if (body) body.innerHTML = content;
        if (confirmBtn) confirmBtn.textContent = confirmText;
        
        onConfirmCallback = onConfirm;
        onCloseCallback = onClose;
        
        // Size
        const container = overlay?.querySelector('.modal-container');
        if (container) {
            container.className = 'modal-container';
            if (size) container.classList.add(size);
        }
        
        // Footer
        const footer = document.getElementById('modal-footer');
        if (footer) {
            footer.style.display = showFooter ? 'flex' : 'none';
        }
        
        if (overlay) {
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };
    
    // Close modal
    window.closeModal = function() {
        if (overlay) {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
        if (onCloseCallback) {
            onCloseCallback();
            onCloseCallback = null;
        }
    };
    
    // Confirm
    if (confirmBtn) {
        confirmBtn.addEventListener('click', function() {
            if (onConfirmCallback) {
                onConfirmCallback();
            }
            closeModal();
        });
    }
    
    // Close button
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    // Click outside
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    }
    
    // ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
})();