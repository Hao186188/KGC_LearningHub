// services/materialService.js
(function() {
    'use strict';
    
    class MaterialService {
        constructor() {
            this.storageKey = 'materials';
        }
        
        // Get all materials
        getAll() {
            return storage.get(this.storageKey) || [];
        }
        
        // Get material by ID
        getById(id) {
            const materials = this.getAll();
            return materials.find(m => m.id === id);
        }
        
        // Get materials by author
        getByAuthor(authorId) {
            const materials = this.getAll();
            return materials.filter(m => m.authorId === authorId);
        }
        
        // Get materials by category
        getByCategory(category) {
            const materials = this.getAll();
            return materials.filter(m => m.category === category);
        }
        
        // Search materials
        search(query) {
            const materials = this.getAll();
            const q = query.toLowerCase();
            return materials.filter(m => 
                m.title.toLowerCase().includes(q) ||
                m.description.toLowerCase().includes(q) ||
                m.tags?.some(tag => tag.toLowerCase().includes(q))
            );
        }
        
        // Create material
        create(materialData) {
            const materials = this.getAll();
            
            const newMaterial = {
                id: generateId(),
                ...materialData,
                downloads: 0,
                views: 0,
                rating: 0,
                reviews: 0,
                status: 'pending',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            materials.push(newMaterial);
            storage.set(this.storageKey, materials);
            
            // Add points to author
            if (materialData.authorId) {
                UserService.addPoints(materialData.authorId, 10);
            }
            
            return newMaterial;
        }
        
        // Update material
        update(id, updates) {
            const materials = this.getAll();
            const index = materials.findIndex(m => m.id === id);
            
            if (index === -1) {
                throw new Error('Material not found');
            }
            
            materials[index] = {
                ...materials[index],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            
            storage.set(this.storageKey, materials);
            return materials[index];
        }
        
        // Delete material
        delete(id) {
            const materials = this.getAll();
            const filtered = materials.filter(m => m.id !== id);
            
            if (filtered.length === materials.length) {
                throw new Error('Material not found');
            }
            
            storage.set(this.storageKey, filtered);
            return true;
        }
        
        // Increment downloads
        incrementDownloads(id) {
            const material = this.getById(id);
            if (!material) {
                throw new Error('Material not found');
            }
            
            material.downloads = (material.downloads || 0) + 1;
            this.update(id, { downloads: material.downloads });
            return material.downloads;
        }
        
        // Increment views
        incrementViews(id) {
            const material = this.getById(id);
            if (!material) {
                throw new Error('Material not found');
            }
            
            material.views = (material.views || 0) + 1;
            this.update(id, { views: material.views });
            return material.views;
        }
        
        // Rate material
        rate(id, rating) {
            if (rating < 1 || rating > 5) {
                throw new Error('Rating must be between 1 and 5');
            }
            
            const material = this.getById(id);
            if (!material) {
                throw new Error('Material not found');
            }
            
            const reviews = material.reviews || 0;
            const currentRating = material.rating || 0;
            const newRating = (currentRating * reviews + rating) / (reviews + 1);
            
            this.update(id, {
                rating: Math.round(newRating * 10) / 10,
                reviews: reviews + 1
            });
            
            return {
                rating: Math.round(newRating * 10) / 10,
                reviews: reviews + 1
            };
        }
        
        // Get top materials
        getTopMaterials(limit = 10) {
            const materials = this.getAll();
            return materials
                .filter(m => m.status === 'approved')
                .sort((a, b) => (b.downloads || 0) - (a.downloads || 0))
                .slice(0, limit);
        }
        
        // Get latest materials
        getLatestMaterials(limit = 10) {
            const materials = this.getAll();
            return materials
                .filter(m => m.status === 'approved')
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .slice(0, limit);
        }
        
        // Get materials by department
        getByDepartment(department) {
            const materials = this.getAll();
            return materials.filter(m => m.department === department);
        }
    }
    
    // Export
    window.MaterialService = new MaterialService();
})();