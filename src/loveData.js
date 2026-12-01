// CYBER LOVE SIMULATION —— 恋爱番角色分配测试
// 八维加权计分：每题选项 主属性 +2、次属性 +1；第 15 题权重降低（各 +1）

export const loveQuiz = {
  id: 'love',
  emoji: '💘',
  love: true,
  title: 'CYBER LOVE SIMULATION',
  description: '你是恋爱番里的哪种角色？',
  intro: {
    org: ['LOVE SIMULATION SYSTEM', '恋爱番宇宙 · 角色分配中心'],
    title: '你是恋爱番里的哪种角色？',
    subtitle: '「检测到未知恋爱人格，正在尝试读取你的感情数据……」',
    paragraphs: [
      '欢迎来到恋爱番宇宙。',
      '在这里，你可能是永远差一步告白的青梅竹马，可能是看起来毫无波澜却让所有人疯狂心动的冰山美人，也可能是拥有主角待遇却始终意识不到自己在被喜欢的究极迟钝型人类。',
      '当然，也不排除你是那个负责推动剧情、最后却没有姓名的神秘路人。',
      '系统将通过 15 道情境测试，为你分配恋爱番角色。',
      '请诚实回答。毕竟，系统已经知道你会在凌晨两点反复回忆别人说过的一句话。',
    ],
    facts: ['15 QUESTIONS', '8 CHARACTER TYPES', 'MULTIPLE ENDINGS', '预计耗时 4～6 分钟'],
    button: '[ INITIALIZE LOVE SIMULATION ]',
    buttonNote: '点击即表示自愿将感情数据交由恋爱番宇宙进行不负责任的分析。',
  },
  questions: [
    {
      text: '某天，你收到了一条消息：「睡了吗？」你的第一反应是？',
      options: [
        { text: '秒回：「没有！怎么啦！」', scores: { genki: 2, heal: 1 } },
        { text: '看着屏幕思考三分钟，然后回一个「？」', scores: { kuudere: 2, tsun: 1 } },
        { text: '已读不回，但其实正在认真组织语言。', scores: { yandere: 2, tsun: 1 } },
        { text: '立刻开始分析：这个时间点、这个措辞、这个标点符号，到底意味着什么？', scores: { black: 2, kuudere: 1 } },
        { text: '回：「你终于想起我了？」', scores: { yandere: 2, black: 1 } },
        { text: '先回复：「睡了。」然后继续熬夜。', scores: { tsun: 2, solo: 1 } },
      ],
    },
    {
      text: '在一场校园祭上，你最可能在哪里？',
      options: [
        { text: '在摊位忙前忙后，顺便和所有人打成一片。', scores: { genki: 2, heal: 1 } },
        { text: '嘴上说不想参加，实际上负责了最多的工作。', scores: { tsun: 2, genki: 1 } },
        { text: '找一个安静的角落观察人群。', scores: { kuudere: 2, black: 1 } },
        { text: '被朋友拉来帮忙，完全没意识到自己已经成为某人的关注对象。', scores: { dull: 2, heal: 1 } },
        { text: '站在后台，默默掌控所有流程。', scores: { black: 2, solo: 1 } },
        { text: '独自逛完整个校园，享受自己的节奏。', scores: { solo: 2, kuudere: 1 } },
      ],
    },
    {
      text: '喜欢的人突然和别人走得很近，你会？',
      options: [
        { text: '有点吃醋，但还是会主动找机会接近对方。', scores: { genki: 2, yandere: 1 } },
        { text: '表面毫无反应，回家之后开始复盘。', scores: { tsun: 2, yandere: 1 } },
        { text: '直接询问对方是什么关系。', scores: { solo: 2, genki: 1 } },
        { text: '觉得自己没有资格干涉，先尊重对方的选择。', scores: { heal: 2, solo: 1 } },
        { text: '默默观察，试图理解发生了什么。', scores: { black: 2, kuudere: 1 } },
        { text: '有点难过，但不会让这件事影响自己的生活太久。', scores: { solo: 2, heal: 1 } },
      ],
    },
    {
      text: '如果你的恋爱番突然进入修罗场，你会？',
      options: [
        { text: '直接把话说清楚，拒绝让事情继续混乱。', scores: { genki: 2, solo: 1 } },
        { text: '嘴上说「跟我有什么关系」，但已经开始紧张。', scores: { tsun: 2, yandere: 1 } },
        { text: '完全没意识到发生了什么。', scores: { dull: 2, heal: 1 } },
        { text: '认真分析所有人的立场。', scores: { black: 2, kuudere: 1 } },
        { text: '微笑着看着一切发生，觉得剧情越来越有意思。', scores: { black: 2, yandere: 1 } },
        { text: '退出修罗场，回去做自己的事情。', scores: { solo: 2, kuudere: 1 } },
      ],
    },
    {
      text: '你最希望别人如何喜欢你？',
      options: [
        { text: '因为我有趣、热情，和我在一起很开心。', scores: { genki: 2, heal: 1 } },
        { text: '即使我有很多缺点，也依然坚定地选择我。', scores: { yandere: 2, tsun: 1 } },
        { text: '看见我不愿意向别人展示的那一面。', scores: { kuudere: 2, heal: 1 } },
        { text: '理解我的想法，能够和我进行深入交流。', scores: { black: 2, kuudere: 1 } },
        { text: '记住我的细节，而不是只喜欢想象中的我。', scores: { heal: 2, dull: 1 } },
        { text: '尊重我的独立，不试图改变我。', scores: { solo: 2, black: 1 } },
      ],
    },
    {
      text: '你在喜欢的人面前，最容易出现什么问题？',
      options: [
        { text: '太主动，恨不得把所有话题都聊一遍。', scores: { genki: 2, dull: 1 } },
        { text: '太在意形象，结果表现得非常不自然。', scores: { tsun: 2, yandere: 1 } },
        { text: '不知道怎么表达，只能等待对方发现。', scores: { kuudere: 2, dull: 1 } },
        { text: '想得太多，迟迟不敢采取行动。', scores: { yandere: 2, black: 1 } },
        { text: '明明喜欢，却喜欢故意逗对方。', scores: { black: 2, tsun: 1 } },
        { text: '不太会把喜欢放在人生的第一位。', scores: { solo: 2, kuudere: 1 } },
      ],
    },
    {
      text: '如果有人向你告白，你会？',
      options: [
        { text: '如果也喜欢对方，就直接接受。', scores: { genki: 2, heal: 1 } },
        { text: '表面镇定，内心已经开始播放 OP。', scores: { tsun: 2, yandere: 1 } },
        { text: '认真考虑彼此是否真的合适。', scores: { solo: 2, black: 1 } },
        { text: '有些不知所措，需要时间理解自己的感情。', scores: { dull: 2, heal: 1 } },
        { text: '先确认对方是不是认真的。', scores: { black: 2, yandere: 1 } },
        { text: '即使感动，也不会因为被喜欢就立即答应。', scores: { kuudere: 2, solo: 1 } },
      ],
    },
    {
      text: '你们一起错过了末班车。',
      options: [
        { text: '没关系！一起找办法回去！', scores: { genki: 2, heal: 1 } },
        { text: '嘴上抱怨对方，实际上已经开始规划路线。', scores: { tsun: 2, genki: 1 } },
        { text: '安静地陪对方等车，偶尔聊聊天。', scores: { heal: 2, kuudere: 1 } },
        { text: '认真搜索附近的交通方案。', scores: { black: 2, solo: 1 } },
        { text: '觉得这简直是命运安排好的剧情。', scores: { yandere: 2, dull: 1 } },
        { text: '先确认彼此的安全和住宿安排，避免不必要的麻烦。', scores: { solo: 2, kuudere: 1 } },
      ],
    },
    {
      text: '你认为最浪漫的场景是？',
      options: [
        { text: '一起在烟花大会上奔跑。', scores: { genki: 2, heal: 1 } },
        { text: '雨天共撑一把伞，肩膀偶尔碰在一起。', scores: { tsun: 2, heal: 1 } },
        { text: '深夜两个人分享只有彼此知道的秘密。', scores: { yandere: 2, kuudere: 1 } },
        { text: '一起在图书馆学习，偶尔交换眼神。', scores: { kuudere: 2, dull: 1 } },
        { text: '在漫长的日常中，对方始终记得你的小习惯。', scores: { heal: 2, dull: 1 } },
        { text: '两个人各自努力，在人生的重要节点重新相遇。', scores: { solo: 2, black: 1 } },
      ],
    },
    {
      text: '你和喜欢的人发生争执，你会？',
      options: [
        { text: '不喜欢冷战，希望尽快解决。', scores: { genki: 2, heal: 1 } },
        { text: '生气时说反话，但希望对方能理解。', scores: { tsun: 2, yandere: 1 } },
        { text: '先冷静下来，再讨论问题。', scores: { kuudere: 2, solo: 1 } },
        { text: '反复思考自己和对方的问题。', scores: { black: 2, yandere: 1 } },
        { text: '试图用玩笑缓解气氛。', scores: { heal: 2, genki: 1 } },
        { text: '如果价值观确实不合，会认真考虑是否继续。', scores: { solo: 2, black: 1 } },
      ],
    },
    {
      text: '如果你是恋爱番中的角色，你最害怕哪种剧情？',
      options: [
        { text: '喜欢的人突然消失，自己却什么都来不及说。', scores: { yandere: 2, heal: 1 } },
        { text: '明明喜欢，却因为自尊心一直没有告白。', scores: { tsun: 2, yandere: 1 } },
        { text: '对方误解自己的心意。', scores: { heal: 2, kuudere: 1 } },
        { text: '自己被卷入复杂的多角关系。', scores: { dull: 2, black: 1 } },
        { text: '发现自己喜欢的只是想象中的对方。', scores: { black: 2, solo: 1 } },
        { text: '为了恋爱逐渐失去自己的生活。', scores: { solo: 2, kuudere: 1 } },
      ],
    },
    {
      text: '你收到了一封没有署名的情书。',
      options: [
        { text: '非常兴奋，立刻开始寻找是谁写的。', scores: { genki: 2, dull: 1 } },
        { text: '怀疑是恶作剧，但还是偷偷保存起来。', scores: { tsun: 2, yandere: 1 } },
        { text: '认真阅读，想象写信的人当时的心情。', scores: { heal: 2, dull: 1 } },
        { text: '分析笔迹、用词和可能的身份。', scores: { black: 2, kuudere: 1 } },
        { text: '怀疑有人在测试自己，决定反向调查。', scores: { black: 2, yandere: 1 } },
        { text: '不急着寻找答案，顺其自然。', scores: { solo: 2, kuudere: 1 } },
      ],
    },
    {
      text: '如果你可以选择自己的恋爱番剧情线，你会选择？',
      options: [
        { text: '青梅竹马多年后终于在一起。', scores: { heal: 2, tsun: 1 } },
        { text: '欢喜冤家，从互相嫌弃到无法分开。', scores: { tsun: 2, genki: 1 } },
        { text: '两个孤独的人逐渐理解彼此。', scores: { kuudere: 2, heal: 1 } },
        { text: '天才之间的智力与感情博弈。', scores: { black: 2, kuudere: 1 } },
        { text: '从朋友开始，慢慢变成恋人。', scores: { heal: 2, dull: 1 } },
        { text: '双方独立成长，最后在更好的自己身边相遇。', scores: { solo: 2, genki: 1 } },
      ],
    },
    {
      text: '如果你的恋爱对象突然问你：「你觉得我们是什么关系？」',
      options: [
        { text: '「当然是很重要的人啊！」', scores: { genki: 2, heal: 1 } },
        { text: '「你……你自己不会判断吗？」', scores: { tsun: 2, yandere: 1 } },
        { text: '「我希望我们能变得更亲近。」', scores: { heal: 2, yandere: 1 } },
        { text: '「这个问题需要结合实际情况讨论。」', scores: { black: 2, kuudere: 1 } },
        { text: '「你猜？」', scores: { black: 2, tsun: 1 } },
        { text: '「我觉得我们应该认真聊聊彼此的期待。」', scores: { solo: 2, kuudere: 1 } },
      ],
    },
    {
      text: '系统最后向你发出角色选择邀请。你最想获得哪一种剧情结局？',
      options: [
        { text: '从始至终都被坚定地选择。', scores: { yandere: 1 } },
        { text: '经历漫长的误会，终于勇敢表达感情。', scores: { tsun: 1 } },
        { text: '在彼此的陪伴中慢慢治愈过去。', scores: { heal: 1 } },
        { text: '和一个真正理解自己的人建立精神连接。', scores: { kuudere: 1 } },
        { text: '成为那个让所有人都无法预测的角色。', scores: { black: 1 } },
        { text: '即使没有恋爱，也能拥有精彩完整的人生。', scores: { solo: 1 } },
        { text: '和喜欢的人一起经历无数有趣的日常。', scores: { genki: 1 } },
        { text: '打破既定剧情，写出完全属于自己的故事。', scores: { dull: 1 } },
      ],
    },
  ],
  results: {
    tsun: {
      code: 'TSUN / 001',
      name: '傲娇青梅竹马',
      title: '「从小认识你，但就是不肯先说喜欢你的人。」',
      desc: '你拥有极强的嘴硬能力和异常顽固的自尊心。你可能会记住对方所有的喜好，却坚称自己只是记性好。你最擅长的事情是：在对方即将离开时，突然说出一句让剧情重新开始的话。',
      loveMode: ['不擅长直接表达感情。', '在意对方的态度。', '容易因为小事吃醋。', '习惯用行动代替告白。', '关系越亲密，嘴越硬。'],
      scenes: '雨天共撑一把伞、天台争吵、毕业前夕、没说出口的告白。',
      characters: [
        { name: '逢坂大河', work: '《龙与虎》' },
        { name: '牧濑红莉栖', work: '《命运石之门》' },
        { name: '中野二乃', work: '《五等分的新娘》' },
      ],
      line: '「谁会一直等你啊……笨蛋。」',
      color: '#ff5e8a',
    },
    genki: {
      code: 'GENKI / 002',
      name: '元气系主角',
      title: '「整个世界的恋爱剧情都需要你来启动。」',
      desc: '你是恋爱番里的情绪发动机。你拥有强大的行动力，擅长打破尴尬，也很容易让别人对你产生好感。但问题在于，你可能根本没意识到自己已经成为某人的青春。',
      loveMode: ['表达直接。', '喜欢主动制造相处机会。', '不擅长复杂的暧昧博弈。', '容易被真诚打动。', '有时候热情过头。'],
      scenes: '校园祭、社团活动、海边旅行、烟花大会。',
      characters: [
        { name: '本田透', work: '《水果篮子》' },
        { name: '漩涡鸣人', work: '《火影忍者》' },
        { name: '千反田爱瑠', work: '《冰菓》' },
      ],
      line: '「明天也一起去吧！」',
      color: '#ffb020',
    },
    kuudere: {
      code: 'KUUDERE / 003',
      name: '冰山美人 / 高冷系',
      title: '「你以为她不在乎，其实她只是懒得解释。」',
      desc: '你是恋爱番里最难攻略的角色之一。你很少主动表达情绪，也不喜欢过度亲密的社交。但你会通过非常细微的行为表达在意。你可能只说了一句「早点回去」，却让对方记住了整个冬天。',
      loveMode: ['慢热。', '重视精神交流。', '不轻易建立亲密关系。', '更倾向于用细节表达关心。', '对真正喜欢的人会有明显反差。'],
      scenes: '图书馆偶遇、深夜短信、沉默陪伴、雪天告别。',
      characters: [
        { name: '绫波丽', work: '《新世纪福音战士》' },
        { name: '雪之下雪乃', work: '《我的青春恋爱物语果然有问题》' },
        { name: '长门有希', work: '《凉宫春日的忧郁》' },
      ],
      line: '「……你来了啊。」',
      color: '#5ad1ff',
    },
    dull: {
      code: 'DULL / 004',
      name: '天然迟钝系主角',
      title: '「所有人都喜欢你，只有你不知道。」',
      desc: '你可能是整个恋爱番里最令人着急的人。别人已经把暗示写在脸上了，你还在认真思考对方为什么突然请你吃饭。你的迟钝不一定来自愚钝，也可能是因为你习惯用自己的方式理解关系。',
      loveMode: ['不容易识别暧昧信号。', '对感情发展缺乏主动预判。', '重视自然相处。', '有时候无意间说出非常致命的话。', '容易让多个角色产生误会。'],
      scenes: '修罗场、误会、意外牵手、全员等待告白。',
      characters: [
        { name: '上杉风太郎', work: '《五等分的新娘》' },
        { name: '木之本樱', work: '《魔卡少女樱》' },
        { name: '平泽唯', work: '《轻音少女》' },
      ],
      line: '「诶？你喜欢我吗？」',
      color: '#9be15d',
    },
    yandere: {
      code: 'YANDERE / 005',
      name: '病娇 / 占有欲系',
      title: '「你可以不喜欢我，但你最好解释一下为什么。」',
      desc: '你拥有非常强烈的情感投入。当你真正喜欢一个人时，会对这段关系投入大量注意力。你重视专属感、安全感和情感回应。在恋爱番里，你的剧情往往伴随着强烈的情绪冲突。',
      loveMode: ['感情浓度高。', '对关系变化敏感。', '容易产生不安全感。', '希望得到明确回应。', '偶尔有过度脑补倾向。'],
      scenes: '深夜电话、情感误会、嫉妒、极端告白。',
      characters: [
        { name: '我妻由乃', work: '《未来日记》' },
        { name: '桂言叶', work: '《School Days》' },
        { name: '安娜·锦之宫', work: '《监狱学园》' },
      ],
      line: '「我只是……有一点在意你而已。」',
      note: '注：本类型为虚构作品中的戏剧性角色属性，不代表对现实控制、威胁行为的认可。',
      color: '#ff4d6d',
    },
    black: {
      code: 'BLACK / 006',
      name: '腹黑操盘手',
      title: '「你不是在谈恋爱，你是在进行一场精密的心理博弈。」',
      desc: '你很擅长观察别人，也很少完全暴露自己的想法。你可能会故意制造一些小小的暧昧，但真正的感情反而不容易表达。在恋爱番里，你通常是最有戏剧张力的角色。',
      loveMode: ['擅长观察和试探。', '不轻易暴露情绪。', '喜欢掌握主动权。', '不喜欢被人轻易看透。', '面对真正喜欢的人可能反而失去从容。'],
      scenes: '试探性告白、意味深长的微笑、双人对峙、反向攻略。',
      characters: [
        { name: '太宰治', work: '《文豪野犬》' },
        { name: '四宫辉夜', work: '《辉夜大小姐想让我告白》' },
        { name: '折木奉太郎', work: '《冰菓》' },
      ],
      line: '「你猜，我刚才是不是故意的？」',
      color: '#c77dff',
    },
    heal: {
      code: 'HEAL / 007',
      name: '治愈系配角 / 白月光',
      title: '「你不是故事的中心，却可能是别人青春里最难忘的人。」',
      desc: '你是恋爱番里那种让观众突然安静下来的角色。你擅长理解别人的感受，也愿意给予陪伴。你可能不会强行争取关系，但你会认真对待每一次相遇。',
      loveMode: ['温柔且细腻。', '重视陪伴。', '擅长倾听。', '不喜欢情感操控。', '有时容易忽略自己的需求。'],
      scenes: '夕阳下的散步、雨后的告白、车站送别、未寄出的信。',
      characters: [
        { name: '本田透', work: '《水果篮子》' },
        { name: '夏目贵志', work: '《夏目友人帐》' },
        { name: '古河渚', work: '《CLANNAD》' },
      ],
      line: '「没关系，我会一直听你说。」',
      color: '#7ee8a6',
    },
    solo: {
      code: 'SOLO / 008',
      name: '反套路独立女主 / 独行者',
      title: '「恋爱可以谈，但我的人生不能只有恋爱。」',
      desc: '你是恋爱番里最不容易被剧情安排的人。你有自己的目标、兴趣和生活。你不会因为有人喜欢自己就改变人生规划。你可能会谈恋爱，但绝对不会为了维持一段关系失去自我。',
      loveMode: ['独立。', '有明确边界。', '不依赖恋爱获得自我价值。', '喜欢精神上平等的关系。', '不喜欢被强行安排剧情。'],
      scenes: '双向奔赴、并肩成长、成年人的恋爱、各自追梦后重逢。',
      characters: [
        { name: '藤宫香织', work: '《一周的朋友》' },
        { name: '牧濑红莉栖', work: '《命运石之门》' },
        { name: '薇尔莉特·伊芙加登', work: '《紫罗兰永恒花园》' },
      ],
      line: '「我喜欢你，但我也喜欢我自己。」',
      color: '#c0c8d8',
    },
  },
  endingEggs: [
    '角色分配完成。系统已自动保存你的感情数据（并没有）。',
    '检测结束。建议立即找一部恋爱番对号入座。',
    '本报告仅供娱乐，系统对你在现实中做出的任何告白行为概不负责。',
    '你的恋爱剧情，似乎从一开始就写好了。',
  ],
}

