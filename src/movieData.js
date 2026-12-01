// LIFE IS A MOVIE —— 人生电影类型测试
// 十维加权计分：每题选项 主电影倾向 +2、次倾向 +1；第 15 题权重降低（各 +1）

export const movieQuiz = {
  id: 'movie',
  emoji: '🎬',
  movie: true,
  title: 'LIFE IS A MOVIE',
  description: '你的人生像哪部电影？',
  intro: {
    org: ['LIFE IS A MOVIE', 'INTERNATIONAL HUMAN FILM FESTIVAL'],
    title: '你的人生像哪部电影？',
    subtitle: '「每个人都是自己人生的主角，但不是每个人都拿到了好剧本。」',
    paragraphs: [
      '欢迎来到人生电影节。这里没有标准答案。',
      '你的选择将决定你的人生会被拍成一部怎样的电影。',
      '是充满浪漫与遗憾的法国文艺片？是笑着笑着突然沉默的黑色喜剧？是永远在寻找自我的公路电影？还是一部连导演都不知道下一幕会发生什么的实验电影？',
      '请入场。',
    ],
    facts: ['15 QUESTIONS', '10 FILM GENRES', 'ONE LIFE', '预计耗时 4～6 分钟'],
    button: '[ START SCREENING ]',
    buttonNote: '本测试不提供人生建议，只负责给你的人生乱贴电影标签。',
  },
  questions: [
    {
      text: '你独自走进一座陌生城市，接下来会？',
      options: [
        { text: '不看地图，随便走走，看看能遇到什么。', scores: { roadMovie: 2, newWave: 1 } },
        { text: '提前做好攻略，尽可能掌握整个城市。', scores: { blockbuster: 2, thriller: 1 } },
        { text: '找一家有故事感的咖啡馆，观察周围的人。', scores: { newWave: 2, existential: 1 } },
        { text: '去一些不太热门的地方，寻找奇怪而有趣的事物。', scores: { experimental: 2, surreal: 1 } },
        { text: '先找到一个明确目的地，然后开始行动。', scores: { blockbuster: 2, roadMovie: 1 } },
      ],
    },
    {
      text: '你突然发现自己拥有一天完全自由的时间。',
      options: [
        { text: '去做一件一直想做但没机会做的事情。', scores: { comingOfAge: 2, blockbuster: 1 } },
        { text: '和重要的人见面，认真聊聊天。', scores: { romance: 2, comingOfAge: 1 } },
        { text: '独自待着，阅读、听音乐、思考。', scores: { existential: 2, newWave: 1 } },
        { text: '什么都不计划，看看这一天会变成什么样。', scores: { newWave: 2, roadMovie: 1 } },
        { text: '完成一直拖延的目标，享受掌控生活的感觉。', scores: { blockbuster: 2, comingOfAge: 1 } },
      ],
    },
    {
      text: '你如何看待过去？',
      options: [
        { text: '过去是我成为现在自己的必要过程。', scores: { comingOfAge: 2, existential: 1 } },
        { text: '有些瞬间值得反复回味。', scores: { romance: 2, newWave: 1 } },
        { text: '过去无法改变，重要的是接下来怎么走。', scores: { roadMovie: 2, blockbuster: 1 } },
        { text: '我经常重新思考过去发生的事情。', scores: { thriller: 2, existential: 1 } },
        { text: '过去就像一部剪辑过的电影，真实与记忆已经混在一起。', scores: { surreal: 2, newWave: 1 } },
      ],
    },
    {
      text: '如果你的人生是一场电影，你最希望镜头停留在哪个瞬间？',
      options: [
        { text: '一群朋友在夏天的傍晚大笑。', scores: { comingOfAge: 2, romance: 1 } },
        { text: '某个深夜，两个人终于说出了心里话。', scores: { romance: 2, comingOfAge: 1 } },
        { text: '一个人站在陌生城市的街头。', scores: { roadMovie: 2, newWave: 1 } },
        { text: '完成一件几乎不可能完成的事情。', scores: { blockbuster: 2, comingOfAge: 1 } },
        { text: '什么都没有发生，只是阳光刚好落在房间里。', scores: { newWave: 2, existential: 1 } },
      ],
    },
    {
      text: '你最不能接受哪种人生状态？',
      options: [
        { text: '每天重复同样的事情，没有新鲜感。', scores: { roadMovie: 2, experimental: 1 } },
        { text: '身边没有可以真正理解自己的人。', scores: { romance: 2, existential: 1 } },
        { text: '失去自由，被别人规定应该如何生活。', scores: { newWave: 2, roadMovie: 1 } },
        { text: '一直努力，却不知道自己究竟在追求什么。', scores: { existential: 2, comingOfAge: 1 } },
        { text: '明明拥有很多，却始终无法感受到生活。', scores: { surreal: 2, existential: 1 } },
      ],
    },
    {
      text: '当你遇到一件完全无法理解的事情，你会？',
      options: [
        { text: '试着弄清楚事情的逻辑。', scores: { thriller: 2, blockbuster: 1 } },
        { text: '接受它的存在，不一定需要答案。', scores: { newWave: 2, existential: 1 } },
        { text: '从中寻找某种象征意义。', scores: { existential: 2, surreal: 1 } },
        { text: '把它当成一次有趣的经历。', scores: { darkComedy: 2, experimental: 1 } },
        { text: '反复回想，直到找到自己能够接受的解释。', scores: { thriller: 2, existential: 1 } },
      ],
    },
    {
      text: '你更愿意拥有哪种人生？',
      options: [
        { text: '充满冒险，永远有新东西等待发现。', scores: { roadMovie: 2, blockbuster: 1 } },
        { text: '有稳定的关系和温暖的日常。', scores: { romance: 2, comingOfAge: 1 } },
        { text: '可以自由选择自己的生活方式。', scores: { newWave: 2, roadMovie: 1 } },
        { text: '能够不断挑战自己，完成重要目标。', scores: { blockbuster: 2, thriller: 1 } },
        { text: '有足够的时间认识自己和这个世界。', scores: { existential: 2, comingOfAge: 1 } },
      ],
    },
    {
      text: '你和一个重要的人分别时，你更可能？',
      options: [
        { text: '直接表达不舍，希望未来还能见面。', scores: { romance: 2, comingOfAge: 1 } },
        { text: '假装轻松，之后才慢慢消化情绪。', scores: { darkComedy: 2, romance: 1 } },
        { text: '相信离别是人生的一部分。', scores: { newWave: 2, existential: 1 } },
        { text: '记住当时的环境、天气和对方说过的话。', scores: { romance: 2, newWave: 1 } },
        { text: '认真思考这段关系改变了自己什么。', scores: { existential: 2, comingOfAge: 1 } },
      ],
    },
    {
      text: '如果你的人生有一位旁白，他最可能说？',
      options: [
        { text: '「他从来没有真正按照计划生活过。」', scores: { roadMovie: 2, newWave: 1 } },
        { text: '「她一直在寻找某种无法被准确描述的东西。」', scores: { existential: 2, surreal: 1 } },
        { text: '「一切看起来都很平静，直到某一天。」', scores: { thriller: 2, darkComedy: 1 } },
        { text: '「这是一个关于选择的故事。」', scores: { comingOfAge: 2, blockbuster: 1 } },
        { text: '「没有人知道接下来会发生什么。」', scores: { experimental: 2, surreal: 1 } },
      ],
    },
    {
      text: '你发现自己正在经历一段不太顺利的时期。',
      options: [
        { text: '想办法解决问题，尽快让生活重新运转。', scores: { blockbuster: 2, thriller: 1 } },
        { text: '允许自己暂时停下来，不急着改变。', scores: { newWave: 2, existential: 1 } },
        { text: '试图理解这段经历对自己的意义。', scores: { existential: 2, comingOfAge: 1 } },
        { text: '通过旅行、电影、音乐等方式寻找新的感受。', scores: { roadMovie: 2, romance: 1 } },
        { text: '用幽默的方式面对，毕竟事情已经发生了。', scores: { darkComedy: 2, experimental: 1 } },
      ],
    },
    {
      text: '你最容易被什么样的电影打动？',
      options: [
        { text: '人物在困境中逐渐成长。', scores: { comingOfAge: 2, blockbuster: 1 } },
        { text: '两个人之间细腻而复杂的感情。', scores: { romance: 2, newWave: 1 } },
        { text: '对现实和人性进行深入探索。', scores: { existential: 2, thriller: 1 } },
        { text: '完全出乎意料、充满想象力的故事。', scores: { surreal: 2, experimental: 1 } },
        { text: '有强烈目标、冲突和情绪爆发的故事。', scores: { blockbuster: 2, darkComedy: 1 } },
      ],
    },
    {
      text: '如果你可以删除人生中的一个东西，你会选择？',
      options: [
        { text: '对过去无法挽回的遗憾。', scores: { comingOfAge: 2, romance: 1 } },
        { text: '对未来过度担忧的习惯。', scores: { existential: 2, newWave: 1 } },
        { text: '别人强加给自己的期待。', scores: { newWave: 2, roadMovie: 1 } },
        { text: '生活中那些毫无意义的重复。', scores: { experimental: 2, darkComedy: 1 } },
        { text: '无法向重要的人表达的情绪。', scores: { romance: 2, thriller: 1 } },
      ],
    },
    {
      text: '你认为一个好故事最重要的是什么？',
      options: [
        { text: '主角必须有所成长。', scores: { comingOfAge: 2, blockbuster: 1 } },
        { text: '人物之间真实而复杂的关系。', scores: { romance: 2, newWave: 1 } },
        { text: '它提出了值得思考的问题。', scores: { existential: 2, thriller: 1 } },
        { text: '它可以完全打破现实逻辑。', scores: { surreal: 2, experimental: 1 } },
        { text: '它必须足够精彩，让人无法移开视线。', scores: { blockbuster: 2, thriller: 1 } },
      ],
    },
    {
      text: '如果有人拍摄你的日常生活，你觉得观众最可能看到什么？',
      options: [
        { text: '一个普通人不断尝试让生活变得有趣。', scores: { darkComedy: 2, comingOfAge: 1 } },
        { text: '一个人复杂而丰富的内心活动。', scores: { thriller: 2, existential: 1 } },
        { text: '一些看似毫无关联，却很有意思的日常片段。', scores: { experimental: 2, surreal: 1 } },
        { text: '一个人与现实世界之间不断发生的冲突。', scores: { blockbuster: 2, darkComedy: 1 } },
        { text: '一部节奏缓慢，却有很多细节值得回味的电影。', scores: { newWave: 2, existential: 1 } },
      ],
    },
    {
      text: '电影即将结束，你希望最后一个镜头是什么？',
      options: [
        { text: '你走向一个从未去过的地方。', scores: { roadMovie: 1 } },
        { text: '你和重要的人坐在一起，什么也没说。', scores: { romance: 1 } },
        { text: '你完成了某件一直以来想做的事情。', scores: { comingOfAge: 1 } },
        { text: '镜头停留在一个普通的日常瞬间，随后黑屏。', scores: { newWave: 1 } },
        { text: '镜头突然切换，观众发现故事其实才刚刚开始。', scores: { experimental: 1 } },
        { text: '没有结局，画面一直延伸到远方。', scores: { surreal: 1 } },
      ],
    },
  ],
  results: {
    newWave: {
      code: 'NEW WAVE',
      name: '法国新浪潮式文艺片',
      title: '生活没有剧本，镜头永远在路上。',
      films: ['《四百击》', '《精疲力尽》', '《祖与占》'],
      desc: '你的人生不一定发生了多少惊天动地的事情，但你似乎总能从普通生活里发现一些值得思考的东西。你重视自由、体验和个人感受，不喜欢被固定的叙事框架束缚。',
      features: ['长镜头。', '大量留白。', '意识流对话。', '突然出现的第四面墙。', '结尾没有明确答案。'],
      line: '「我不知道要去哪里，但我想先离开这里。」',
      synopsis: '一部关于一个不愿被定义的人，在城市的街头巷尾游走、观察、思考的电影。',
      keywords: '自由 · 观察 · 留白 · 出走',
      conflict: '渴望自由，却偶尔害怕真正的无依无靠。',
      ending: '镜头停在一条没有尽头的街道上，你继续往前走，故事没有结局。',
      color: '#8a9b6e',
    },
    darkComedy: {
      code: 'DARK COMEDY',
      name: '黑色喜剧',
      title: '生活给你一拳，你决定给它配上罐头笑声。',
      films: ['《搏击俱乐部》', '《天才一族》', '《冰血暴》'],
      desc: '你拥有一种将荒谬现实转化为幽默素材的能力。你可能并不觉得生活有多么容易，但你总能找到一些奇怪的角度理解发生的一切。',
      features: ['荒诞情节。', '黑色幽默。', '意料之外的转折。', '笑点与痛点同时出现。'],
      line: '「事情已经够糟了，不如先笑一下。」',
      synopsis: '一部用荒诞和笑声包裹生活痛感的电影，主角擅长在最糟的时刻讲出最好笑的话。',
      keywords: '荒诞 · 幽默 · 反差 · 自嘲',
      conflict: '笑得越轻松，心里那根弦绷得越紧。',
      ending: '片尾字幕滚完，镜头切回你一个人坐在空房间，轻轻叹了口气。',
      color: '#b06a3b',
    },
    comingOfAge: {
      code: 'COMING OF AGE',
      name: '青春成长电影',
      title: '你的人生正在经历一个漫长的夏天。',
      films: ['《伯德小姐》', '《阳光小美女》', '《少年时代》'],
      desc: '你的人生似乎总处于某种过渡状态。你在认识自己、认识世界，也在逐渐理解成长意味着什么。你可能会怀念过去，也会对未来抱有期待。',
      features: ['夏日。', '校园。', '朋友。', '离别。', '未完成的梦想。', '成长过程中无法避免的尴尬。'],
      line: '「我还没有准备好长大，但时间好像没有在等我。」',
      synopsis: '一部关于漫长夏天的成长电影，主角在告别与重逢之间，慢慢成为自己。',
      keywords: '成长 · 夏天 · 朋友 · 告别',
      conflict: '想快点长大，又舍不得现在。',
      ending: '你回头看了一眼来时的路，然后继续向前，阳光正好。',
      color: '#d9a441',
    },
    existential: {
      code: 'EXISTENTIALISM',
      name: '存在主义电影',
      title: '别人忙着生活，你忙着思考生活为什么存在。',
      films: ['《银翼杀手》', '《广岛之恋》', '《第七封印》'],
      desc: '你对事物的表面解释不太满足。你经常思考意义、自由、选择、时间以及人与世界的关系。有时候，你甚至会对一些看似简单的问题产生非常复杂的思考。',
      features: ['大量独白。', '存在主义困境。', '象征性画面。', '对时间和死亡的凝视。', '开放式结局。'],
      line: '「如果一切都没有意义，那么选择本身是否就是意义？」',
      synopsis: '一部用大量独白和凝视，追问意义、自由与时间的电影。',
      keywords: '意义 · 自由 · 时间 · 凝视',
      conflict: '想找到确定的答案，却更相信问题本身没有答案。',
      ending: '画面停在你的侧脸，旁白说：也许，选择继续生活，就已经是答案。',
      color: '#5a6b7a',
    },
    romance: {
      code: 'ROMANCE',
      name: '浪漫主义爱情电影',
      title: '你不是生活在现实里，你生活在某种爱情电影的配乐中。',
      films: ['《爱在黎明破晓前》', '《花样年华》', '《重庆森林》'],
      desc: '你重视情感体验，也容易被细节打动。你可能会记住一场雨、一句话、一首歌，以及某个普通得不能再普通的瞬间。你对人与人之间的联系有着独特的想象。',
      features: ['城市夜景。', '雨天。', '深夜对话。', '错过与重逢。', '没有说出口的感情。'],
      line: '「我们没有在一起，但那段时间确实存在过。」',
      synopsis: '一部关于错过、心动和没说出口的话的电影，配乐比台词更会说话。',
      keywords: '心动 · 错过 · 细节 · 氛围',
      conflict: '渴望靠近，又怕太近之后失去。',
      ending: '雨停的时候，你们各自转身，谁也没有回头。',
      color: '#b5445a',
    },
    surreal: {
      code: 'SURREALISM',
      name: '超现实主义电影',
      title: '你的生活不需要逻辑，逻辑需要向你申请入场。',
      films: ['《穆赫兰道》', '《橡皮头》', '《去年在马里昂巴德》'],
      desc: '你拥有丰富的想象力，容易对现实进行非常规解读。你不太喜欢一切都被解释清楚。有时你甚至觉得，梦境、记忆和现实之间的界限并没有那么重要。',
      features: ['梦境。', '非线性叙事。', '奇异符号。', '时空错乱。', '无法解释的场景。'],
      line: '「我记得这里发生过什么，但我不记得究竟是什么。」',
      synopsis: '一部无法用逻辑概括的电影，梦境和现实在画面里来回流动。',
      keywords: '梦境 · 符号 · 非逻辑 · 想象',
      conflict: '活在自己的世界里，又渴望被现实世界理解。',
      ending: '最后一个镜头里，你发现自己在做梦，而梦里的人正看着你。',
      color: '#7a5aa0',
    },
    roadMovie: {
      code: 'ROAD MOVIE',
      name: '公路电影',
      title: '人生没有导航，你决定先把车开出去。',
      films: ['《末路狂花》', '《摩托日记》', '《荒野生存》'],
      desc: '你重视体验，渴望自由，也不喜欢生活被过度规划。你可能并不知道自己最终想去哪里，但你愿意通过经历寻找答案。',
      features: ['公路。', '陌生城市。', '旅途中的偶遇。', '自我探索。', '不确定的终点。'],
      line: '「目的地不重要，至少现在我还在路上。」',
      synopsis: '一部关于出发的电影，主角不知道终点在哪，但已经把车开了出去。',
      keywords: '自由 · 出发 · 探索 · 在路上',
      conflict: '享受漂泊，却也偶尔渴望一个能停下来的地方。',
      ending: '后视镜里的路越来越远，你踩下油门，向着未知前进。',
      color: '#4a8a7a',
    },
    thriller: {
      code: 'PSYCHOLOGICAL THRILLER',
      name: '心理惊悚片',
      title: '表面风平浪静，脑内已经完成三季悬疑剧。',
      films: ['《穆赫兰道》', '《黑天鹅》', '《禁闭岛》'],
      desc: '你拥有非常活跃的观察和分析系统。你容易注意到细节，也会反复思考某些事情背后的原因。有时你可能会过度分析，让原本简单的事情变得复杂。',
      features: ['叙事反转。', '不可靠叙述者。', '细节伏笔。', '心理博弈。', '观众需要二刷。'],
      line: '「你确定你看到的，就是事情真正发生的样子吗？」',
      synopsis: '一部表面平静、内里暗流涌动的电影，细节里藏着层层伏笔。',
      keywords: '观察 · 分析 · 反转 · 伏笔',
      conflict: '看得太清楚，反而让简单的事变得复杂。',
      ending: '最后一个镜头里，一个不起眼的细节突然放大——原来故事还有另一层。',
      color: '#3f5b78',
    },
    blockbuster: {
      code: 'BLOCKBUSTER',
      name: '史诗级商业大片',
      title: '如果人生没有高潮，那就自己创造高潮。',
      films: ['《星际穿越》', '《疯狂的麦克斯：狂暴之路》', '《盗梦空间》'],
      desc: '你倾向于采取行动，而不是一直停留在思考阶段。你有目标感，也希望自己的生活具有一定的成就感和戏剧性。你可能不太满足于平淡无奇的人生。',
      features: ['大场面。', '强烈冲突。', '重要抉择。', '高潮配乐。', '最终战。'],
      line: '「如果没有奇迹，那就自己制造一个。」',
      synopsis: '一部节奏紧凑、高潮迭起的电影，主角总在关键时刻做出重要抉择。',
      keywords: '行动 · 目标 · 高潮 · 抉择',
      conflict: '追求精彩，却害怕平淡日子里的真实。',
      ending: '大场面过后，你站在舞台中央，音乐响起，灯光亮起。',
      color: '#c25a2e',
    },
    experimental: {
      code: 'EXPERIMENTAL',
      name: '实验电影',
      title: '没有人知道你的人生在拍什么，包括你自己。',
      films: ['《圣山》', '《持摄影机的人》', '《内陆帝国》'],
      desc: '你不太容易被常规的生活叙事定义。你可能有一些非常独特的兴趣、想法和行为模式。你不一定追求主流意义上的成功，也不一定需要别人理解自己的选择。',
      features: ['非线性叙事。', '突然中断。', '长时间静止画面。', '无明确主题。', '导演拒绝解释。'],
      line: '「如果你看不懂，说明这部电影已经成功了一半。」',
      synopsis: '一部拒绝解释的电影，非线性、突然中断，观众需要自己寻找意义。',
      keywords: '独特 · 非传统 · 开放 · 自我',
      conflict: '坚持做自己，又偶尔困惑自己究竟是谁。',
      ending: '画面突然黑屏，几秒后，字幕只出现一行字：导演拒绝解释。',
      color: '#6e6e6e',
    },
  },
  directors: {
    wong: { name: '王家卫式', desc: '细腻、暧昧、擅长捕捉情绪。' },
    anderson: { name: '韦斯·安德森式', desc: '秩序感、对称、古怪而精致。' },
    lynch: { name: '大卫·林奇式', desc: '梦境、隐喻、神秘。' },
    linklater: { name: '理查德·林克莱特式', desc: '日常、时间、对话。' },
    bong: { name: '奉俊昊式', desc: '社会观察、黑色幽默、类型融合。' },
  },
  directorMap: {
    newWave: 'wong',
    darkComedy: 'bong',
    comingOfAge: 'anderson',
    existential: 'lynch',
    romance: 'wong',
    surreal: 'lynch',
    roadMovie: 'linklater',
    thriller: 'lynch',
    blockbuster: 'bong',
    experimental: 'lynch',
  },
  endings: {
    unfinished: { code: 'ENDING 01', name: '未完待续', text: '你的电影没有真正的结尾。「你似乎一直在等待某个时刻，但也许故事并不需要一个明确的终点。」' },
    audienceLeft: { code: 'ENDING 02', name: '观众离场', text: '影片结束后，观众没有立即鼓掌。「不是因为电影不好，而是他们需要一点时间理解刚才发生了什么。」' },
    directorsCut: { code: 'ENDING 03', name: '导演剪辑版', text: '「你的人生存在大量未公开的隐藏镜头。即使是你本人，也没有看过完整版本。」' },
    oscarSnub: { code: 'ENDING 04', name: '奥斯卡遗珠', text: '「你的人生可能并不符合主流审美，但它拥有一些无法被替代的瞬间。」' },
    midnight: { code: 'ENDING 05', name: '午夜场特别放映', text: '「这部电影不适合所有人，但总有人会在某个深夜爱上它。」' },
    boxOffice: { code: 'ENDING 06', name: '票房奇迹', text: '「原本没有人看好这部电影，结果它意外地成为了年度最佳。」' },
  },
}

