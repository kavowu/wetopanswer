document.addEventListener('DOMContentLoaded', () => {
    // 1. Inject HTML for the widget
    const widgetHTML = `
        <!-- Floating Chat Button -->
        <button id="wetop-chat-toggle" class="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 z-50">
            <svg id="icon-chat" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <svg id="icon-close" class="hidden" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>

        <!-- Chat Window -->
        <div id="wetop-chat-window" class="fixed bottom-24 right-6 w-[350px] md:w-[400px] h-[500px] max-h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col border border-slate-200 z-50 transform scale-95 opacity-0 pointer-events-none transition-all duration-300 origin-bottom-right">
            
            <!-- Header -->
            <div class="bg-blue-600 p-4 rounded-t-2xl flex items-center justify-between shrink-0">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 22 4-10 4 10"/><path d="M12 18v4"/><path d="M4 18v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>
                    </div>
                    <div>
                        <h3 class="font-bold text-white text-sm">Wetop AI 客服</h3>
                        <div class="flex items-center gap-1.5">
                            <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                            <span class="text-xs text-blue-100">在線中</span>
                        </div>
                    </div>
                </div>
                <button id="wetop-chat-reset" class="text-blue-100 hover:text-white p-1.5 hover:bg-white/10 rounded-lg transition-colors" title="重新開始">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                </button>
            </div>

            <!-- Messages -->
            <div id="wetop-chat-messages" class="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 scroll-smooth">
                <!-- Welcome Message -->
                <div class="flex gap-2">
                    <div class="w-6 h-6 bg-blue-600 rounded-full flex-none flex items-center justify-center text-white mt-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 22 4-10 4 10"/><path d="M12 18v4"/><path d="M4 18v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>
                    </div>
                    <div class="flex flex-col gap-2 max-w-[85%]">
                        <div class="bg-white p-3 rounded-2xl rounded-tl-none text-slate-800 shadow-sm text-sm border border-slate-100">
                            <p>您好！我是 Wetop AI 助手 👋<br>請問有什麼我可以幫您的嗎？</p>
                        </div>
                        <div class="flex flex-wrap gap-1.5">
                            <button class="quick-ask-btn text-xs bg-white border border-blue-200 text-blue-600 px-2 py-1 rounded-full hover:bg-blue-50 transition-colors">除塵蟎</button>
                            <button class="quick-ask-btn text-xs bg-white border border-blue-200 text-blue-600 px-2 py-1 rounded-full hover:bg-blue-50 transition-colors">過敏</button>
                            <button class="quick-ask-btn text-xs bg-white border border-blue-200 text-blue-600 px-2 py-1 rounded-full hover:bg-blue-50 transition-colors">耗電量</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Input -->
            <div class="p-3 bg-white border-t border-slate-100 rounded-b-2xl">
                <form id="wetop-chat-form" class="relative flex items-end gap-2">
                    <textarea id="wetop-user-input" rows="1" placeholder="輸入問題..." class="w-full pl-3 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none max-h-24 overflow-y-auto text-sm text-slate-800 placeholder:text-slate-400"></textarea>
                    <button type="submit" id="wetop-send-btn" class="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-none h-[38px] w-[38px] flex items-center justify-center" disabled>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                    </button>
                </form>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', widgetHTML);

    // 2. Logic
    const toggleBtn = document.getElementById('wetop-chat-toggle');
    const chatWindow = document.getElementById('wetop-chat-window');
    const iconChat = document.getElementById('icon-chat');
    const iconClose = document.getElementById('icon-close');
    const chatMessages = document.getElementById('wetop-chat-messages');
    const chatForm = document.getElementById('wetop-chat-form');
    const userInput = document.getElementById('wetop-user-input');
    const sendBtn = document.getElementById('wetop-send-btn');
    const resetBtn = document.getElementById('wetop-chat-reset');

    // Toggle Window
    toggleBtn.addEventListener('click', () => {
        const isHidden = chatWindow.classList.contains('opacity-0');
        if (isHidden) {
            chatWindow.classList.remove('opacity-0', 'pointer-events-none', 'scale-95');
            chatWindow.classList.add('opacity-100', 'pointer-events-auto', 'scale-100');
            iconChat.classList.add('hidden');
            iconClose.classList.remove('hidden');
            setTimeout(() => userInput.focus(), 100);
        } else {
            chatWindow.classList.add('opacity-0', 'pointer-events-none', 'scale-95');
            chatWindow.classList.remove('opacity-100', 'pointer-events-auto', 'scale-100');
            iconChat.classList.remove('hidden');
            iconClose.classList.add('hidden');
        }
    });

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

    // Handle Enter key
    userInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (this.value.trim() !== '') {
                chatForm.dispatchEvent(new Event('submit'));
            }
        }
    });

    // Handle Submit
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = userInput.value.trim();
        if (!query) return;

        addMessage(query, 'user');
        userInput.value = '';
        userInput.style.height = 'auto';
        sendBtn.disabled = true;
        sendBtn.classList.add('opacity-50', 'cursor-not-allowed');

        processQuery(query);
    });

    // Handle Quick Ask
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('quick-ask-btn')) {
            const query = e.target.textContent;
            addMessage(query, 'user');
            processQuery(query);
        }
    });

    // Reset
    resetBtn.addEventListener('click', () => {
        chatMessages.innerHTML = `
            <div class="flex gap-2">
                <div class="w-6 h-6 bg-blue-600 rounded-full flex-none flex items-center justify-center text-white mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 22 4-10 4 10"/><path d="M12 18v4"/><path d="M4 18v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>
                </div>
                <div class="flex flex-col gap-2 max-w-[85%]">
                    <div class="bg-white p-3 rounded-2xl rounded-tl-none text-slate-800 shadow-sm text-sm border border-slate-100">
                        <p>您好！我是 Wetop AI 助手 👋<br>請問有什麼我可以幫您的嗎？</p>
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                        <button class="quick-ask-btn text-xs bg-white border border-blue-200 text-blue-600 px-2 py-1 rounded-full hover:bg-blue-50 transition-colors">除塵蟎</button>
                        <button class="quick-ask-btn text-xs bg-white border border-blue-200 text-blue-600 px-2 py-1 rounded-full hover:bg-blue-50 transition-colors">過敏</button>
                        <button class="quick-ask-btn text-xs bg-white border border-blue-200 text-blue-600 px-2 py-1 rounded-full hover:bg-blue-50 transition-colors">耗電量</button>
                    </div>
                </div>
            </div>
        `;
    });

    function addMessage(content, sender) {
        const div = document.createElement('div');
        div.className = 'flex gap-2 ' + (sender === 'user' ? 'flex-row-reverse' : '');
        
        const avatar = sender === 'ai' 
            ? `<div class="w-6 h-6 bg-blue-600 rounded-full flex-none flex items-center justify-center text-white mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 22 4-10 4 10"/><path d="M12 18v4"/><path d="M4 18v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>
               </div>`
            : `<div class="w-6 h-6 bg-slate-200 rounded-full flex-none flex items-center justify-center text-slate-500 mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
               </div>`;

        const bubbleClass = sender === 'ai' 
            ? 'bg-white text-slate-800 rounded-tl-none border border-slate-100' 
            : 'bg-blue-600 text-white rounded-tr-none';

        div.innerHTML = `
            ${avatar}
            <div class="flex flex-col gap-1 max-w-[85%]">
                <div class="${bubbleClass} p-3 rounded-2xl shadow-sm whitespace-pre-wrap leading-relaxed text-sm">${content}</div>
            </div>
        `;

        chatMessages.appendChild(div);
        scrollToBottom();
    }

    function showTyping() {
        const div = document.createElement('div');
        div.id = 'wetop-typing';
        div.className = 'flex gap-2';
        div.innerHTML = `
            <div class="w-6 h-6 bg-blue-600 rounded-full flex-none flex items-center justify-center text-white mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 22 4-10 4 10"/><path d="M12 18v4"/><path d="M4 18v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>
            </div>
            <div class="bg-white p-3 rounded-2xl rounded-tl-none text-slate-800 shadow-sm flex items-center gap-1 h-[44px] border border-slate-100">
                <div class="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                <div class="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
                <div class="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
            </div>
        `;
        chatMessages.appendChild(div);
        scrollToBottom();
    }

    function removeTyping() {
        const typing = document.getElementById('wetop-typing');
        if (typing) typing.remove();
    }

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function processQuery(query) {
        showTyping();
        setTimeout(() => {
            removeTyping();
            const match = findBestMatch(query);
            if (match) {
                renderAnswer(match);
            } else {
                addMessage('抱歉，我不太理解您的問題。您可以嘗試換個說法，或是直接聯絡我們的真人客服。', 'ai');
            }
        }, 1000 + Math.random() * 500);
    }

    function findBestMatch(query) {
        const normalizedQuery = query.toLowerCase().trim();
        const stopWords = ['的', '了', '嗎', '呢', '吧', '啊', '請問', '請問一下', '什麼', '如何', '是', '有', '在', '對', '對於', '關於', '問題'];
        let cleanQuery = normalizedQuery;
        stopWords.forEach(word => {
            cleanQuery = cleanQuery.split(word).join('');
        });
        cleanQuery = cleanQuery.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, '');

        let bestMatch = null;
        let maxScore = 0;

        questions.forEach(q => {
            let score = 0;
            const qQuestion = q.question.toLowerCase();
            const qTags = q.tags.map(t => t.toLowerCase());
            
            qTags.forEach(tag => {
                if (normalizedQuery.includes(tag)) score += 10;
            });

            if (normalizedQuery.includes(qQuestion)) score += 20;
            if (qQuestion.includes(normalizedQuery)) score += 15;

            if (cleanQuery.length >= 2) {
                for (let i = 0; i < cleanQuery.length - 1; i++) {
                    const bigram = cleanQuery.substring(i, i + 2);
                    if (qQuestion.includes(bigram)) score += 2;
                    qTags.forEach(tag => {
                        if (tag.includes(bigram)) score += 2;
                    });
                }
            } else if (cleanQuery.length === 1) {
                if (qQuestion.includes(cleanQuery)) score += 0.5;
            }

            if (score > maxScore) {
                maxScore = score;
                bestMatch = q;
            }
        });

        return maxScore >= 2 ? bestMatch : null;
    }

    function getRelatedQuestions(currentQuestion) {
        if (!currentQuestion || !questions) return [];
        
        return questions
            .filter(q => q.id !== currentQuestion.id)
            .map(q => {
                let score = 0;
                if (q.category === currentQuestion.category) score += 5;
                const sharedTags = q.tags.filter(tag => currentQuestion.tags.includes(tag));
                score += sharedTags.length * 3;
                return { question: q, score: score };
            })
            .filter(item => item.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 3)
            .map(item => item.question);
    }

    function renderAnswer(question) {
        const div = document.createElement('div');
        div.className = 'flex gap-2';
        
        const relatedQuestions = getRelatedQuestions(question);
        let relatedHTML = '';
        
        if (relatedQuestions.length > 0) {
            relatedHTML = `
                <div class="mt-3 pt-2 border-t border-slate-100">
                    <p class="text-xs text-slate-400 mb-2">您可能也想知道：</p>
                    <div class="flex flex-col gap-1.5">
                        ${relatedQuestions.map(q => `
                            <button class="related-q-btn text-left text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50 py-1.5 px-2 rounded transition-colors flex items-center gap-1 w-full">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="shrink-0"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                <span class="truncate">${q.question}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
        }
        
        div.innerHTML = `
            <div class="w-6 h-6 bg-blue-600 rounded-full flex-none flex items-center justify-center text-white mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 22 4-10 4 10"/><path d="M12 18v4"/><path d="M4 18v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>
            </div>
            <div class="flex flex-col gap-2 max-w-[85%]">
                <div class="bg-white p-3 rounded-2xl rounded-tl-none text-slate-800 shadow-sm border border-slate-100">
                    <div class="flex items-center gap-2 mb-2">
                        <span class="text-[10px] font-bold px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded border border-slate-200">${question.id}</span>
                        <h3 class="font-bold text-sm text-blue-700">${question.question}</h3>
                    </div>
                    
                    <div class="text-sm text-slate-700 leading-relaxed mb-2">
                        ${question.simplified_answer}
                    </div>

                    <button class="toggle-pro-btn w-full mt-1 py-1.5 px-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors flex items-center justify-center gap-1">
                        <span>查看專業詳解</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </button>

                    <div class="professional-answer hidden mt-2 pt-2 border-t border-slate-200">
                        <div class="text-xs text-slate-600 whitespace-pre-line">
                            ${question.professional_answer}
                        </div>
                    </div>

                    ${relatedHTML}
                </div>
            </div>
        `;

        chatMessages.appendChild(div);
        scrollToBottom();

        const toggleBtn = div.querySelector('.toggle-pro-btn');
        const proContent = div.querySelector('.professional-answer');
        
        if (toggleBtn && proContent) {
            toggleBtn.addEventListener('click', () => {
                const isHidden = proContent.classList.contains('hidden');
                if (isHidden) {
                    proContent.classList.remove('hidden');
                    toggleBtn.innerHTML = `<span>收起專業詳解</span><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="rotate-180"><path d="m6 9 6 6 6-6"/></svg>`;
                } else {
                    proContent.classList.add('hidden');
                    toggleBtn.innerHTML = `<span>查看專業詳解</span><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
                }
            });
        }

        // Add listeners for related questions
        const relatedBtns = div.querySelectorAll('.related-q-btn');
        relatedBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const text = btn.textContent.trim();
                addMessage(text, 'user');
                processQuery(text);
            });
        });
    }
});
