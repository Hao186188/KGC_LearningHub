// assets/js/storage.js - Hoàn chỉnh
(function() {
    'use strict';
    
    class StorageManager {
        constructor() {
            this.prefix = CONFIG.STORAGE_PREFIX || 'kgc_';
            this.memoryCache = new Map();
            this.listeners = new Map();
        }
        
        // Local Storage
        set(key, value) {
            try {
                const serialized = JSON.stringify(value);
                localStorage.setItem(this.prefix + key, serialized);
                this.memoryCache.set(key, value);
                this.notify(key, value);
                return true;
            } catch (error) {
                console.error('Storage set error:', error);
                return false;
            }
        }
        
        get(key, defaultValue = null) {
            try {
                if (this.memoryCache.has(key)) {
                    return this.memoryCache.get(key);
                }
                
                const data = localStorage.getItem(this.prefix + key);
                if (data) {
                    const parsed = JSON.parse(data);
                    this.memoryCache.set(key, parsed);
                    return parsed;
                }
                return defaultValue;
            } catch (error) {
                console.error('Storage get error:', error);
                return defaultValue;
            }
        }
        
        remove(key) {
            try {
                localStorage.removeItem(this.prefix + key);
                this.memoryCache.delete(key);
                this.notify(key, null, true);
                return true;
            } catch (error) {
                console.error('Storage remove error:', error);
                return false;
            }
        }
        
        clear() {
            try {
                const keys = Object.keys(localStorage);
                keys.forEach(key => {
                    if (key.startsWith(this.prefix)) {
                        localStorage.removeItem(key);
                        this.memoryCache.delete(key.replace(this.prefix, ''));
                    }
                });
                return true;
            } catch (error) {
                console.error('Storage clear error:', error);
                return false;
            }
        }
        
        has(key) {
            return localStorage.getItem(this.prefix + key) !== null;
        }
        
        // Session Storage
        setSession(key, value) {
            try {
                sessionStorage.setItem(this.prefix + key, JSON.stringify(value));
                return true;
            } catch (error) {
                console.error('Session set error:', error);
                return false;
            }
        }
        
        getSession(key, defaultValue = null) {
            try {
                const data = sessionStorage.getItem(this.prefix + key);
                return data ? JSON.parse(data) : defaultValue;
            } catch (error) {
                console.error('Session get error:', error);
                return defaultValue;
            }
        }
        
        removeSession(key) {
            try {
                sessionStorage.removeItem(this.prefix + key);
                return true;
            } catch (error) {
                console.error('Session remove error:', error);
                return false;
            }
        }
        
        clearSession() {
            try {
                const keys = Object.keys(sessionStorage);
                keys.forEach(key => {
                    if (key.startsWith(this.prefix)) {
                        sessionStorage.removeItem(key);
                    }
                });
                return true;
            } catch (error) {
                console.error('Session clear error:', error);
                return false;
            }
        }
        
        // Clear all
        clearAll() {
            this.clear();
            this.clearSession();
            this.memoryCache.clear();
        }
        
        // Event listeners
        on(key, callback) {
            if (!this.listeners.has(key)) {
                this.listeners.set(key, []);
            }
            this.listeners.get(key).push(callback);
        }
        
        off(key, callback) {
            if (this.listeners.has(key)) {
                const callbacks = this.listeners.get(key);
                const index = callbacks.indexOf(callback);
                if (index > -1) {
                    callbacks.splice(index, 1);
                }
            }
        }
        
        notify(key, value, isRemove = false) {
            if (this.listeners.has(key)) {
                this.listeners.get(key).forEach(callback => {
                    callback(key, value, isRemove);
                });
            }
        }
        
        // Get all keys
        getAllKeys() {
            const keys = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith(this.prefix)) {
                    keys.push(key.replace(this.prefix, ''));
                }
            }
            return keys;
        }
        
        // Get storage size
        getSize() {
            let total = 0;
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith(this.prefix)) {
                    total += localStorage.getItem(key).length;
                }
            }
            return (total / 1024).toFixed(2) + ' KB';
        }
    }
    
    window.storage = new StorageManager();
})();