export function computeMovieReport(quiz, answers) {
  const scores = {}
  for (const key of Object.keys(quiz.results)) scores[key] = 0
  answers.forEach((opt) => {
    if (!opt) return
    for (const [k, v] of Object.entries(opt.scores)) scores[k] = (scores[k] || 0) + v
  })

  // 期望基准归一化：以「随机选择的期望分」为 50 分基准，消除映射机会不均
  const expected = {}
  for (const k of Object.keys(quiz.results)) {
    let s = 0
    quiz.questions.forEach((q) => {
      s += q.options.reduce((a, o) => a + (o.scores[k] || 0), 0) / q.options.length
    })
    expected[k] = s
  }
  const normalized = {}
  for (const k of Object.keys(scores)) {
    normalized[k] = Math.max(2, Math.min(98, Math.round(50 + (scores[k] - expected[k]) * 4)))
  }

  const sorted = Object.entries(normalized).sort((a, b) => b[1] - a[1])
  const mainKey = sorted[0][0]
  const subKey = sorted.length > 1 ? sorted[1][0] : null

  const directorKey = quiz.directorMap[mainKey] || 'linklater'
  const endingKey = pickEnding(normalized)

  return { mainKey, subKey, scores: normalized, directorKey, endingKey }
}

function pickEnding(d) {
  if (d.blockbuster + d.comingOfAge > d.newWave + d.experimental + 10) return 'boxOffice'
  if (d.surreal + d.darkComedy > d.romance + d.comingOfAge + 5) return 'midnight'
  if (d.surreal + d.experimental > 115) return 'audienceLeft'
  if (d.thriller + d.existential > 115) return 'directorsCut'
  if (d.newWave + d.roadMovie > 115) return 'unfinished'
  return 'oscarSnub'
}

export function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}
