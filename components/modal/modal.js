// components/modal/modal.js
(function() {
    'use strict';
    
    class Modal {
        constructor() {
            this.overlay = document.getElementById('modal-overlay');
            this.title = document.getElementById('modal-title');
            this.body = document.getElementById('modal-body');
            this.footer = document.getElementById('modal-footer');
            this.closeBtn = document.getElementById('modal-close');
            this.cancelBtn = document.getElementById('modal-cancel');
            this.confirmBtn = document.getElementById('modal-confirm');
            this.onConfirm = null;
            this.onCancel = null;
            this.onClose = null;
            
            this.setupEvents();
        }
        
        setupEvents() {
            // Close button
            if (this.closeBtn) {
                this.closeBtn.addEventListener('click', () => this.close());
            }
            
            // Cancel button
            if (this.cancelBtn) {
                this.cancelBtn.addEventListener('click', () => {
                    if (this.onCancel) this.onCancel();
                    this.close();
                });
            }
            
            // Confirm button
            if (this.confirmBtn) {
                this.confirmBtn.addEventListener('click', () => {
                    if (this.onConfirm) this.onConfirm();
                });
            }
            
            // Click outside
            if (this.overlay) {
                this.overlay.addEventListener('click', (e) => {
                    if (e.target === this.overlay) {
                        this.close();
                    }
                });
            }
            
            // ESC key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isOpen()) {
                    this.close();
                }
            });
        }
        
        open(options = {}) {
            const {
                title = 'Modal',
                content = '',
                size = 'medium',
                showFooter = true,
                confirmText = 'Xác nhận',
                cancelText = 'Hủy',
                onConfirm = null,
                onCancel = null,
                onClose = null
            } = options;
            
            if (this.title) this.title.textContent = title;
            if (this.body) this.body.innerHTML = content;
            
            if (this.footer) {
                this.footer.style.display = showFooter ? 'flex' : 'none';
            }
            
            if (this.confirmBtn) {
                this.confirmBtn.textContent = confirmText;
            }
            
            if (this.cancelBtn) {
                this.cancelBtn.textContent = cancelText;
            }
            
            // Set size
            if (this.overlay) {
                const container = this.overlay.querySelector('.modal-container');
                if (container) {
                    container.className = 'modal-container';
                    if (size) container.classList.add(size);
                }
            }
            
            this.onConfirm = onConfirm;
            this.onCancel = onCancel;
            this.onClose = onClose;
            
            if (this.overlay) {
                this.overlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }
        
        close() {
            if (this.overlay) {
                this.overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
            if (this.onClose) this.onClose();
        }
        
        isOpen() {
            return this.overlay && this.overlay.classList.contains('active');
        }
        
        setContent(html) {
            if (this.body) {
                this.body.innerHTML = html;
            }
        }
        
        setTitle(title) {
            if (this.title) {
                this.title.textContent = title;
            }
        }
        
        setConfirmText(text) {
            if (this.confirmBtn) {
                this.confirmBtn.textContent = text;
            }
        }
        
        setCancelText(text) {
            if (this.cancelBtn) {
                this.cancelBtn.textContent = text;
            }
        }
    }
    
    // Create global instance
    window.Modal = Modal;
    window.modal = new Modal();
})();