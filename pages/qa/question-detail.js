// pages/qa/question-detail.js
(function() {
    'use strict';
    
    let questionId = null;
    let questionData = null;
    let currentVote = 0;
    
    function initQuestionDetail(data) {
        questionId = data?.id || window.location.pathname.split('/').pop();
        if (!questionId) {
            showNotification('Không tìm thấy câu hỏi', 'error');
            return;
        }
        loadQuestionDetail();
    }
    
    function loadQuestionDetail() {
        // Mock data
        const mockQuestions = [
            {
                id: 'q_1',
                title: 'Làm thế nào để học lập trình hiệu quả?',
                content: 'Mình mới bắt đầu học lập trình, không biết nên bắt đầu từ đâu và học như thế nào cho hiệu quả. Các bạn có kinh nghiệm gì chia sẻ giúp mình với!',
                author: 'Nguyễn Văn A',
                category: 'Học tập',
                tags: ['Java', 'Python', 'Lập trình'],
                createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
                votes: 12,
                answers: 3,
                views: 156
            },
            {
                id: 'q_2',
                title: 'Có nên học thêm ngoại ngữ khi học CNTT?',
                content: 'Mình đang học CNTT, không biết có nên dành thời gian học thêm tiếng Anh hay không?',
                author: 'Trần Thị B',
                category: 'Công nghệ',
                tags: ['Tiếng Anh', 'CNTT'],
                createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                votes: 8,
                answers: 5,
                views: 98
            }
        ];
        
        questionData = mockQuestions.find(q => q.id === questionId);
        
        if (!questionData) {
            showNotification('Không tìm thấy câu hỏi', 'error');
            return;
        }
        
        // Update UI
        document.getElementById('question-title').textContent = questionData.title;
        document.getElementById('question-author').textContent = questionData.author;
        document.getElementById('question-time').textContent = formatDate(questionData.createdAt);
        document.getElementById('question-category').textContent = questionData.category;
        document.getElementById('question-content').textContent = questionData.content;
        document.getElementById('question-votes').textContent = questionData.votes;
        
        // Tags
        const tagsContainer = document.getElementById('question-tags');
        tagsContainer.innerHTML = questionData.tags.map(tag => 
            `<span class="badge badge-secondary">#${tag}</span>`
        ).join('');
        
        // Answers
        document.getElementById('answers-count').textContent = `${questionData.answers} câu trả lời`;
        loadAnswers();
    }
    
    function loadAnswers() {
        const mockAnswers = [
            {
                author: 'Lê Văn C',
                content: 'Theo mình, bạn nên bắt đầu với Python vì dễ học và có nhiều tài liệu. Sau đó chuyển sang Java hoặc C#.',
                createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                votes: 5,
                isBest: true
            },
            {
                author: 'Phạm Thị D',
                content: 'Mình thấy học lập trình cần kiên trì và thực hành nhiều. Đừng chỉ đọc lý thuyết, hãy code mỗi ngày.',
                createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                votes: 3,
                isBest: false
            }
        ];
        
        const list = document.getElementById('answers-list');
        list.innerHTML = mockAnswers.map(answer => `
            <div class="answer-item ${answer.isBest ? 'best-answer' : ''}">
                ${answer.isBest ? '<span class="best-badge"><i class="fas fa-check-circle"></i> Câu trả lời tốt nhất</span>' : ''}
                <div class="answer-author">
                    <i class="fas fa-user-circle"></i>
                    <span>${answer.author}</span>
                    <span class="answer-time">${formatDate(answer.createdAt)}</span>
                </div>
                <div class="answer-content">${answer.content}</div>
                <div class="answer-actions">
                    <button onclick="voteAnswer(1)"><i class="fas fa-chevron-up"></i></button>
                    <span class="answer-votes">${answer.votes}</span>
                    <button onclick="voteAnswer(-1)"><i class="fas fa-chevron-down"></i></button>
                </div>
            </div>
        `).join('');
    }
    
    window.voteQuestion = function(direction) {
        if (currentVote === direction) {
            currentVote = 0;
            questionData.votes -= direction;
        } else {
            if (currentVote !== 0) {
                questionData.votes -= currentVote;
            }
            currentVote = direction;
            questionData.votes += direction;
        }
        document.getElementById('question-votes').textContent = questionData.votes;
    };
    
    window.submitAnswer = function() {
        const content = document.getElementById('answer-content');
        if (!content.value.trim()) {
            showNotification('Vui lòng nhập nội dung câu trả lời', 'warning');
            return;
        }
        
        showNotification('Đã gửi câu trả lời thành công!', 'success');
        content.value = '';
        loadAnswers();
    };
    
    window.initComponent = initQuestionDetail;
})();