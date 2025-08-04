document.addEventListener('DOMContentLoaded', () => {
  // 词汇库
  const vocabulary = {
    attribute: ['优雅的', '狂躁的', '文艺的', '神秘的', '沉默的', '活泼的', '深邃的', '古怪的'],
    subject: ['老画家', '流浪诗人', '街头艺人', '咖啡师', '占卜师', '旅行家', '摄影师', '作家'],
    adverbial: ['在月光下', '在雨中', '在黎明时分', '在咖啡馆里', '在老街上', '在书房中', '在海边'],
    predicate: ['凝视', '追寻', '描绘', '创作', '思考', '记录', '感受', '探索'],
    object: ['晚霞', '海浪', '街景', '旋律', '光影', '故事', '时光', '记忆']
  };

  // 获取DOM元素
  const generateBtn = document.getElementById('generate');
  const sentenceEl = document.getElementById('sentence');
  const fictionEl = document.getElementById('fiction');
  const commentaryEl = document.getElementById('commentary');

  // 为每个句子部分添加点击事件
  Object.keys(vocabulary).forEach(type => {
    const element = document.getElementById(type);
    element.addEventListener('click', () => {
      const word = getRandomWord(type);
      element.textContent = word;
      updateSentence();
    });
  });

  // 生成随机词语
  function getRandomWord(type) {
    const words = vocabulary[type];
    return words[Math.floor(Math.random() * words.length)];
  }

  // 生成完整句子
  function generateSentence() {
    Object.keys(vocabulary).forEach(type => {
      const element = document.getElementById(type);
      element.textContent = getRandomWord(type);
    });
    updateSentence();
  }

  // 更新句子显示
  function updateSentence() {
    const parts = {
      attribute: document.getElementById('attribute').textContent,
      subject: document.getElementById('subject').textContent,
      adverbial: document.getElementById('adverbial').textContent,
      predicate: document.getElementById('predicate').textContent,
      object: document.getElementById('object').textContent
    };
    
    if (Object.values(parts).every(part => part)) {
      const sentence = `${parts.attribute}${parts.subject}${parts.adverbial}${parts.predicate}着${parts.object}。`;
      sentenceEl.textContent = sentence;
      generateFiction(sentence);
      generateCommentary(sentence);
    }
  }

  // 生成微型小说
  function generateFiction(sentence) {
    const templates = [
      `这是一个平凡的夜晚，${sentence}这一幕定格成了永恒的画面，仿佛时光在此刻停驻。`,
      `没有人知道事情为什么会这样发生。${sentence}或许这就是生活，充满着不期而遇的诗意。`,
      `生活中总有一些难以言说的瞬间。${sentence}这个场景让人想起了逝去的青春时光。`
    ];
    const fiction = templates[Math.floor(Math.random() * templates.length)];
    fictionEl.innerHTML = `<p>${fiction}</p>`;
  }

  // 生成文学评论
  function generateCommentary(sentence) {
    const critics = ['张语德', '李明理', '王思远'];
    const titles = ['文学评论家', '现代派诗人', '先锋作家'];
    const templates = [
      '这句话展现了现代人的精神困境，以荒诞的形式折射出真实的生活体验。',
      '作者通过看似矛盾的意象组合，创造出了一个充满诗意的瞬间。',
      '这是一个关于存在主义的隐喻，深刻展现了个体在现代社会中的孤独感。'
    ];

    const critic = critics[Math.floor(Math.random() * critics.length)];
    const title = titles[Math.floor(Math.random() * titles.length)];
    const comment = templates[Math.floor(Math.random() * templates.length)];
    
    commentaryEl.innerHTML = `<p>${title}${critic}评价道："${sentence}"${comment}</p>`;
  }

  // 绑定生成按钮事件
  generateBtn.addEventListener('click', generateSentence);

  // 初始生成
  generateSentence();
});
