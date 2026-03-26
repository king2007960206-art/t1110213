// 生成塔羅牌資料：共 78 張 (22 張大阿爾克納 + 56 張小阿爾克納)
const majorArcanaNames = [
    {n: "愚者 (The Fool)", s: "🌟", u: "新的開始、冒險、自發性、無限可能", r: "魯莽、不負責任、缺乏計畫、逃避現實"},
    {n: "魔術師 (The Magician)", s: "⚡", u: "創造力、意志力、表現力、資源充足", r: "操縱、未發揮的潛力、欺騙、缺乏專注"},
    {n: "女祭司 (The High Priestess)", s: "🌙", u: "直覺、潛意識、內在指引、神祕", r: "隱藏的動機、忽略直覺、表面化"},
    {n: "皇后 (The Empress)", s: "👑", u: "豐收、母性、創造、自然之美", r: "過度依賴、缺乏成長、鋪張浪費"},
    {n: "皇帝 (The Emperor)", s: "🏛️", u: "權威、結構、控制、領導力", r: "獨裁、僵化、缺乏紀律、暴政"},
    {n: "教皇 (The Hierophant)", s: "⛪", u: "傳統、信仰、教育、精神指引", r: "盲從、教條主義、打破傳統、束縛"},
    {n: "戀人 (The Lovers)", s: "❤️", u: "愛情、和諧、選擇、價值觀契合", r: "關係破裂、錯誤的選擇、失衡"},
    {n: "戰車 (The Chariot)", s: "🎠", u: "勝利、意志力、控制、前進", r: "失控、阻力、缺乏方向、挫折"},
    {n: "力量 (Strength)", s: "🦁", u: "內在力量、勇氣、耐心、同情心", r: "自我懷疑、軟弱、缺乏自信、無力感"},
    {n: "隱者 (The Hermit)", s: "🏮", u: "反省、孤獨、內在智慧、探索", r: "孤立、拒絕建議、逃避世界"},
    {n: "命運之輪 (Wheel of Fortune)", s: "🎡", u: "轉機、命運、運氣、循環", r: "壞運氣、抗拒改變、失去控制"},
    {n: "正義 (Justice)", s: "⚖️", u: "公平、真相、因果、法律", r: "不公、偏見、逃避責任、虛偽"},
    {n: "倒吊人 (The Hanged Man)", s: "🙃", u: "暫停、投降、新視角、犧牲", r: "停滯不前、無謂的犧牲、抗拒"},
    {n: "死神 (Death)", s: "💀", u: "結束、轉變、過渡、重生", r: "抗拒改變、恐懼未知、停滯"},
    {n: "節制 (Temperance)", s: "🕊️", u: "平衡、中庸、耐心、和諧", r: "失衡、極端、缺乏耐心、衝突"},
    {n: "惡魔 (The Devil)", s: "👿", u: "束縛、成癮、物質主義、陰暗面", r: "掙脫束縛、重獲自由、面對恐懼"},
    {n: "高塔 (The Tower)", s: "💥", u: "突變、崩潰、混亂、覺醒", r: "避免災難、推遲不可避免的事、恐懼"},
    {n: "星星 (The Star)", s: "⭐", u: "希望、啟發、平靜、靈性治癒", r: "絕望、缺乏信心、灰心喪志"},
    {n: "月亮 (The Moon)", s: "🌖", u: "幻覺、恐懼、潛意識、混淆", r: "克服恐懼、揭露真相、清晰"},
    {n: "太陽 (The Sun)", s: "☀️", u: "成功、快樂、活力、正面", r: "短暫的悲傷、過度樂觀、虛榮"},
    {n: "審判 (Judgement)", s: "📯", u: "重生、內在呼喚、寬恕、覺醒", r: "自我懷疑、拒絕改變、內疚"},
    {n: "世界 (The World)", s: "🌍", u: "完成、圓滿、旅行、成就", r: "未完成、停滯、缺乏結尾"}
];

const suits = [
    { name: "權杖 (Wands)", element: "火", symbol: "🔥", base: "行動、創造力、熱情與意志。", up: "充滿活力與動力。", rev: "缺乏行動力與延遲。" },
    { name: "聖杯 (Cups)", element: "水", symbol: "💧", base: "情感、關係、直覺與愛。", up: "情感豐富且和諧。", rev: "情感失衡與封閉。" },
    { name: "寶劍 (Swords)", element: "風", symbol: "⚔️", base: "思想、溝通、衝突與真理。", up: "理智且清晰。", rev: "混亂與過度思考。" },
    { name: "錢幣 (Pentacles)", element: "土", symbol: "🪙", base: "物質、財富、實踐與工作。", up: "穩定與物質豐收。", rev: "物質損失與停滯。" }
];

const ranks = ["王牌 (Ace)", "二 (Two)", "三 (Three)", "四 (Four)", "五 (Five)", "六 (Six)", "七 (Seven)", "八 (Eight)", "九 (Nine)", "十 (Ten)", "侍者 (Page)", "騎士 (Knight)", "王后 (Queen)", "國王 (King)"];

const tarotDeck = [];

// 1. 生成大阿爾克納
majorArcanaNames.forEach((card, index) => {
    tarotDeck.push({
        id: `major_${index}`,
        name: `${index}. ${card.n}`,
        type: 'major',
        symbol: card.s,
        meaning_up: card.u,
        meaning_rev: card.r,
        description: `這是一張大阿爾克納牌，代表強大的影響力與生命的重要課題。`
    });
});

// 2. 生成小阿爾克納
suits.forEach((suit, sIdx) => {
    ranks.forEach((rank, rIdx) => {
        let isCourt = rIdx >= 10;
        let upAdd = isCourt ? `帶來${suit.element}元素特質的人物或態度。` : `在${suit.base}方面有了發展。`;
        let revAdd = isCourt ? `濫用${suit.element}元素特質的人，或缺乏該特質。` : `在${suit.base}方面遇到了阻礙。`;
        
        tarotDeck.push({
            id: `minor_${sIdx}_${rIdx}`,
            name: `${suit.name}之 ${rank}`,
            type: 'minor',
            suit: suit.name,
            rank: rank,
            symbol: suit.symbol,
            meaning_up: `${suit.up} ${upAdd}`,
            meaning_rev: `${suit.rev} ${revAdd}`,
            description: `小阿爾克納牌，反映日常生活中的情況與態度。與${suit.element}元素相關。`
        });
    });
});
