// 趣味测试题库：每个测试 = 题目（每题选项带 scores）+ 结果（key → 文案/数据）
// computeResult：累加各选项 scores，返回最高分（主属性）+ 次高分（副属性）

const animalQuiz = {
  id: 'animal',
  emoji: '🐾',
  title: '测测你其实是哪种小动物',
  description: '6 道题，看看你内心住着谁 🐾',
  questions: [
    {
      text: '周末早上自然醒，你第一件事是？',
      options: [
        { text: '拿起手机刷消息，看看谁找我了', scores: { fox: 1 } },
        { text: '继续躺着，再眯五分钟', scores: { bear: 1 } },
        { text: '在脑子里过一遍今天要干的事', scores: { owl: 1 } },
        { text: '一个鲤鱼打挺，找点好吃的', scores: { rabbit: 1 } },
      ],
    },
    {
      text: '群里有人发了个大瓜，你会？',
      options: [
        { text: '火速围观，顺手转给好朋友', scores: { fox: 1 } },
        { text: '潜水吃瓜，绝不表态', scores: { bear: 1 } },
        { text: '先求证真假，再决定信不信', scores: { owl: 1 } },
        { text: '拉着朋友疯狂吐槽', scores: { rabbit: 1 } },
      ],
    },
    {
      text: 'deadline 就在明天，你的状态是？',
      options: [
        { text: '边聊边赶，最后总能奇迹般搞定', scores: { fox: 1 } },
        { text: '慌一秒，然后决定先睡再说', scores: { bear: 1 } },
        { text: '列计划，按步骤稳稳推进', scores: { owl: 1 } },
        { text: '焦虑到爆炸，但效率反而翻倍', scores: { rabbit: 1 } },
      ],
    },
    {
      text: '朋友突然约你聚会，你的反应？',
      options: [
        { text: '立马答应，到场就是气氛担当', scores: { fox: 1 } },
        { text: '看情况，能宅就宅', scores: { bear: 1 } },
        { text: '先问清楚有谁、去哪，再决定', scores: { owl: 1 } },
        { text: '超开心，马上开始挑衣服', scores: { rabbit: 1 } },
      ],
    },
    {
      text: '遇到搞不懂的问题，你会？',
      options: [
        { text: '问别人，聊着聊着就通了', scores: { fox: 1 } },
        { text: '先放着，船到桥头自然直', scores: { bear: 1 } },
        { text: '自己查资料，刨根问底', scores: { owl: 1 } },
        { text: '各种角度试，试到会为止', scores: { rabbit: 1 } },
      ],
    },
    {
      text: '下面哪种情况最让你难受？',
      options: [
        { text: '无聊，没人和我聊天', scores: { fox: 1 } },
        { text: '太忙，事情堆成山', scores: { bear: 1 } },
        { text: '混乱，毫无条理', scores: { owl: 1 } },
        { text: '冷漠，感受不到温度', scores: { rabbit: 1 } },
      ],
    },
  ],
  results: {
    fox: {
      emoji: '🦊',
      title: '狐狸型',
      desc: '社交小太阳，热场担当，消息秒回、朋友一堆。天生会来事儿，走到哪都自带气氛。弱点：容易三分钟热度。',
      color: '#f97316',
    },
    bear: {
      emoji: '🐻',
      title: '熊型',
      desc: '佛系本佛，情绪稳如老狗，天塌下来先睡一觉。不争不抢，舒服最重要。弱点：拖延症晚期患者。',
      color: '#a16207',
    },
    owl: {
      emoji: '🦉',
      title: '猫头鹰型',
      desc: '理性脑，爱规划、爱复盘，遇事先求证再下结论。靠谱担当，交给你的东西让人放心。弱点：偶尔显得有点冷。',
      color: '#0ea5e9',
    },
    rabbit: {
      emoji: '🐰',
      title: '兔子型',
      desc: '元气满满，敏感细腻，共情力拉满，总能第一时间发现别人的情绪。弱点：容易内耗，想太多。',
      color: '#ec4899',
    },
  },
}

