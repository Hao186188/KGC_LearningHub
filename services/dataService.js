// services/dataService.js
class DataService {
    constructor() {
        this.initializeData();
    }
    
    initializeData() {
        // Users
        if (!storage.get('users')) {
            storage.set('users', [
                {
                    id: 'admin_001',
                    fullName: 'Quản trị viên',
                    mssv: 'ADMIN001',
                    email: 'admin@kgc.edu.vn',
                    password: 'Admin@123',
                    department: 'cntt',
                    major: 'Quản trị hệ thống',
                    role: 'admin',
                    avatar: null,
                    points: 0,
                    badges: [],
                    createdAt: new Date().toISOString()
                }
            ]);
        }
        
        // Materials
        if (!storage.get('materials')) {
            storage.set('materials', []);
        }
        
        // Articles
        if (!storage.get('articles')) {
            storage.set('articles', []);
        }
        
        // Forum Topics
        if (!storage.get('forum_topics')) {
            storage.set('forum_topics', []);
        }
        
        // Questions
        if (!storage.get('questions')) {
            storage.set('questions', []);
        }
        
        // Confessions
        if (!storage.get('confessions')) {
            storage.set('confessions', []);
        }
        
        // Events
        if (!storage.get('events')) {
            storage.set('events', []);
        }
        
        // Notifications
        if (!storage.get('notifications')) {
            storage.set('notifications', []);
        }
    }
    
    // === USERS ===
    getUsers() { return storage.get('users') || []; }
    getUser(id) { return this.getUsers().find(u => u.id === id); }
    getUserByMSSV(mssv) { return this.getUsers().find(u => u.mssv === mssv); }
    getUserByEmail(email) { return this.getUsers().find(u => u.email === email); }
    
    saveUser(user) {
        const users = this.getUsers();
        const index = users.findIndex(u => u.id === user.id);
        if (index > -1) {
            users[index] = user;
        } else {
            users.push(user);
        }
        storage.set('users', users);
        return user;
    }
    
    deleteUser(id) {
        const users = this.getUsers().filter(u => u.id !== id);
        storage.set('users', users);
    }
    
    // === MATERIALS ===
    getMaterials() { return storage.get('materials') || []; }
    getMaterial(id) { return this.getMaterials().find(m => m.id === id); }
    getMaterialsByAuthor(authorId) {
        return this.getMaterials().filter(m => m.authorId === authorId);
    }
    getMaterialsByCategory(category) {
        return this.getMaterials().filter(m => m.category === category);
    }
    
    saveMaterial(material) {
        const materials = this.getMaterials();
        const index = materials.findIndex(m => m.id === material.id);
        if (index > -1) {
            materials[index] = material;
        } else {
            materials.push(material);
        }
        storage.set('materials', materials);
        return material;
    }
    
    deleteMaterial(id) {
        const materials = this.getMaterials().filter(m => m.id !== id);
        storage.set('materials', materials);
    }
    
    incrementDownloads(id) {
        const material = this.getMaterial(id);
        if (material) {
            material.downloads = (material.downloads || 0) + 1;
            this.saveMaterial(material);
            return material.downloads;
        }
        return 0;
    }
    
    incrementViews(id) {
        const material = this.getMaterial(id);
        if (material) {
            material.views = (material.views || 0) + 1;
            this.saveMaterial(material);
            return material.views;
        }
        return 0;
    }
    
    rateMaterial(id, rating) {
        const material = this.getMaterial(id);
        if (material) {
            const reviews = material.reviews || 0;
            const currentRating = material.rating || 0;
            material.rating = (currentRating * reviews + rating) / (reviews + 1);
            material.reviews = reviews + 1;
            this.saveMaterial(material);
            return material.rating;
        }
        return 0;
    }
    
    // === ARTICLES ===
    getArticles() { return storage.get('articles') || []; }
    getArticle(id) { return this.getArticles().find(a => a.id === id); }
    getArticlesByAuthor(authorId) {
        return this.getArticles().filter(a => a.authorId === authorId);
    }
    
    saveArticle(article) {
        const articles = this.getArticles();
        const index = articles.findIndex(a => a.id === article.id);
        if (index > -1) {
            articles[index] = article;
        } else {
            articles.push(article);
        }
        storage.set('articles', articles);
        return article;
    }
    
    deleteArticle(id) {
        const articles = this.getArticles().filter(a => a.id !== id);
        storage.set('articles', articles);
    }
    
    // === FORUM TOPICS ===
    getTopics() { return storage.get('forum_topics') || []; }
    getTopic(id) { return this.getTopics().find(t => t.id === id); }
    
    saveTopic(topic) {
        const topics = this.getTopics();
        const index = topics.findIndex(t => t.id === topic.id);
        if (index > -1) {
            topics[index] = topic;
        } else {
            topics.push(topic);
        }
        storage.set('forum_topics', topics);
        return topic;
    }
    
    deleteTopic(id) {
        const topics = this.getTopics().filter(t => t.id !== id);
        storage.set('forum_topics', topics);
    }
    
    // === QUESTIONS ===
    getQuestions() { return storage.get('questions') || []; }
    getQuestion(id) { return this.getQuestions().find(q => q.id === id); }
    
    saveQuestion(question) {
        const questions = this.getQuestions();
        const index = questions.findIndex(q => q.id === question.id);
        if (index > -1) {
            questions[index] = question;
        } else {
            questions.push(question);
        }
        storage.set('questions', questions);
        return question;
    }
    
    deleteQuestion(id) {
        const questions = this.getQuestions().filter(q => q.id !== id);
        storage.set('questions', questions);
    }
    
    // === CONFESSIONS ===
    getConfessions() { return storage.get('confessions') || []; }
    getConfession(id) { return this.getConfessions().find(c => c.id === id); }
    
    saveConfession(confession) {
        const confessions = this.getConfessions();
        const index = confessions.findIndex(c => c.id === confession.id);
        if (index > -1) {
            confessions[index] = confession;
        } else {
            confessions.push(confession);
        }
        storage.set('confessions', confessions);
        return confession;
    }
    
    deleteConfession(id) {
        const confessions = this.getConfessions().filter(c => c.id !== id);
        storage.set('confessions', confessions);
    }
    
    // === EVENTS ===
    getEvents() { return storage.get('events') || []; }
    getEvent(id) { return this.getEvents().find(e => e.id === id); }
    
    saveEvent(event) {
        const events = this.getEvents();
        const index = events.findIndex(e => e.id === event.id);
        if (index > -1) {
            events[index] = event;
        } else {
            events.push(event);
        }
        storage.set('events', events);
        return event;
    }
    
    deleteEvent(id) {
        const events = this.getEvents().filter(e => e.id !== id);
        storage.set('events', events);
    }
    
    // === NOTIFICATIONS ===
    getNotifications(userId) {
        return (storage.get('notifications') || []).filter(n => n.userId === userId || !n.userId);
    }
    
    saveNotification(notification) {
        const notifications = storage.get('notifications') || [];
        notifications.push(notification);
        storage.set('notifications', notifications);
        return notification;
    }
    
    markNotificationRead(id) {
        const notifications = storage.get('notifications') || [];
        const n = notifications.find(n => n.id === id);
        if (n) {
            n.isRead = true;
            storage.set('notifications', notifications);
        }
    }
    
    markAllNotificationsRead(userId) {
        const notifications = storage.get('notifications') || [];
        notifications.forEach(n => {
            if (n.userId === userId || !n.userId) n.isRead = true;
        });
        storage.set('notifications', notifications);
    }
}

window.dataService = new DataService();