// assets/js/storage.js
class StorageManager {
    constructor() {
        this.prefix = CONFIG.STORAGE_PREFIX || 'kgc_';
        this.memoryCache = new Map();
    }
    
    // === LOCAL STORAGE ===
    set(key, value) {
        try {
            const serialized = JSON.stringify(value);
            localStorage.setItem(this.prefix + key, serialized);
            this.memoryCache.set(key, value);
            return true;
        } catch (e) {
            console.error('Storage set error:', e);
            return false;
        }
    }
    
    get(key, defaultValue = null) {
        try {
            // Check memory cache first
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
        } catch (e) {
            console.error('Storage get error:', e);
            return defaultValue;
        }
    }
    
    remove(key) {
        try {
            localStorage.removeItem(this.prefix + key);
            this.memoryCache.delete(key);
            return true;
        } catch (e) {
            console.error('Storage remove error:', e);
            return false;
        }
    }
    
    has(key) {
        return localStorage.getItem(this.prefix + key) !== null;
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
        } catch (e) {
            console.error('Storage clear error:', e);
            return false;
        }
    }
    
    // === SESSION STORAGE ===
    setSession(key, value) {
        try {
            sessionStorage.setItem(this.prefix + key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Session set error:', e);
            return false;
        }
    }
    
    getSession(key, defaultValue = null) {
        try {
            const data = sessionStorage.getItem(this.prefix + key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (e) {
            console.error('Session get error:', e);
            return defaultValue;
        }
    }
    
    removeSession(key) {
        try {
            sessionStorage.removeItem(this.prefix + key);
            return true;
        } catch (e) {
            console.error('Session remove error:', e);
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
        } catch (e) {
            console.error('Session clear error:', e);
            return false;
        }
    }
    
    // === UTILITY ===
    clearAll() {
        this.clear();
        this.clearSession();
        this.memoryCache.clear();
    }
    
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