const moeQuiz = {
  id: 'moe',
  emoji: '⚠',
  report: true,
  title: '二次元萌属性异常鉴定',
  description: '你的精神内核是哪种二次元萌属性？',
  intro: {
    org: ['NERV 非官方附属机构', '二次元精神研究所 · 人格异常鉴定部门'],
    title: '你的精神内核是哪种二次元萌属性？',
    subtitle: '「我们已经研究了你 0.003 秒，初步判断你不太像个普通人。」',
    paragraphs: [
      '据不完全统计，每个人的精神内核中都潜伏着至少一种二次元萌属性。',
      '有人嘴上说着滚，实际上已经帮你写好了三千字攻略。',
      '有人看起来冷若冰霜，实际上连便利店店员说了一句谢谢都会在回家路上反复回味。',
      '还有人……我们暂时无法理解。',
      '请完成以下测试，让我们确定你的精神状态。',
    ],
    facts: [
      '12 道灵魂拷问题',
      '预计耗时 3 分钟',
      '8 种已知异常萌属性',
      '测试结果不具备任何医学参考价值（但你最好看看）',
    ],
    button: '开始接受精神鉴定',
    buttonNote: '点击即表示自愿将你的精神内核交由二次元研究所进行不负责任的分析。',
  },
  questions: [
    {
      text: '你的朋友突然给你发了一条「在吗」',
      options: [
        { text: '秒回：在！怎么了！需要我帮忙吗！', scores: { genki: 1 } },
        { text: '先看一眼，思考对方是不是准备发布什么任务', scores: { intel: 1 } },
        { text: '回一个「？」并等待对方主动交代', scores: { cool: 1 } },
        { text: '脑内已经演完了对方向自己借钱、表白、求救的连续剧', scores: { chuuni: 1 } },
        { text: '嘴上说「有事快说」，其实已经秒回并开始担心', scores: { tsundere: 1 } },
        { text: '感觉对方有心事，先问一句「你还好吗」', scores: { heal: 1 } },
      ],
    },
    {
      text: '如果你喜欢的人突然夸你可爱，你会？',
      options: [
        { text: '谁、谁允许你这么说的？！', scores: { tsundere: 1 } },
        { text: '谢谢！你也超可爱！', scores: { genki: 1 } },
        { text: '有点不好意思，但心里暖暖的', scores: { heal: 1 } },
        { text: '分析对方这句话背后的目的', scores: { dark: 1 } },
        { text: '啊？我哪里可爱？（一脸茫然）', scores: { natural: 1 } },
        { text: '回家后躺在床上把这句话循环播放 47 次', scores: { chuuni: 1 } },
      ],
    },
    {
      text: '你发现自己穿越进了动漫世界，第一件事是？',
      options: [
        { text: '太好了！我要开始冒险了！', scores: { genki: 1 } },
        { text: '先确认有没有认识的人在这里', scores: { heal: 1 } },
        { text: '找个安全的地方，观察这个世界的规则', scores: { cool: 1 } },
        { text: '研究这个世界的权力结构，找机会上位', scores: { dark: 1 } },
        { text: '好奇地东张西望，差点撞上柱子', scores: { natural: 1 } },
        { text: '研究穿越机制，争取找到回去的方法', scores: { intel: 1 } },
      ],
    },
    {
      text: '你最无法忍受哪种事情？',
      options: [
        { text: '有话为什么不能直接说！', scores: { tsundere: 1 } },
        { text: '为什么总有人不愿意理解别人的感受！', scores: { heal: 1 } },
        { text: '吵吵闹闹没完没了', scores: { cool: 1 } },
        { text: '被人当成傻子利用', scores: { dark: 1 } },
        { text: '没有逻辑、没有证据、没有基本推理的发言！', scores: { intel: 1 } },
        { text: '世界为什么不能按照我的脑内设定运行！', scores: { chuuni: 1 } },
      ],
    },
    {
      text: '如果你是动漫中的反派，你会是什么类型？',
      options: [
        { text: '看起来是反派，实际上是气氛组组长', scores: { genki: 1 } },
        { text: '不想伤害任何人，但还是被迫站到了对立面', scores: { heal: 1 } },
        { text: '沉默寡言，但实力深不可测', scores: { cool: 1 } },
        { text: '一切都在计划之中，你们只是还没发现', scores: { dark: 1 } },
        { text: '其实根本没搞清楚自己为什么被当成反派', scores: { natural: 1 } },
        { text: '因为一些复杂的理念分歧而行动', scores: { intel: 1 } },
      ],
    },
    {
      text: '晚上 2 点，你突然想起三年前的一件尴尬往事',
      options: [
        { text: '啊啊啊啊啊啊为什么又想起来了！', scores: { tsundere: 1 } },
        { text: '笑一下，然后继续睡觉', scores: { genki: 1 } },
        { text: '摸摸自己的头，告诉自己没关系', scores: { heal: 1 } },
        { text: '啊？有这回事吗？想不起来了', scores: { natural: 1 } },
        { text: '研究人类记忆机制，试图删除这段数据', scores: { intel: 1 } },
        { text: '给这段回忆配上悲伤 BGM，开始人生走马灯', scores: { chuuni: 1 } },
      ],
    },
    {
      text: '你最希望自己拥有哪种超能力？',
      options: [
        { text: '永远精力充沛', scores: { genki: 1 } },
        { text: '治愈别人的痛苦', scores: { heal: 1 } },
        { text: '隐身，谁也别来烦我', scores: { cool: 1 } },
        { text: '和动物说话', scores: { natural: 1 } },
        { text: '绝对理性，永远不会犯错', scores: { intel: 1 } },
        { text: '操纵概率，让所有事情都按照自己的剧本发展', scores: { chuuni: 1 } },
      ],
    },
    {
      text: '如果你在动漫里有一句经典台词，会是什么？',
      options: [
        { text: '「笨蛋！我才不是为了你！」', scores: { tsundere: 1 } },
        { text: '「……」（沉默）', scores: { cool: 1 } },
        { text: '「一切都在我的计算之中。」', scores: { dark: 1 } },
        { text: '「诶？现在是什么情况？」', scores: { natural: 1 } },
        { text: '「根据现有信息，这个结论是唯一的。」', scores: { intel: 1 } },
        { text: '「凡人啊，见证真正的奇迹吧！」', scores: { chuuni: 1 } },
      ],
    },
    {
      text: '当你一个人待着时，你通常在？',
      options: [
        { text: '回忆某些人说过的话（越想越气，越想越在意）', scores: { tsundere: 1 } },
        { text: '找事情做，根本闲不下来', scores: { genki: 1 } },
        { text: '看书、看动漫、听音乐，享受安静', scores: { heal: 1 } },
        { text: '什么都不做，发呆就是最好的休息', scores: { cool: 1 } },
        { text: '复盘今天的对话，推演接下来的局面', scores: { dark: 1 } },
        { text: '在脑海里构建一个比现实精彩得多的世界', scores: { chuuni: 1 } },
      ],
    },
    {
      text: '你在群聊里最可能是什么状态？',
      options: [
        { text: '平时潜水，一旦出现感兴趣的话题突然发言', scores: { tsundere: 1 } },
        { text: '气氛发动机，负责让群聊活过来', scores: { genki: 1 } },
        { text: '观察所有人发言，但不一定参与', scores: { dark: 1 } },
        { text: '偶尔发出一句让所有人沉默三秒的东西', scores: { natural: 1 } },
        { text: '只在有人问正经问题时出现，给出精准答案', scores: { intel: 1 } },
        { text: '深夜突然发一段让人看不懂的中二宣言', scores: { chuuni: 1 } },
      ],
    },
    {
      text: '如果有人说你很奇怪，你会？',
      options: [
        { text: '是吗？但我觉得这样挺好的', scores: { heal: 1 } },
        { text: '哦（内心毫无波澜）', scores: { cool: 1 } },
        { text: '笑着反问：哪里奇怪？', scores: { dark: 1 } },
        { text: '诶？我哪里奇怪了？（真心不解）', scores: { natural: 1 } },
        { text: '请给出具体定义和判断依据', scores: { intel: 1 } },
        { text: '终于有人发现我的真实身份了', scores: { chuuni: 1 } },
      ],
    },
    {
      text: '你觉得自己最像哪种动漫角色？',
      options: [
        { text: '嘴硬但关键时刻绝不会离开的傲娇角色', scores: { tsundere: 1 } },
        { text: '永远冲在最前面的热血主角', scores: { genki: 1 } },
        { text: '看似普通却能治愈所有人的温柔角色', scores: { heal: 1 } },
        { text: '出场自带 BGM、沉默寡言的神秘角色', scores: { cool: 1 } },
        { text: '笑着说出恐怖台词的幕后黑手', scores: { dark: 1 } },
        { text: '每天都在发生奇怪事情的天然呆角色', scores: { natural: 1 } },
        { text: '永远在思考世界本质的天才角色', scores: { intel: 1 } },
        { text: '觉得自己肩负拯救世界使命的中二角色', scores: { chuuni: 1 } },
      ],
    },
  ],
  results: {
    tsundere: {
      code: 'TSUN-001',
      name: '傲娇系',
      fullName: '嘴硬程度超标型',
      color: '#ff6b6b',
      danger: '可爱型异常',
      desc: '你的嘴和你的心似乎不属于同一个行政部门。',
      symptoms: [
        '嘴上：谁管你啊。',
        '行为：凌晨三点还在帮对方找资料。',
        '内心：他为什么还不来找我？',
        '被夸奖时会出现短暂系统故障。',
        '表达关心的方式通常是攻击。',
      ],
      characters: [
        { name: '逢坂大河', work: '《龙与虎》' },
        { name: '牧濑红莉栖', work: '《命运石之门》' },
        { name: '惣流·明日香·兰格雷', work: '《新世纪福音战士》' },
      ],
      title: '人类语言表达系统受损患者',
      metrics: [
        { label: '傲娇浓度', value: 95 },
        { label: '嘴硬指数', value: 98 },
        { label: '心软指数', value: 87 },
        { label: '情绪表达效率', value: 12 },
      ],
      generic: { anime: 88, contrast: 96, chuuni: 55, social: 48, moe: 92 },
      conclusion:
        '该个体存在严重的口是心非现象。当其表示「我才不在乎」时，建议研究人员不要立即离开，因为该个体可能正在等待进一步沟通。当其表示「随便你」时，请谨慎判断，这可能是一次高风险心理博弈。综合判断：嘴上拒绝，行动上配合，内心正在进行长达 72 小时的情绪复盘。',
      treatment: '多夸奖，少拆穿，必要时投喂甜食。',
    },
    genki: {
      code: 'GEN-002',
      name: '元气系',
      fullName: '人形充电宝型',
      color: '#ffa502',
      danger: '高能型异常',
      desc: '你不是在生活，你是在给整个世界提供情绪价值。',
      symptoms: [
        '精力像是从某个神秘服务器无限续费。',
        '计划永远比时间多。',
        '三分钟前还在 emo，三分钟后开始研究新爱好。',
        '容易冲动消费快乐。',
        '遇到困难的第一反应是：冲！',
      ],
      characters: [
        { name: '漩涡鸣人', work: '《火影忍者》' },
        { name: '蒙奇·D·路飞', work: '《海贼王》' },
        { name: '平泽唯', work: '《轻音少女》' },
      ],
      title: '永动机成精了',
      metrics: [
        { label: '能量值', value: 99 },
        { label: '行动力', value: 95 },
        { label: '冷静度', value: 20 },
        { label: '电量续航', value: 100 },
      ],
      generic: { anime: 72, contrast: 25, chuuni: 62, social: 95, moe: 85 },
      conclusion:
        '该个体的情绪能量输出长期处于超标状态，疑似内置了永不关机的热情模块。建议研究人员确认其情绪价值是否来自可再生能源。需注意：当其突然安静时，不是出现故障，而是正在为下一次爆发蓄能。综合判断：行动力溢出，续航焦虑为零。',
      treatment: '无需治疗。若强行干预可能引发反噬，建议身边人备好耳塞。',
    },
    heal: {
      code: 'HEAL-003',
      name: '治愈系',
      fullName: '人间情绪垃圾桶型',
      color: '#2ed573',
      danger: '治愈型异常',
      desc: '你可能不是心理咨询师，但朋友们已经默认你有这个编制。',
      symptoms: [
        '能从一句「没事」中听出三百种情绪。',
        '别人难过，你比当事人还想解决问题。',
        '经常忘记自己也需要被照顾。',
        '对小动物和弱小生物没有抵抗力。',
        '看似柔软，实际上有自己的底线。',
      ],
      characters: [
        { name: '本田透', work: '《水果篮子》' },
        { name: '夏目贵志', work: '《夏目友人帐》' },
        { name: '宫水三叶', work: '《你的名字。》' },
      ],
      title: '人形情绪创可贴',
      metrics: [
        { label: '共情力', value: 96 },
        { label: '温柔度', value: 93 },
        { label: '拒绝能力', value: 15 },
        { label: '自我关怀', value: 28 },
      ],
      generic: { anime: 60, contrast: 35, chuuni: 40, social: 70, moe: 80 },
      conclusion:
        '该个体的共情系统过于发达，已形成被动接收他人情绪的自动化机制。问题在于：它能治愈所有人，却经常忘记自己也是需要被治愈的那一个。综合判断：温柔是天赋，也是软肋。',
      treatment: '建议定期把自己也列入「需要照顾的人」名单，并练习说「不」。',
    },
    cool: {
      code: 'COOL-004',
      name: '冷感系',
      fullName: '低功耗运行型',
      color: '#70a1ff',
      danger: '节能型异常',
      desc: '你的情绪表达似乎还停留在 Windows 98 时代。',
      symptoms: [
        '能用一个字解决的事情绝不说两个字。',
        '表面上：哦。',
        '实际上：已经思考了整整三天。',
        '对大部分社交活动兴趣有限。',
        '熟人面前偶尔会出现未公开的隐藏版本。',
      ],
      characters: [
        { name: '绫波丽', work: '《新世纪福音战士》' },
        { name: '长门有希', work: '《凉宫春日的忧郁》' },
        { name: '雪之下雪乃', work: '《我的青春恋爱物语果然有问题》' },
      ],
      title: '人类社交协议兼容性较低',
      metrics: [
        { label: '表情管理', value: 99 },
        { label: '话量', value: 5 },
        { label: '内心戏', value: 88 },
        { label: '体温感', value: 30 },
      ],
      generic: { anime: 78, contrast: 55, chuuni: 50, social: 20, moe: 75 },
      conclusion:
        '该个体的情绪表达模块疑似处于省电模式，输出内容高度精简，但后台进程异常活跃。表面的「哦」背后，可能是一篇长达三千字的内心论文。综合判断：不是冷漠，是加载慢。',
      treatment: '无需强制表达。建议身边人学会读取其微表情，或直接开口问。',
    },
    dark: {
      code: 'DARK-005',
      name: '腹黑系',
      fullName: '微笑着掌控全局型',
      color: '#a55eea',
      danger: '战术型异常',
      desc: '你看起来人畜无害，但你的脑内似乎已经完成了三套博弈论模型。',
      symptoms: [
        '非常擅长观察别人。',
        '有些话不说，不代表没想到。',
        '喜欢看别人意料之外的反应。',
        '经常笑着说出很有杀伤力的话。',
        '表面随和，内心自有一套计算方式。',
      ],
      characters: [
        { name: '太宰治', work: '《文豪野犬》' },
        { name: '塞巴斯蒂安', work: '《黑执事》' },
        { name: '赤司征十郎', work: '《黑子的篮球》' },
      ],
      title: '笑容背后的最终 BOSS',
      metrics: [
        { label: '观察力', value: 97 },
        { label: '城府', value: 95 },
        { label: '真诚度', value: 39 },
        { label: '微笑杀伤力', value: 90 },
      ],
      generic: { anime: 80, contrast: 90, chuuni: 45, social: 65, moe: 78 },
      conclusion:
        '该个体表面人畜无害，脑内却常年运行着多套博弈模型。笑容可能是礼貌，也可能是下一步棋的预告。危险之处在于：你永远不知道它是真心，还是策略。综合判断：智商在线，真诚度待考。',
      treatment: '建议诚实以对，因为撒谎大概率会被拆穿。与其博弈，不如摊牌。',
    },
    natural: {
      code: 'NAT-006',
      name: '天然呆系',
      fullName: '大脑偶尔连接异世界型',
      color: '#fbc531',
      danger: '天然型异常',
      desc: '你和这个世界使用的似乎不是同一套操作系统。',
      symptoms: [
        '别人说 A，你认真思考后回答 Z。',
        '经常无意间说出哲学性发言。',
        '对复杂人际关系的理解存在延迟。',
        '偶尔会因为过于纯粹而让人无法招架。',
        '自己觉得一切正常，周围人已经笑疯了。',
      ],
      characters: [
        { name: '平泽唯', work: '《轻音少女》' },
        { name: '阿尼亚', work: '《间谍过家家》' },
        { name: '古见硝子', work: '《古见同学有交流障碍症》' },
      ],
      title: '人类世界测试版用户',
      metrics: [
        { label: '电波延迟', value: 90 },
        { label: '纯真度', value: 95 },
        { label: '逻辑一致性', value: 42 },
        { label: '空气阅读', value: 8 },
      ],
      generic: { anime: 70, contrast: 40, chuuni: 58, social: 60, moe: 88 },
      conclusion:
        '该个体的操作系统与本世界存在版本差异，导致信息输入与输出经常发生错位。其无意间说出的每一句话，都可能成为在场所有人的今日份快乐。综合判断：本人毫无自觉，周围人已笑疯。',
      treatment: '无需治疗。建议为其配备一名翻译，负责解释「大家为什么在笑」。',
    },
    intel: {
      code: 'INT-007',
      name: '知性系',
      fullName: '人形维基百科型',
      color: '#00cec9',
      danger: '理性型异常',
      desc: '你不是喜欢想太多，你是真的想把整个世界拆开研究。',
      symptoms: [
        '看见一个问题就想知道底层原理。',
        '对没有逻辑的说法容忍度较低。',
        '容易陷入知识探索的兔子洞。',
        '经常把简单问题复杂化。',
        '有时会忘记自己只是出来买个东西。',
      ],
      characters: [
        { name: '牧濑红莉栖', work: '《命运石之门》' },
        { name: '折木奉太郎', work: '《冰菓》' },
        { name: '灰原哀', work: '《名侦探柯南》' },
      ],
      title: '大脑 CPU 使用率 99%',
      metrics: [
        { label: '求知欲', value: 99 },
        { label: '逻辑力', value: 97 },
        { label: '闲聊能力', value: 20 },
        { label: '信息检索', value: 100 },
      ],
      generic: { anime: 65, contrast: 45, chuuni: 38, social: 35, moe: 60 },
      conclusion:
        '该个体的求知模块持续高负载运行，见到任何现象都会自动拆解为「是什么、为什么、怎么用」。副作用是把「买瓶水」升级为一次跨学科研究。综合判断：大脑很忙，日常很糊。',
      treatment: '建议定期下线，让大脑进入待机状态，必要时强制浏览无意义内容。',
    },
    chuuni: {
      code: 'CHU-008',
      name: '中二浪漫系',
      fullName: '现实世界不兼容型',
      color: '#ff6b81',
      danger: '浪漫型异常',
      desc: '你的肉体生活在现实世界，灵魂已经在平行宇宙建立了帝国。',
      symptoms: [
        '给普通事情赋予史诗级意义。',
        '喜欢独特、神秘、富有象征意义的东西。',
        '偶尔觉得自己的人生缺少一段 OP。',
        '有丰富的内心戏和想象力。',
        '无法接受人生只是吃饭睡觉上班学习。',
      ],
      characters: [
        { name: '小鸟游六花', work: '《中二病也要谈恋爱！》' },
        { name: '鲁路修', work: '《反叛的鲁路修》' },
        { name: '富樫勇太', work: '《中二病也要谈恋爱！》' },
      ],
      title: '现实世界临时居住证持有者',
      metrics: [
        { label: '脑内世界观', value: 99 },
        { label: '仪式感', value: 98 },
        { label: '现实感知', value: 15 },
        { label: '幻想浓度', value: 99 },
      ],
      generic: { anime: 92, contrast: 70, chuuni: 98, social: 55, moe: 82 },
      conclusion:
        '该个体的灵魂已与平行宇宙完成签约，现实世界只是其临时办公地点。它能在三秒内把「倒垃圾」脑补成「拯救世界的最后一步」。综合判断：现实兼容性较低，但想象力是稀缺资源。',
      treatment: '建议保留其幻想空间，同时提醒其按时吃饭睡觉。现实世界需要它偶尔回来续费。',
    },
  },
  easterEggs: [
    '系统正在读取你的黑历史……',
    '警告：检测到用户正在认真思考一道不值得认真思考的问题。',
    '正在连接二次元服务器……',
    '检测失败，原因：人类无法理解该个体。',
    '请不要试图欺骗系统，系统已经看了你 0.003 秒。',
    '正在调取你的浏览器收藏夹……（开玩笑的）',
    '信号中断……正在重连……',
    '数据分析中：你的回答正在被过度解读。',
  ],
  endingEggs: [
    '恭喜，你已经不是普通人了。',
    '鉴定结束。建议继续保持，不要尝试修复。',
    '研究所决定暂时不对你进行干预。',
    '你是一个很有意思的样本。',
    '这份报告建议本人及其亲友共同阅读。',
  ],
}

import { loveQuiz } from './loveData.js'
import { errorQuiz } from './errorData.js'
import { movieQuiz } from './movieData.js'

export const quizzes = [animalQuiz, moeQuiz, loveQuiz, errorQuiz, movieQuiz]

export function computeResult(quiz, answers) {
  const scores = {}
  for (const key of Object.keys(quiz.results)) scores[key] = 0
  answers.forEach((option) => {
    if (!option) return
    for (const [key, val] of Object.entries(option.scores || {})) {
      scores[key] = (scores[key] || 0) + val
    }
  })
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1])
  const key = sorted[0][0]
  const subKey = sorted.length > 1 ? sorted[1][0] : null
  return { key, subKey, scores, result: quiz.results[key], subResult: subKey ? quiz.results[subKey] : null }
}

export function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}