// —— 八维指标定义（娱乐性算法） ——
export const LOVE_INDICATORS = [
  { key: 'lovePower', label: 'LOVE POWER', zh: '恋爱主动性' },
  { key: 'tsundereLevel', label: 'TSUNDERE LEVEL', zh: '傲娇浓度' },
  { key: 'emotionalDamage', label: 'EMOTIONAL DAMAGE', zh: '情绪内耗指数' },
  { key: 'socialBattery', label: 'SOCIAL BATTERY', zh: '社交电量' },
  { key: 'romanceAwareness', label: 'ROMANCE AWARENESS', zh: '暧昧识别能力' },
  { key: 'independence', label: 'INDEPENDENCE', zh: '独立指数' },
  { key: 'dramaLevel', label: 'DRAMA LEVEL', zh: '剧情复杂度' },
  { key: 'happyEndingRate', label: 'HAPPY ENDING RATE', zh: 'HE 倾向' },
]

function clamp(v) {
  return Math.max(2, Math.min(98, Math.round(v)))
}

export function computeLoveReport(quiz, answers) {
  const scores = {}
  for (const key of Object.keys(quiz.results)) scores[key] = 0
  answers.forEach((opt) => {
    if (!opt) return
    for (const [k, v] of Object.entries(opt.scores)) scores[k] = (scores[k] || 0) + v
  })

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1])
  const mainKey = sorted[0][0]
  const subKey = sorted.length > 1 ? sorted[1][0] : null

  const T = scores.tsun, G = scores.genki, K = scores.kuudere, D = scores.dull
  const Y = scores.yandere, B = scores.black, H = scores.heal, S = scores.solo

  const indicators = {
    lovePower: clamp(G * 2.5 + B * 1 + H * 0.6),
    tsundereLevel: clamp(T * 3 + 4),
    emotionalDamage: clamp(Y * 1.6 + T * 0.8 + D * 0.6),
    socialBattery: clamp(G * 2.6 + H * 1 - K * 0.5 + 28),
    romanceAwareness: clamp(100 - D * 2.6 + B * 0.5),
    independence: clamp(S * 3 + K * 0.5),
    dramaLevel: clamp(Y * 1.2 + B * 1.2 + D * 0.5 + T * 0.3),
    happyEndingRate: clamp(H * 1.5 + G * 1.3 + S * 0.9),
  }

  const ending = pickEnding(indicators, scores)

  return { mainKey, subKey, scores, indicators, ending }
}

