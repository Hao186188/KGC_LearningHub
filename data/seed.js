// data/seed.js - File seed dữ liệu mẫu
(function() {
    'use strict';
    
    function seedData() {
        // Users
        if (!storage.get('users') || storage.get('users').length === 0) {
            const users = [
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
                    points: 999,
                    badges: ['top_contributor', 'expert'],
                    createdAt: new Date().toISOString()
                },
                {
                    id: 'user_001',
                    fullName: 'Nguyễn Văn A',
                    mssv: 'CDK12345',
                    email: 'nguyenvana@kgc.edu.vn',
                    password: 'Student@123',
                    department: 'cntt',
                    major: 'Lập trình Web',
                    role: 'student',
                    avatar: null,
                    points: 150,
                    badges: ['first_share', 'helpful'],
                    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
                },
                {
                    id: 'user_002',
                    fullName: 'Trần Thị B',
                    mssv: 'CDK12346',
                    email: 'tranthib@kgc.edu.vn',
                    password: 'Student@123',
                    department: 'cntt',
                    major: 'Mạng máy tính',
                    role: 'student',
                    avatar: null,
                    points: 200,
                    badges: ['top_contributor'],
                    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
                },
                {
                    id: 'user_003',
                    fullName: 'Lê Văn C',
                    mssv: 'CDK12347',
                    email: 'levanc@kgc.edu.vn',
                    password: 'Student@123',
                    department: 'dien',
                    major: 'Điện công nghiệp',
                    role: 'student',
                    avatar: null,
                    points: 80,
                    badges: [],
                    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
                }
            ];
            storage.set('users', users);
        }
        
        // Materials
        if (!storage.get('materials') || storage.get('materials').length === 0) {
            const materials = [
                {
                    id: 'mat_001',
                    title: 'Giáo trình Lập trình Java cơ bản',
                    description: 'Giáo trình đầy đủ về lập trình Java từ cơ bản đến nâng cao',
                    category: 'Giáo trình',
                    subject: 'Lập trình Java',
                    author: 'ThS. Nguyễn Văn A',
                    authorId: 'user_001',
                    fileUrl: 'uploads/materials/java-textbook.pdf',
                    fileType: 'pdf',
                    size: '2.5 MB',
                    downloads: 234,
                    views: 567,
                    rating: 4.8,
                    reviews: 45,
                    tags: ['Java', 'OOP', 'Lập trình'],
                    status: 'approved',
                    createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString()
                },
                {
                    id: 'mat_002',
                    title: 'Đề thi cuối kỳ Mạng máy tính',
                    description: 'Đề thi cuối kỳ môn Mạng máy tính kèm đáp án chi tiết',
                    category: 'Đề thi',
                    subject: 'Mạng máy tính',
                    author: 'ThS. Trần Thị B',
                    authorId: 'user_002',
                    fileUrl: 'uploads/materials/network-exam.pdf',
                    fileType: 'pdf',
                    size: '1.2 MB',
                    downloads: 156,
                    views: 389,
                    rating: 4.5,
                    reviews: 23,
                    tags: ['Mạng', 'Đề thi', 'Cuối kỳ'],
                    status: 'approved',
                    createdAt: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString()
                },
                {
                    id: 'mat_003',
                    title: 'Slide bài giảng Cơ sở dữ liệu',
                    description: 'Slide bài giảng môn Cơ sở dữ liệu với các ví dụ minh họa',
                    category: 'Slide bài giảng',
                    subject: 'Cơ sở dữ liệu',
                    author: 'TS. Lê Văn C',
                    authorId: 'user_003',
                    fileUrl: 'uploads/materials/db-slides.pdf',
                    fileType: 'pdf',
                    size: '3.8 MB',
                    downloads: 189,
                    views: 423,
                    rating: 4.7,
                    reviews: 34,
                    tags: ['SQL', 'Database', 'Slide'],
                    status: 'approved',
                    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString()
                }
            ];
            storage.set('materials', materials);
        }
        
        // Articles
        if (!storage.get('articles') || storage.get('articles').length === 0) {
            const articles = [
                {
                    id: 'art_001',
                    title: '10 mẹo học lập trình hiệu quả cho người mới',
                    content: 'Nội dung chi tiết về 10 mẹo học lập trình hiệu quả...',
                    excerpt: 'Những kinh nghiệm quý báu giúp bạn học lập trình nhanh và hiệu quả hơn',
                    category: 'Lập trình',
                    author: 'Nguyễn Văn A',
                    authorId: 'user_001',
                    views: 456,
                    likes: 89,
                    status: 'published',
                    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
                },
                {
                    id: 'art_002',
                    title: 'Kinh nghiệm thực tập tại FPT Software',
                    content: 'Nội dung chi tiết về kinh nghiệm thực tập...',
                    excerpt: 'Chia sẻ những trải nghiệm thực tế khi thực tập tại FPT Software',
                    category: 'Thực tập',
                    author: 'Trần Thị B',
                    authorId: 'user_002',
                    views: 389,
                    likes: 67,
                    status: 'published',
                    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
                }
            ];
            storage.set('articles', articles);
        }
        
        // Confessions
        if (!storage.get('confessions') || storage.get('confessions').length === 0) {
            const confessions = [
                {
                    id: 'conf_001',
                    content: 'Mình cảm thấy áp lực quá với kỳ thi sắp tới. Không biết có ai giống mình không?',
                    category: 'Học tập',
                    likes: 45,
                    comments: 12,
                    isAnonymous: true,
                    status: 'approved',
                    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
                },
                {
                    id: 'conf_002',
                    content: 'Có ai muốn học nhóm môn Lập trình Web không? Mình đang cần tìm bạn học cùng.',
                    category: 'Học tập',
                    likes: 34,
                    comments: 8,
                    isAnonymous: true,
                    status: 'approved',
                    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
                }
            ];
            storage.set('confessions', confessions);
        }
        
        // Events
        if (!storage.get('events') || storage.get('events').length === 0) {
            const events = [
                {
                    id: 'evt_001',
                    title: 'Workshop Lập trình Web với React',
                    description: 'Khám phá cách xây dựng ứng dụng web hiện đại với React',
                    category: 'Workshop',
                    location: 'Phòng A101 - Trường Cao đẳng Nghề Kiên Giang',
                    startTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
                    endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000).toISOString(),
                    maxParticipants: 50,
                    registered: 23,
                    status: 'upcoming',
                    icon: 'fa-code',
                    color: '#1a73e8',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 'evt_002',
                    title: 'Seminar: AI và Tương lai Công nghệ',
                    description: 'Thảo luận về tác động của AI trong cuộc sống và công việc tương lai',
                    category: 'Seminar',
                    location: 'Hội trường - Trường Cao đẳng Nghề Kiên Giang',
                    startTime: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
                    endTime: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000).toISOString(),
                    maxParticipants: 100,
                    registered: 67,
                    status: 'upcoming',
                    icon: 'fa-robot',
                    color: '#34a853',
                    createdAt: new Date().toISOString()
                }
            ];
            storage.set('events', events);
        }
        
        console.log('Seed data initialized successfully');
    }
    
    // Auto seed on load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', seedData);
    } else {
        seedData();
    }
})();