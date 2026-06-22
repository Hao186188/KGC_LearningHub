// services/userService.js
(function() {
    'use strict';
    
    class UserService {
        constructor() {
            this.storageKey = 'users';
        }
        
        // Get all users
        getAll() {
            return storage.get(this.storageKey) || [];
        }
        
        // Get user by ID
        getById(id) {
            const users = this.getAll();
            return users.find(u => u.id === id);
        }
        
        // Get user by MSSV
        getByMSSV(mssv) {
            const users = this.getAll();
            return users.find(u => u.mssv === mssv);
        }
        
        // Get user by email
        getByEmail(email) {
            const users = this.getAll();
            return users.find(u => u.email === email);
        }
        
        // Create user
        create(userData) {
            const users = this.getAll();
            
            // Check if user exists
            if (users.find(u => u.mssv === userData.mssv)) {
                throw new Error('MSSV đã tồn tại');
            }
            
            if (users.find(u => u.email === userData.email)) {
                throw new Error('Email đã tồn tại');
            }
            
            const newUser = {
                id: generateId(),
                ...userData,
                points: 0,
                badges: [],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            users.push(newUser);
            storage.set(this.storageKey, users);
            
            return newUser;
        }
        
        // Update user
        update(id, updates) {
            const users = this.getAll();
            const index = users.findIndex(u => u.id === id);
            
            if (index === -1) {
                throw new Error('User not found');
            }
            
            users[index] = {
                ...users[index],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            
            storage.set(this.storageKey, users);
            return users[index];
        }
        
        // Delete user
        delete(id) {
            const users = this.getAll();
            const filtered = users.filter(u => u.id !== id);
            
            if (filtered.length === users.length) {
                throw new Error('User not found');
            }
            
            storage.set(this.storageKey, filtered);
            return true;
        }
        
        // Add points to user
        addPoints(id, points) {
            const user = this.getById(id);
            if (!user) {
                throw new Error('User not found');
            }
            
            user.points = (user.points || 0) + points;
            this.update(id, { points: user.points });
            
            // Check for badges
            this.checkBadges(id);
            
            return user.points;
        }
        
        // Check and award badges
        checkBadges(id) {
            const user = this.getById(id);
            if (!user) return;
            
            const badges = user.badges || [];
            const newBadges = [];
            
            // First share
            if (user.points >= 10 && !badges.includes('first_share')) {
                newBadges.push('first_share');
            }
            
            // Top contributor
            if (user.points >= 100 && !badges.includes('top_contributor')) {
                newBadges.push('top_contributor');
            }
            
            // Helpful
            if (user.points >= 50 && !badges.includes('helpful')) {
                newBadges.push('helpful');
            }
            
            // Expert
            if (user.points >= 200 && !badges.includes('expert')) {
                newBadges.push('expert');
            }
            
            // Popular
            if (user.points >= 150 && !badges.includes('popular')) {
                newBadges.push('popular');
            }
            
            if (newBadges.length > 0) {
                this.update(id, {
                    badges: [...badges, ...newBadges]
                });
            }
        }
        
        // Get top users by points
        getTopUsers(limit = 10) {
            const users = this.getAll();
            return users
                .filter(u => u.role !== 'admin')
                .sort((a, b) => (b.points || 0) - (a.points || 0))
                .slice(0, limit);
        }
        
        // Get user stats
        getStats(id) {
            const user = this.getById(id);
            if (!user) return null;
            
            // Get user's contributions
            const materials = storage.get('materials') || [];
            const articles = storage.get('articles') || [];
            const questions = storage.get('questions') || [];
            const answers = storage.get('answers') || [];
            
            return {
                totalMaterials: materials.filter(m => m.authorId === id).length,
                totalArticles: articles.filter(a => a.authorId === id).length,
                totalQuestions: questions.filter(q => q.authorId === id).length,
                totalAnswers: answers.filter(a => a.authorId === id).length,
                totalPoints: user.points || 0,
                badges: user.badges || []
            };
        }
    }
    
    // Export
    window.UserService = new UserService();
})();