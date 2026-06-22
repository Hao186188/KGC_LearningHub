// pages/forum/topic-detail.js
(function() {
    'use strict';
    
    let topicId = null;
    let topicData = null;
    
    function initTopicDetail(data) {
        topicId = data?.id || window.location.pathname.split('/').pop();
        if (!topicId) {
            showNotification('Không tìm thấy chủ đề', 'error');
            return;
        }
        loadTopicDetail();
    }
    
    function loadTopicDetail() {
        // Mock data - in real app, fetch from API
        const mockTopics = [
            {
                id: 'topic_1',
                title: 'Kinh nghiệm học lập trình web',
                content: 'Chia sẻ kinh nghiệm học lập trình web từ cơ bản đến nâng cao...',
                author: 'Nguyễn Văn A',
                createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                views: 234,
                replies: 15,
                category: 'Công nghệ'
            },
            {
                id: 'topic_2',
                title: 'Chia sẻ tài liệu ôn thi cuối kỳ',
                content: 'Tổng hợp tài liệu ôn thi cuối kỳ môn Cơ sở dữ liệu...',
                author: 'Trần Thị B',
                createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                views: 189,
                replies: 8,
                category: 'Học tập'
            }
        ];
        
        topicData = mockTopics.find(t => t.id === topicId);
        
        if (!topicData) {
            showNotification('Không tìm thấy chủ đề', 'error');
            return;
        }
        
        // Update UI
        document.getElementById('topic-title').textContent = topicData.title;
        document.getElementById('topic-author').textContent = topicData.author;
        document.getElementById('topic-time').textContent = formatDate(topicData.createdAt);
        document.getElementById('topic-content').textContent = topicData.content;
        document.getElementById('topic-views').textContent = topicData.views;
        document.getElementById('topic-replies').textContent = topicData.replies;
        
        // Load replies
        loadReplies();
    }
    
    function loadReplies() {
        // Mock replies
        const replies = [
            {
                author: 'Lê Văn C',
                content: 'Cảm ơn bạn đã chia sẻ! Rất hữu ích.',
                createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                author: 'Phạm Thị D',
                content: 'Mình cũng đang học, hy vọng sẽ áp dụng được.',
                createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
            }
        ];
        
        const list = document.getElementById('replies-list');
        list.innerHTML = replies.map(reply => `
            <div class="reply-item">
                <div class="reply-author">
                    <i class="fas fa-user-circle"></i>
                    <span>${reply.author}</span>
                    <span class="reply-time">${formatDate(reply.createdAt)}</span>
                </div>
                <div class="reply-content">${reply.content}</div>
            </div>
        `).join('');
    }
    
    window.submitReply = function() {
        const content = document.getElementById('reply-content');
        if (!content.value.trim()) {
            showNotification('Vui lòng nhập nội dung phản hồi', 'warning');
            return;
        }
        
        showNotification('Đã gửi phản hồi thành công!', 'success');
        content.value = '';
        // Reload replies
        loadReplies();
    };
    
    window.initComponent = initTopicDetail;
})();