const ENDINGS = {
  chaos: {
    code: 'ENDING 01',
    name: 'BEAUTIFUL CHAOS',
    zh: '混乱的三角关系',
    text: '「你本来只是想谈一场普通的恋爱，最后却发现自己已经拥有了完整的番剧季数。」',
  },
  friend: {
    code: 'ENDING 02',
    name: 'FOREVER FRIEND',
    zh: '永远差一步的青梅竹马',
    text: '「你们之间只差一句告白。可惜这句话已经在草稿箱里躺了三年。」',
  },
  solo: {
    code: 'ENDING 03',
    name: 'SOLO ROUTE',
    zh: '独立通关',
    text: '「恭喜，你成功绕开了所有恋爱支线，解锁了人生主线。」',
  },
  true: {
    code: 'ENDING 04',
    name: 'TRUE LOVE',
    zh: '双向奔赴',
    text: '「没有复杂的误会，没有故意的试探。你们只是很认真地选择了彼此。」',
  },
  bad: {
    code: 'ENDING 05',
    name: 'BAD END',
    zh: '未发送的消息',
    text: '「你打了一千字，删掉九百九十九字，最后只发送了一个晚安。」',
  },
  secret: {
    code: 'ENDING 06',
    name: 'SECRET ROUTE',
    zh: '隐藏角色线',
    text: '「系统检测到未知角色数据。你似乎并不属于任何既定剧情。」',
  },
}

