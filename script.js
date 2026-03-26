document.addEventListener('DOMContentLoaded', () => {
    // 元素綁定
    const stepQuestion = document.getElementById('step-question');
    const stepSpread = document.getElementById('step-spread');
    const stepDraw = document.getElementById('step-draw');
    const stepResult = document.getElementById('step-result');

    const inputQuestion = document.getElementById('user-question');
    const btnNextSpread = document.getElementById('btn-next-spread');
    const spreadCards = document.querySelectorAll('.spread-card');
    
    const deckContainer = document.getElementById('deck-container');
    const countToDraw = document.getElementById('cards-to-draw-count');
    const totalToDrawEl = document.getElementById('total-to-draw');
    const selectedCountEl = document.getElementById('selected-count');
    const btnReveal = document.getElementById('btn-reveal');

    const displayQuestion = document.getElementById('display-question');
    const resultContainer = document.getElementById('spread-result-container');
    const comprehensiveReading = document.getElementById('comprehensive-reading');
    const btnRestart = document.getElementById('btn-restart');

    // 狀態變數
    let currentQuestion = '';
    let selectedSpreadType = 0;
    let cardsToDraw = 0;
    let selectedCards = []; // 玩家抽取的牌
    let currentDeck = [];

    // 定義牌陣位置名稱
    const spreadPositions = {
        1: ["每日指引 (Daily Guidance)"],
        3: ["過去 (Past)", "現在 (Present)", "未來 (Future)"],
        5: ["現狀 (Current Status)", "挑戰 (Challenge)", "潛在原因 (Root Cause)", "建議 (Advice)", "可能結果 (Potential Outcome)"]
    };

    // 導航：這是一個通用的步驟切換函式
    function showStep(stepElement) {
        document.querySelectorAll('.step').forEach(el => {
            el.classList.add('hidden');
            el.classList.remove('active');
        });
        stepElement.classList.remove('hidden');
        // 加入一點延遲讓 fadeIn 動畫生效
        setTimeout(() => {
            stepElement.classList.add('active');
        }, 50);
    }

    // 步驟 1 -> 步驟 2
    btnNextSpread.addEventListener('click', () => {
        currentQuestion = inputQuestion.value.trim() || '我未來的整體運勢如何？';
        showStep(stepSpread);
    });

    // 步驟 2 -> 步驟 3
    spreadCards.forEach(card => {
        card.addEventListener('click', () => {
            selectedSpreadType = parseInt(card.dataset.spread);
            cardsToDraw = selectedSpreadType;
            
            countToDraw.textContent = cardsToDraw;
            totalToDrawEl.textContent = cardsToDraw;
            selectedCountEl.textContent = '0';
            selectedCards = [];
            
            initDeck();
            showStep(stepDraw);
        });
    });

    // 初始化牌桌
    function initDeck() {
        deckContainer.innerHTML = '';
        btnReveal.classList.add('hidden');
        
        // 複製並洗牌 (Fisher-Yates Shuffle)
        // tarotDeck 來自 data.js
        currentDeck = [...tarotDeck];
        for (let i = currentDeck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [currentDeck[i], currentDeck[j]] = [currentDeck[j], currentDeck[i]];
        }

        // 渲染牌背
        currentDeck.forEach((card, index) => {
            const cardEl = document.createElement('div');
            cardEl.className = 'tarot-card-back';
            cardEl.dataset.index = index;
            
            cardEl.addEventListener('click', () => {
                if (cardEl.classList.contains('selected')) return;
                if (selectedCards.length >= cardsToDraw) return;
                
                cardEl.classList.add('selected');
                
                // 決定正逆位 (隨機 50/50)
                const isReversed = Math.random() > 0.5;
                
                selectedCards.push({
                    cardData: currentDeck[index],
                    isReversed: isReversed
                });

                selectedCountEl.textContent = selectedCards.length;

                if (selectedCards.length === cardsToDraw) {
                    btnReveal.classList.remove('hidden');
                }
            });
            
            deckContainer.appendChild(cardEl);
        });
    }

    // 步驟 3 -> 步驟 4
    btnReveal.addEventListener('click', () => {
        displayQuestion.textContent = currentQuestion;
        renderResult();
        showStep(stepResult);
    });

    // 渲染結果與解牌
    function renderResult() {
        resultContainer.innerHTML = '';
        comprehensiveReading.innerHTML = '';

        const positions = spreadPositions[selectedSpreadType] || [];
        
        let readingHTML = `<p>針對您的問題：<strong>「${currentQuestion}」</strong>，星象為您展現了以下指引：</p>`;

        selectedCards.forEach((item, index) => {
            const posName = positions[index] || `位置 ${index + 1}`;
            const card = item.cardData;
            const revTxt = item.isReversed ? ' (逆位)' : ' (正位)';
            const meaning = item.isReversed ? card.meaning_rev : card.meaning_up;

            // 1. 生成視覺卡片
            const wrapper = document.createElement('div');
            wrapper.className = 'drawn-card-wrapper fade-in';
            wrapper.style.animationDelay = `${index * 0.3}s`;

            const label = document.createElement('div');
            label.className = 'position-label';
            label.textContent = posName;

            const tarotCard = document.createElement('div');
            tarotCard.className = `tarot-card flipped ${item.isReversed ? 'reversed' : ''}`;

            tarotCard.innerHTML = `
                <div class="card-face card-back"></div>
                <div class="card-face card-front">
                    <div class="card-front-inner">
                        <div class="card-symbol">${card.symbol}</div>
                        <div class="card-name">${card.name}</div>
                        <div class="card-status">${revTxt}</div>
                    </div>
                </div>
            `;

            wrapper.appendChild(label);
            wrapper.appendChild(tarotCard);
            resultContainer.appendChild(wrapper);

            // 2. 組合解牌文字
            readingHTML += `
                <div class="reading-entry">
                    <div class="card-title-reading">「${posName}」抽到了：${card.name}${revTxt}</div>
                    <p><strong>牌意精要：</strong>${meaning}</p>
                    <p><strong>塔羅指引：</strong>${card.description}</p>
                </div>
            `;
        });

        // 結語
        readingHTML += `
            <div class="reading-entry" style="border:none">
                <p><strong>總結：</strong>塔羅牌的指引並非絕對的命運，而是能量的流動。請結合自身的直覺與目前的處境，這將為你帶來最真實的啟發。祝你一切順心。</p>
            </div>
        `;

        comprehensiveReading.innerHTML = readingHTML;
    }

    // 重新開始
    btnRestart.addEventListener('click', () => {
        inputQuestion.value = '';
        currentQuestion = '';
        selectedCards = [];
        showStep(stepQuestion);
    });
});
