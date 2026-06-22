// pages/ranking/ranking.js
(function() {
    'use strict';
    
    let currentTab = 'materials';
    let rankingData = [];
    
    function initRanking() {
        loadRanking(currentTab);
        setupTabs();
    }
    
    function loadRanking(tab) {
        // Mock data
        const mockRanking = generateMockRanking();
        rankingData = mockRanking;
        
        let sorted = [...rankingData];
        if (tab === 'materials') {
            sorted = sorted.sort((a, b) => b.materials - a.materials);
        } else if (tab === 'articles') {
            sorted = sorted.sort((a, b) => b.articles - a.articles);
        } else {
            sorted = sorted.sort((a, b) => b.points - a.points);
        }
        
        const list = document.getElementById('ranking-list');
        const top3 = sorted.slice(0, 3);
        const rest = sorted.slice(3);
        
        list.innerHTML = `
            <div class="ranking-top3">
                ${top3.map((item, index) => `
                    <div class="ranking-item">
                        <span class="rank ${index === 0 ? 'gold' : index === 1 ? 'silver' : 'bronze'}">#${index + 1}</span>
                        <img src="${item.avatar || 'assets/images/avatars/default.png'}" alt="${item.name}" class="avatar">
                        <div class="info">
                            <div class="name">${item.name}</div>
                            <div class="detail">${item.department} - ${item.major}</div>
                        </div>
                        <div class="score">${tab === 'materials' ? item.materials : tab === 'articles' ? item.articles : item.points}</div>
                    </div>
                `).join('')}
            </div>
            ${rest.map((item, index) => `
                <div class="ranking-item">
                    <span class="rank">#${index + 4}</span>
                    <img src="${item.avatar || 'assets/images/avatars/default.png'}" alt="${item.name}" class="avatar">
                    <div class="info">
                        <div class="name">${item.name}</div>
                        <div class="detail">${item.department}</div>
                    </div>
                    <div class="score">${tab === 'materials' ? item.materials : tab === 'articles' ? item.articles : item.points}</div>
                </div>
            `).join('')}
        `;
    }
    
    function generateMockRanking() {
        const names = [
            'Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D',
            'Hoàng Văn E', 'Vũ Thị F', 'Đặng Văn G', 'Bùi Thị H',
            'Ngô Văn I', 'Dương Thị K', 'Lý Văn L', 'Trương Thị M'
        ];
        const departments = ['CNTT', 'Điện - Điện tử', 'Cơ khí', 'Kế toán', 'Quản trị kinh doanh'];
        const majors = ['Lập trình Web', 'Mạng máy tính', 'Tự động hóa', 'Kế toán doanh nghiệp', 'Marketing'];
        
        return names.map((name, i) => ({
            name: name,
            department: departments[i % departments.length],
            major: majors[i % majors.length],
            avatar: null,
            materials: Math.floor(Math.random() * 30) + 1,
            articles: Math.floor(Math.random() * 15) + 1,
            points: Math.floor(Math.random() * 200) + 20,
            mssv: 'CDK' + String(10000 + i).padStart(5, '0')
        }));
    }
    
    function setupTabs() {
        const buttons = document.querySelectorAll('.tab-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', function() {
                buttons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentTab = this.dataset.tab;
                loadRanking(currentTab);
            });
        });
    }
    
    // Initialize
    window.initRanking = initRanking;
    window.initComponent = initRanking;
})();