function pickEnding(ind, scores) {
  const { lovePower, emotionalDamage, independence, dramaLevel, romanceAwareness } = ind
  if (emotionalDamage >= 70 && lovePower < 40) return 'bad'
  if (independence >= 70 && lovePower < 45) return 'solo'
  if (lovePower < 45 && scores.yandere + scores.heal > scores.genki + scores.solo) return 'friend'
  if (lovePower >= 60 && romanceAwareness >= 50) return 'true'
  if (dramaLevel >= 65 && scores.yandere + scores.black > 15) return 'chaos'
  return 'secret'
}

export function getEnding(key) {
  return ENDINGS[key] || ENDINGS.secret
}

// 指标搞怪评价（按区间）
export function indicatorComment(key, value) {
  const map = {
    lovePower: [
      [70, '主动得像在给自己写恋爱番剧本。'],
      [35, '偶尔会迈出一步，然后立刻退回来假装无事发生。'],
      [0, '等等，你是在等对方自己走过来吗？'],
    ],
    tsundereLevel: [
      [70, '你的嘴和你的心，隔着一整个行政部门的距离。'],
      [35, '偶尔嘴硬，但身体很诚实。'],
      [0, '你大概是会说「喜欢」的那类珍惜物种。'],
    ],
    emotionalDamage: [
      [70, '建议停止在凌晨三点分析一个五分钟前已经结束的对话。'],
      [35, '会内耗，但还能抢救一下。'],
      [0, '你的情绪缓存清理得很干净。'],
    ],
    socialBattery: [
      [70, '社交对你来说是充电，不是放电。'],
      [35, '电量够用，但见完人需要回血。'],
      [0, '你的社交模式是「低功耗待机」。'],
    ],
    romanceAwareness: [
      [70, '对方一皱眉你就能读出三百字内心戏。'],
      [35, '能看懂大部分暗示，偶尔漏接。'],
      [0, '对方已经把喜欢写在脸上了，你还在研究他为什么今天换了发型。'],
    ],
    independence: [
      [70, '恋爱是选项，不是必答题。'],
      [35, '在依赖和独立之间反复横跳。'],
      [0, '你很容易把对方纳入人生的主线。'],
    ],
    dramaLevel: [
      [70, '你的感情线已经够拍一整季番剧。'],
      [35, '有点波折，但不算狗血。'],
      [0, '你的恋爱剧情简单得像白开水。'],
    ],
    happyEndingRate: [
      [70, '你的结局大概率是双向奔赴。'],
      [35, 'HE 和 BE 五五开，看编剧心情。'],
      [0, '系统建议你出门前先确认这不是致郁番。'],
    ],
  }
  const list = map[key] || [[100, '数据不足，无法评价。']]
  for (const [th, text] of list) {
    if (value >= th) return text
  }
  return list[list.length - 1][1]
}

export function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}
