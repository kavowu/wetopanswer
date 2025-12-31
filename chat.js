document.addEventListener('DOMContentLoaded', () => {
    const chatMessages = document.getElementById('chat-messages');
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const resetBtn = document.getElementById('reset-chat');

    // Auto-resize textarea
    userInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
        if (this.value.trim() === '') {
            sendBtn.disabled = true;
            sendBtn.classList.add('opacity-50', 'cursor-not-allowed');
        } else {
            sendBtn.disabled = false;
            sendBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        }
    });

    // Handle Enter key to submit (Shift+Enter for new line)
    userInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (this.value.trim() !== '') {
                chatForm.dispatchEvent(new Event('submit'));
            }
        }
    });

    // Handle form submission
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = userInput.value.trim();
        if (!query) return;

        // Add user message
        addMessage(query, 'user');
        
        // Clear input
        userInput.value = '';
        userInput.style.height = 'auto';
        sendBtn.disabled = true;
        sendBtn.classList.add('opacity-50', 'cursor-not-allowed');

        // Process query
        processQuery(query);
    });

    // Handle Quick Ask buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('quick-ask-btn')) {
            const query = e.target.textContent;
            addMessage(query, 'user');
            processQuery(query);
        }
    });

    // Reset chat
    resetBtn.addEventListener('click', () => {
        if (confirm('確定要清除所有對話紀錄並重新開始嗎？')) {
            location.reload();
        }
    });

    function addMessage(content, sender) {
        const div = document.createElement('div');
        div.className = 'flex gap-3 ' + (sender === 'user' ? 'flex-row-reverse' : '');
        
        const avatar = sender === 'ai' 
            ? `<div class="w-8 h-8 bg-blue-600 rounded-full flex-none flex items-center justify-center text-white mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 22 4-10 4 10"/><path d="M12 18v4"/><path d="M4 18v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>
               </div>`
            : `<div class="w-8 h-8 bg-slate-200 rounded-full flex-none flex items-center justify-center text-slate-500 mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
               </div>`;

        const bubbleClass = sender === 'ai' 
            ? 'bg-slate-100 text-slate-800 rounded-tl-none' 
            : 'bg-blue-600 text-white rounded-tr-none';

        div.innerHTML = `
            ${avatar}
            <div class="flex flex-col gap-1 max-w-[85%]">
                <div class="${bubbleClass} p-4 rounded-2xl shadow-sm whitespace-pre-wrap leading-relaxed">${content}</div>
            </div>
        `;

        chatMessages.appendChild(div);
        scrollToBottom();
    }

    function showTyping() {
        const div = document.createElement('div');
        div.id = 'typing-indicator';
        div.className = 'flex gap-3';
        div.innerHTML = `
            <div class="w-8 h-8 bg-blue-600 rounded-full flex-none flex items-center justify-center text-white mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 22 4-10 4 10"/><path d="M12 18v4"/><path d="M4 18v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>
            </div>
            <div class="bg-slate-100 p-4 rounded-2xl rounded-tl-none text-slate-800 shadow-sm flex items-center gap-1 h-[56px]">
                <div class="w-2 h-2 bg-slate-400 rounded-full typing-dot"></div>
                <div class="w-2 h-2 bg-slate-400 rounded-full typing-dot"></div>
                <div class="w-2 h-2 bg-slate-400 rounded-full typing-dot"></div>
            </div>
        `;
        chatMessages.appendChild(div);
        scrollToBottom();
    }

    function removeTyping() {
        const typing = document.getElementById('typing-indicator');
        if (typing) typing.remove();
    }

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function processQuery(query) {
        showTyping();

        // Simulate network delay
        setTimeout(() => {
            removeTyping();
            const match = findBestMatch(query);
            
            if (match) {
                renderAnswer(match);
            } else {
                addMessage('抱歉，我不太理解您的問題。您可以嘗試換個說法，或是直接聯絡我們的真人客服。', 'ai');
                // Add contact buttons
                const div = document.createElement('div');
                div.className = 'flex gap-3 ml-11'; // Indent to align with avatar
                div.innerHTML = `
                    <a href="#" class="text-xs bg-white border border-slate-200 text-slate-600 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        聯絡真人客服
                    </a>
                `;
                chatMessages.appendChild(div);
                scrollToBottom();
            }
        }, 1000 + Math.random() * 500); // 1-1.5s delay
    }

    function findBestMatch(query) {
        // Normalize query
        const normalizedQuery = query.toLowerCase().trim();
        
        // Stop words to ignore (common Chinese function words)
        const stopWords = ['的', '了', '嗎', '呢', '吧', '啊', '請問', '請問一下', '什麼', '如何', '是', '有', '在', '對', '對於', '關於', '問題'];
        
        // Create a clean query for bigram matching (remove stop words and punctuation)
        let cleanQuery = normalizedQuery;
        stopWords.forEach(word => {
            cleanQuery = cleanQuery.split(word).join('');
        });
        cleanQuery = cleanQuery.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, ''); // Keep only Chinese, English, Numbers

        let bestMatch = null;
        let maxScore = 0;

        questions.forEach(q => {
            let score = 0;
            const qQuestion = q.question.toLowerCase();
            const qTags = q.tags.map(t => t.toLowerCase());
            
            // 1. Direct Tag Match (High Priority)
            // Check if any tag appears in the user's query
            qTags.forEach(tag => {
                if (normalizedQuery.includes(tag)) {
                    score += 10; // High score for explicit tag match
                }
            });

            // 2. Question Text Match
            // Check if the question text appears in the query (unlikely but possible)
            if (normalizedQuery.includes(qQuestion)) {
                score += 20;
            }
            // Check if the query appears in the question text (e.g. query="聲音", question="...聲音...")
            if (qQuestion.includes(normalizedQuery)) {
                score += 15;
            }

            // 3. Bigram (2-character) Overlap
            // Break clean query into bigrams and check against question/tags
            if (cleanQuery.length >= 2) {
                for (let i = 0; i < cleanQuery.length - 1; i++) {
                    const bigram = cleanQuery.substring(i, i + 2);
                    
                    // Check in question text
                    if (qQuestion.includes(bigram)) {
                        score += 2;
                    }
                    
                    // Check in tags
                    qTags.forEach(tag => {
                        if (tag.includes(bigram)) {
                            score += 2;
                        }
                    });
                }
            } else if (cleanQuery.length === 1) {
                // Single character fallback
                if (qQuestion.includes(cleanQuery)) score += 0.5;
            }

            if (score > maxScore) {
                maxScore = score;
                bestMatch = q;
            }
        });

        // Threshold to avoid bad matches (adjust as needed)
        return maxScore >= 2 ? bestMatch : null;
    }

    function renderAnswer(question) {
        const div = document.createElement('div');
        div.className = 'flex gap-3';
        
        div.innerHTML = `
            <div class="w-8 h-8 bg-blue-600 rounded-full flex-none flex items-center justify-center text-white mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 22 4-10 4 10"/><path d="M12 18v4"/><path d="M4 18v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>
            </div>
            <div class="flex flex-col gap-2 max-w-[85%]">
                <div class="bg-slate-100 p-5 rounded-2xl rounded-tl-none text-slate-800 shadow-sm">
                    <div class="flex items-center gap-2 mb-3">
                        <span class="text-xs font-bold px-2 py-0.5 bg-white text-slate-500 rounded border border-slate-200">${question.id}</span>
                        <h3 class="font-bold text-lg text-blue-700">${question.question}</h3>
                    </div>
                    
                    <div class="prose prose-slate max-w-none text-slate-700 leading-relaxed mb-4">
                        ${question.simplified_answer}
                    </div>

                    <div class="professional-answer hidden mt-4 pt-4 border-t border-slate-200">
                        <h4 class="font-bold text-slate-900 mb-2 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-slate-500"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                            專業詳解
                        </h4>
                        <div class="text-sm text-slate-600 whitespace-pre-line">
                            ${question.professional_answer}
                        </div>
                    </div>

                    <button class="toggle-pro-btn w-full mt-2 py-2 px-4 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors flex items-center justify-center gap-1">
                        <span>查看專業詳解</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </button>
                </div>
                
                ${question.relatedQuestions && question.relatedQuestions.length > 0 ? `
                <div class="flex flex-wrap gap-2 mt-1">
                    <span class="text-xs text-slate-400 py-1.5">相關問題：</span>
                    ${question.relatedQuestions.map(id => {
                        const related = questions.find(q => q.id === id);
                        return related ? `<button class="quick-ask-btn text-xs bg-white border border-blue-100 text-blue-600 px-3 py-1.5 rounded-full hover:bg-blue-50 transition-colors">${related.question}</button>` : '';
                    }).join('')}
                </div>
                ` : ''}
            </div>
        `;

        chatMessages.appendChild(div);
        scrollToBottom();

        // Add event listener for toggle button
        const toggleBtn = div.querySelector('.toggle-pro-btn');
        const proContent = div.querySelector('.professional-answer');
        
        if (toggleBtn && proContent) {
            toggleBtn.addEventListener('click', () => {
                const isHidden = proContent.classList.contains('hidden');
                if (isHidden) {
                    proContent.classList.remove('hidden');
                    toggleBtn.innerHTML = `<span>收起專業詳解</span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="rotate-180"><path d="m6 9 6 6 6-6"/></svg>`;
                } else {
                    proContent.classList.add('hidden');
                    toggleBtn.innerHTML = `<span>查看專業詳解</span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
                }
            });
        }
    }
});
