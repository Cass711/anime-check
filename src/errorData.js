// ERROR 404: HUMAN NOT FOUND —— 网络故障人格诊断
// 八维加权计分：社交连接 / 情绪敏感 / 思维复杂 / 行动执行 / 信息处理 / 压力承受 / 变化接受 / 自我表达

export const errorQuiz = {
  id: 'error',
  emoji: '⚠',
  error: true,
  title: 'ERROR 404: HUMAN NOT FOUND',
  description: '如果你是一种网络故障，你会是哪一种？',
  intro: {
    org: ['BIOS INITIALIZING…', 'LOADING HUMAN DATABASE…'],
    boot: ['CHECKING PERSONALITY…', 'WARNING: UNSTABLE HUMAN SIGNAL DETECTED.'],
    title: 'ERROR 404',
    subtitle: 'HUMAN NOT FOUND.',
    tagline: '「经过系统检测，你的精神网络可能存在以下问题。」',
    paragraphs: [
      '每个人都是一台运行状态不明的设备。',
      '有人长期处于 503 服务不可用；有人每天都在 500 内部服务器错误；有人看起来在线，实际上早已断开连接；还有人一直在加载，却永远无法进入下一页。',
      '现在，请完成一份人格网络诊断报告。系统将根据你的行为习惯、情绪反应和社交模式，判断你最像哪一种网络故障。',
    ],
    disclaimer: '本测试纯属娱乐，不具备心理诊断或医学判断效力。',
    buttons: ['[ START DIAGNOSTIC ]', '[ VIEW SYSTEM LOG ]'],
  },
  questions: [
    {
      code: 'WARNING: BUG DETECTED',
      text: '系统检测到你的生活突然出现了一个无法解释的 BUG。你通常会：',
      options: [
        { text: '立刻开始排查问题，试图找到 BUG 的源头。', dims: { action: 2, think: 1 } },
        { text: '先放着吧，说不定过一会儿自己就好了。', dims: { action: -1, stress: 1, change: 1 } },
        { text: '表面正常运行，实际上已经开始疯狂内耗。', dims: { think: 2, emotion: 1 } },
        { text: '直接关闭当前程序，去做别的事情。', dims: { action: 1, social: -1, change: 1 } },
        { text: '开始思考：为什么我的人生总是出现这种 BUG？', dims: { emotion: 2, think: 1 } },
      ],
    },
    {
      code: 'MESSAGE LENGTH: 3000 CHARS',
      text: '朋友给你发了一条 3000 字的长消息。你的第一反应是：',
      options: [
        { text: '认真阅读，逐条分析，必要时给出解决方案。', dims: { think: 2, info: 1, social: 1 } },
        { text: '看到了，但不知道为什么就是不想回复。', dims: { social: -2, action: -1 } },
        { text: '先回复一个表情包，之后再说。', dims: { social: 1, action: 1, think: -1 } },
        { text: '读完后在脑子里模拟了十几种回复，最后什么也没发。', dims: { think: 2, action: -2, emotion: 1 } },
        { text: '直接回复一大段自己的经历，话题开始失控。', dims: { social: 2, express: 1 } },
      ],
    },
    {
      code: 'NETWORK STATUS: CHECKING',
      text: '如果把你一天的精神状态比作网络连接：',
      options: [
        { text: '信号稳定，虽然速度不快，但基本能用。', dims: { stress: 2, action: 1 } },
        { text: '上午在线，下午开始丢包，晚上彻底失联。', dims: { social: 1, stress: -1, emotion: 1 } },
        { text: '时好时坏，完全无法预测。', dims: { emotion: 2, change: 1 } },
        { text: '显示在线，但实际上没有响应。', dims: { social: -1, think: 1, express: -1 } },
        { text: '网络连接正常，但访问的服务器全是奇怪的网站。', dims: { info: 2, change: 1 } },
      ],
    },
    {
      code: 'ERROR MESSAGE: SELECT ONE',
      text: '你最讨厌哪一种系统提示？',
      options: [
        { text: '「请求超时，请稍后重试。」', dims: { action: 2, think: -1 } },
        { text: '「内存不足，无法继续运行。」', dims: { think: 2, emotion: 1 } },
        { text: '「权限不足，无法执行此操作。」', dims: { express: 2, social: 1 } },
        { text: '「发生未知错误，无法识别问题。」', dims: { emotion: 2, stress: -1 } },
        { text: '「更新失败，请重新启动设备。」', dims: { change: -1, action: 1 } },
      ],
    },
    {
      code: 'TASK QUEUE: OVERFLOW',
      text: '当你有很多事情需要完成时：',
      options: [
        { text: '按优先级逐个处理。', dims: { action: 2, think: 1 } },
        { text: '一直在准备开始，迟迟没有真正开始。', dims: { action: -2, think: 2 } },
        { text: '同时打开十几个任务，最后全部卡住。', dims: { info: 2, action: -1, think: 1 } },
        { text: '先完成最简单的，复杂的事情无限期延期。', dims: { action: 1, think: -1, stress: 1 } },
        { text: '突然获得一股神秘动力，在截止日期前全部完成。', dims: { stress: 2, action: 1 } },
      ],
    },
    {
      code: 'CONFLICT DETECTED',
      text: '如果你发现自己和别人产生了误会：',
      options: [
        { text: '立即解释，尽量消除信息差。', dims: { express: 2, social: 1 } },
        { text: '觉得解释很麻烦，等对方自己理解。', dims: { express: -1, social: -1, stress: 1 } },
        { text: '越解释越复杂，最后双方都不知道在说什么。', dims: { express: 1, think: 1, emotion: 1 } },
        { text: '表面说没事，内心已经生成了数百条错误日志。', dims: { emotion: 2, think: 1, express: -1 } },
        { text: '直接断开连接，等情绪恢复后再处理。', dims: { social: -1, emotion: 1, stress: 1 } },
      ],
    },
    {
      code: 'TIME: 02:47 AM',
      text: '你的大脑在凌晨 2:47 通常在运行什么程序？',
      options: [
        { text: '回顾今天的事情，规划明天。', dims: { think: 1, action: 1 } },
        { text: '突然想起十年前的一件尴尬小事。', dims: { emotion: 2, think: 1 } },
        { text: '开始思考宇宙、人生、死亡和存在主义。', dims: { think: 2, info: 1 } },
        { text: '同时播放五首歌、三个视频和七个未完成的想法。', dims: { info: 2, think: 1 } },
        { text: '没有任何程序，已经进入待机状态。', dims: { stress: 1, think: -1 } },
      ],
    },
    {
      code: 'SOCIAL EVENT: FORCED',
      text: '如果你被迫参加一场大型社交活动：',
      options: [
        { text: '可以正常交流，甚至能主动认识新朋友。', dims: { social: 2, express: 1 } },
        { text: '需要提前进行心理建设，结束后需要独处恢复。', dims: { social: -1, emotion: 1, stress: -1 } },
        { text: '全程寻找熟悉的人，尽量避免陌生连接。', dims: { social: -1, change: -1 } },
        { text: '可以和人聊天，但总觉得自己像一个局外人。', dims: { social: 1, emotion: 1, think: 1 } },
        { text: '前半场表现正常，后半场突然消失。', dims: { social: 1, stress: -1, action: -1 } },
      ],
    },
    {
      code: 'UNKNOWN INPUT DETECTED',
      text: '你面对一个完全陌生的问题时：',
      options: [
        { text: '搜集资料，建立逻辑，再尝试解决。', dims: { info: 2, think: 1 } },
        { text: '先凭直觉行动，遇到问题再说。', dims: { action: 2, think: -1 } },
        { text: '反复思考可能性，迟迟无法决定。', dims: { think: 2, action: -1 } },
        { text: '感到焦虑，但还是会努力推进。', dims: { emotion: 1, action: 1 } },
        { text: '觉得有趣，甚至会主动研究更多相关问题。', dims: { info: 2, change: 1 } },
      ],
    },
    {
      code: 'RELATIONSHIP: DEGRADED',
      text: '如果你的一段重要关系突然出现了问题：',
      options: [
        { text: '主动沟通，希望修复连接。', dims: { express: 2, social: 1 } },
        { text: '反复分析对方的行为和每一句话。', dims: { think: 2, emotion: 1 } },
        { text: '逐渐减少联系，等待关系自然变化。', dims: { social: -1, action: -1, change: 1 } },
        { text: '明明很在意，却表现得毫不在意。', dims: { emotion: 2, express: -1 } },
        { text: '接受关系变化，把注意力重新放回自己。', dims: { stress: 2, change: 1 } },
      ],
    },
    {
      code: 'PLAN INTERRUPTED',
      text: '当别人突然打乱你的计划：',
      options: [
        { text: '迅速调整，重新安排。', dims: { change: 2, action: 1 } },
        { text: '感到烦躁，需要一段时间恢复。', dims: { emotion: 1, stress: -1, change: -1 } },
        { text: '表面接受，内心开始产生大量错误日志。', dims: { emotion: 2, think: 1 } },
        { text: '直接放弃原计划，随机探索新路线。', dims: { change: 2, action: 1 } },
        { text: '试图让一切回到原来的轨道。', dims: { change: -2, think: 1 } },
      ],
    },
    {
      code: 'EMOTION LED: READING',
      text: '如果你的情绪有一个网络状态指示灯：',
      options: [
        { text: '大多数时间稳定绿灯，偶尔闪烁。', dims: { stress: 2, emotion: -1 } },
        { text: '一旦受到刺激就红灯报警。', dims: { emotion: 2, stress: -1 } },
        { text: '长期显示黄色警告，但没有人知道原因。', dims: { emotion: 1, think: 1 } },
        { text: '灯是亮的，但系统无法读取实际状态。', dims: { think: 1, express: -1 } },
        { text: '指示灯经常失灵，连自己都不知道现在是什么状态。', dims: { emotion: 2, change: 1 } },
      ],
    },
    {
      code: 'LOOP DETECTED',
      text: '你最容易陷入哪种循环？',
      options: [
        { text: '不断分析问题，直到错过行动时机。', dims: { think: 2, action: -1 } },
        { text: '不断推迟任务，直到最后一刻。', dims: { action: -2, stress: 1 } },
        { text: '不断回应别人，忘记处理自己的需求。', dims: { social: 2, express: 1, think: -1 } },
        { text: '不断怀疑自己，否定已经完成的事情。', dims: { emotion: 2, think: 1 } },
        { text: '不断寻找新鲜事物，难以长期专注。', dims: { info: 2, action: -1, change: 1 } },
      ],
    },
    {
      code: 'DISCONNECT BUTTON: AVAILABLE',
      text: '如果你拥有一个可以随时断开现实世界的按钮：',
      options: [
        { text: '偶尔使用，给自己留出独处时间。', dims: { social: -1, stress: 1 } },
        { text: '恨不得每天都按下去。', dims: { social: -2, emotion: 1 } },
        { text: '只在情绪过载时使用。', dims: { emotion: 1, stress: -1 } },
        { text: '不太需要，我喜欢保持与世界连接。', dims: { social: 2 } },
        { text: '我已经按下去了，你们为什么还能联系到我？', dims: { social: -2, express: 1 } },
      ],
    },
    {
      code: 'DEFAULT SETTINGS: EDIT',
      text: '如果系统允许你修改自己的一项默认设置：',
      options: [
        { text: '降低对外界信息的敏感程度。', dims: { emotion: -2, stress: 1 } },
        { text: '提高行动速度，减少犹豫。', dims: { action: 2, think: -1 } },
        { text: '增加情绪稳定性。', dims: { stress: 2, emotion: -1 } },
        { text: '增加社交电量和沟通能力。', dims: { social: 2, express: 1 } },
        { text: '增加探索欲，允许自己体验更多可能性。', dims: { change: 2, info: 1 } },
      ],
    },
    {
      code: 'FINAL STATUS CHECK',
      text: '最后一个问题：系统要求你描述自己当前的运行状态。',
      options: [
        { text: 'ONLINE：正常运行，随时可以响应。', dims: { social: 2, stress: 1 } },
        { text: 'IDLE：空闲中，请勿打扰。', dims: { social: -1, action: -1, stress: 1 } },
        { text: 'LOADING：正在处理大量未知任务。', dims: { think: 2, info: 1 } },
        { text: 'OFFLINE：暂时无法连接现实世界。', dims: { social: -2, emotion: 1 } },
        { text: 'UNKNOWN：系统无法识别当前状态。', dims: { think: 1, emotion: 1, change: 1 } },
      ],
    },
  ],
  results: {
    notfound: {
      code: 'HTTP 404',
      name: 'NOT FOUND',
      personality: '人间蒸发型幽灵',
      keywords: '失联 · 独处 · 精神漂移 · 低存在感',
      desc: '你不是没有存在感，而是你的存在坐标经常发生偏移。别人正在寻找你，你可能已经在另一个精神宇宙里散步。你并不一定讨厌社交，只是很难长期保持在线。',
      symptoms: ['消息看到了，但回复时间不确定。', '偶尔突然消失，又若无其事地回来。', '喜欢独自探索自己的兴趣。', '对某些事情极其投入，对另一些事情完全失联。'],
      diag: ['USER LOCATION: UNKNOWN', 'LAST SEEN: 3 DAYS AGO', 'PING: NO RESPONSE'],
      advice: '不要把所有失联都当作逃避。有时候，你只是需要自己的空间。但重要关系仍然需要适当维护。',
      core: '你是一个需要大量精神领地的独行系统，存在感时强时弱，但内在世界异常完整。',
      thinking: '你会深度沉浸于真正感兴趣的事，对无关事务则选择性断联。',
      emotion: '情绪起伏不大，但长期被忽视的需求会偶尔以「突然消失」的方式表达出来。',
      social: '你并非不会社交，只是无法长时间在线；回消息这件事对你而言没有默认的即时性。',
      strength: '专注力极强，能长期深耕自己的领域，不轻易被外界牵着走。',
      weakness: '容易让在意你的人误以为你不在乎，关系维护存在时差。',
      othersView: '在别人眼里，你有点神秘、难以捉摸，偶尔让人担心是不是消失了。',
      blindSpot: '你可能低估了「主动报备」对重要关系的价值。',
      tips: ['给重要的人设置「定期回访」的提醒，哪怕只是一句「我还在」。', '不需要强迫自己秒回，但可以说明自己的回复节奏。', '把「独处」和「逃避」区分开，前者是充电，后者是拖延。'],
      warn: 'WARNING: USER SIGNAL WEAK — DO NOT PANIC, JUST LOST.',
      color: '#5ad1ff',
    },
    serverError: {
      code: 'HTTP 500',
      name: 'INTERNAL SERVER ERROR',
      personality: '内耗型服务器',
      keywords: '过度思考 · 自我审查 · 精神冲突 · 复杂情绪',
      desc: '你的系统并不是没有能力运行，而是内部进程太多，彼此之间发生了冲突。一件小事进入你的大脑后，可能会被拆解成十几个子问题，最终演变成一场没有尽头的内部会议。',
      symptoms: ['反复回想自己的言行。', '做决定之前考虑很多可能性。', '有时连自己都无法解释自己的情绪。', '外表平静，内心日志不断增加。'],
      diag: ['INTERNAL PROCESS CONFLICT', 'CPU USAGE: 98%', 'BACKGROUND TASKS: 127'],
      advice: '并不是所有问题都需要立即得到答案。允许自己先行动，再逐步修正。',
      core: '你是一个内部运算极其繁忙的系统，表面沉默，后台却开着无数个自我复盘进程。',
      thinking: '你会把一句话拆解出多层含义，在「说还是不说」之间反复横跳。',
      emotion: '情绪很少外显，却以「深夜反刍」的形式大量消耗算力。',
      social: '你希望表现得体，因此常在做完决定前先进行漫长的内部预演。',
      strength: '思考缜密，能预见很多别人忽略的细节与风险。',
      weakness: '过度分析会让你错过最佳行动窗口，也让自己疲惫。',
      othersView: '别人觉得你可靠、想得多，但偶尔显得有点沉重、难以接近。',
      blindSpot: '你没意识到，很多「内耗」其实源自对完美表现的执念。',
      tips: ['给每个决定设一个截止时间，到点就执行。', '把「思考」写下来，而不是在脑子里循环。', '练习接受「不完美但已经完成」的结果。'],
      warn: 'WARNING: 127 BACKGROUND PROCESSES RUNNING — PLEASE CLOSE SOME TABS.',
      color: '#ff6b6b',
    },
    badGateway: {
      code: 'HTTP 502',
      name: 'BAD GATEWAY',
      personality: '沟通转发失败型',
      keywords: '表达障碍 · 信息失真 · 社交误差 · 反差',
      desc: '你的内心和你的嘴之间，可能存在一台不太可靠的代理服务器。你想表达的意思很好，但经过语言系统转发后，最终呈现出来的内容经常完全不同。',
      symptoms: ['想关心别人，却说出奇怪的话。', '想拒绝，却莫名其妙答应了。', '有很多想法，但很难准确表达。', '事后才想到最合适的回复。'],
      diag: ['UPSTREAM SERVER UNAVAILABLE', 'MESSAGE DELIVERED: 12% ACCURACY'],
      advice: '不要总是依赖别人猜测你的真实想法。必要时，直接表达比完美表达更重要。',
      core: '你的内在意图通常是好的，但语言转发层经常出错，导致表里存在明显误差。',
      thinking: '你心里想得很清楚，可一旦说出口，就变成了另一个版本。',
      emotion: '你其实很在意对方的感受，只是常常表达错方向。',
      social: '你渴望被理解，却因为表达失真而屡屡受挫，有时干脆选择少说。',
      strength: '真实、不伪装，内心的善意很容易被真正了解你的人感受到。',
      weakness: '关键场合的表达失误，可能让你错失重要机会或造成误会。',
      othersView: '别人觉得你有时「话里有话」或「嘴笨但人好」。',
      blindSpot: '你以为自己说清楚了，实际上对方接收到的可能只有 12% 的准确率。',
      tips: ['重要的话，先在纸上写一遍再开口。', '允许自己说「我想想再回复你」。', '不要怕笨拙，真诚比措辞重要。'],
      warn: 'WARNING: MESSAGE INTEGRITY LOW — SENDER MEANT WELL.',
      color: '#ffb020',
    },
    unavailable: {
      code: 'HTTP 503',
      name: 'SERVICE UNAVAILABLE',
      personality: '社交电量耗尽型',
      keywords: '能量管理 · 低电量 · 边界感 · 暂时关闭',
      desc: '你并非拒绝世界，只是当前服务容量有限。当外界请求过多，你的系统会自动进入维护模式。',
      symptoms: ['社交之后需要独处恢复。', '不喜欢别人频繁打扰。', '精神状态受环境影响较大。', '有自己的节奏，不喜欢被强迫。'],
      diag: ['SERVICE TEMPORARILY UNAVAILABLE', 'BATTERY: 3%', 'MAINTENANCE MODE: ON'],
      advice: '学会提前表达自己的边界，不必等到彻底耗尽才停止服务。',
      core: '你是一个有明确容量的系统，能量一旦耗尽就会强制进入维护模式。',
      thinking: '你能清晰感知自己的电量变化，只是常常不好意思主动叫停。',
      emotion: '情绪平稳，但过度社交后会进入明显的「需要充电」状态。',
      social: '你能正常社交，但需要充足的回血时间，否则会迅速掉线。',
      strength: '边界感清晰，懂得保护自己的精力，不容易被消耗殆尽。',
      weakness: '可能因为「不好意思拒绝」而硬撑，最后突然彻底关机。',
      othersView: '别人觉得你忽冷忽热，其实你只是电量管理比较严格。',
      blindSpot: '你常等到电量见底才表达边界，而不是提前告知。',
      tips: ['提前说「我只能待一小时」，而不是撑到崩溃才走。', '给自己固定安排独处恢复时间。', '把社交当作可选服务，而不是默认义务。'],
      warn: 'WARNING: MAINTENANCE MODE ON — DO NOT DISTURB.',
      color: '#c0c8d8',
    },
    timeout: {
      code: 'HTTP 504',
      name: 'GATEWAY TIMEOUT',
      personality: '无限加载型思考者',
      keywords: '犹豫 · 慢热 · 延迟响应 · 深度思考',
      desc: '你的系统不是没有响应，而是每一个请求都需要经过漫长的处理过程。别人已经开始下一段对话，你可能还在思考上一句话究竟是什么意思。',
      symptoms: ['需要时间消化信息。', '不喜欢仓促做决定。', '经常事后才想到更好的回答。', '对感兴趣的问题可以研究很久。'],
      diag: ['REQUEST TIMEOUT', 'PROCESSING...', 'ESTIMATED COMPLETION: UNKNOWN'],
      advice: '深度思考是优势，但不要让追求最优解阻止自己采取行动。',
      core: '你是一个响应延迟较长的深度系统，慢不是因为卡，而是因为你在认真处理。',
      thinking: '你倾向于把问题想透再回应，因此常错过即时回复的最佳时机。',
      emotion: '情绪反应也偏慢热，很多感受要过一段时间才真正浮现。',
      social: '你在对话中常慢半拍，事后才想起「当时应该那么说」。',
      strength: '思考有深度，结论往往经得起推敲。',
      weakness: '过度延迟会让你错过机会，或让别人误以为你不重视。',
      othersView: '别人觉得你靠谱但有点「不在线」，回复总是慢几拍。',
      blindSpot: '你误以为「再想想」是最优策略，却忽略了时机本身的价值。',
      tips: ['给常见决策设一个固定响应时间（比如 24 小时）。', '先给一个「我收到了，稍后细说」的即时反馈。', '接受「先行动再优化」的迭代方式。'],
      warn: 'WARNING: RESPONSE TIME EXCEEDED — STILL THINKING.',
      color: '#9b8cff',
    },
    tooMany: {
      code: 'HTTP 429',
      name: 'TOO MANY REQUESTS',
      personality: '信息过载型多线程生物',
      keywords: '好奇心 · 信息过载 · 多任务 · 注意力分散',
      desc: '你的大脑像一个同时打开了 87 个浏览器标签页的电脑。你对很多事情感兴趣，也总是想尝试新的东西。问题在于，你很难决定到底应该先处理哪一个。',
      symptoms: ['同时拥有多个兴趣。', '经常收藏大量内容，却不一定看完。', '想法来得很快，注意力切换频繁。', '容易因为信息太多而感到疲惫。'],
      diag: ['TOO MANY REQUESTS', 'OPEN TABS: 87', 'MEMORY USAGE: CRITICAL'],
      advice: '好奇心不需要被消灭，但你需要学会给注意力设置优先级。',
      core: '你是一台多线程高并发的机器，永远有新请求涌入，永远有未完成的任务。',
      thinking: '思维跳跃、联想丰富，一个问题能引出十个新问题。',
      emotion: '对新鲜事物的兴奋感很强，但也容易因信息过载而焦虑疲惫。',
      social: '你在人群中是话题中心，因为你知道太多有趣的东西。',
      strength: '知识面广、创意多，总能带来新鲜视角。',
      weakness: '难以聚焦，容易「什么都碰一点，什么都没做完」。',
      othersView: '别人觉得你有趣、好玩，但有点「三分钟热度」。',
      blindSpot: '你收藏即完成，误以为「保存了」等于「会了」。',
      tips: ['每天只保留 1-3 个最重要的标签页。', '收藏时先问自己：我真的会回来看吗？', '用「完成一件事再开下一个」替代平行推进。'],
      warn: 'WARNING: 87 TABS OPEN — MEMORY USAGE CRITICAL.',
      color: '#ff9e4a',
    },
    nxdomain: {
      code: 'DNS_PROBE_FINISHED_NXDOMAIN',
      name: 'DOMAIN NOT FOUND',
      personality: '人生域名解析失败型',
      keywords: '探索 · 迷茫 · 反套路 · 方向不确定',
      desc: '你试图访问一个尚未被注册的人生地址。别人似乎都知道自己要去哪里，而你仍然在搜索一个尚未存在的目的地。你不一定缺乏目标，只是不愿意轻易接受别人提供的默认答案。',
      symptoms: ['经常重新思考自己真正想要什么。', '对标准人生路线保持怀疑。', '喜欢探索不同可能性。', '不太愿意为了稳定而放弃好奇心。'],
      diag: ['DNS LOOKUP FAILED', 'DOMAIN: UNKNOWN', 'DEFAULT ROUTE: NOT FOUND'],
      advice: '允许自己暂时没有答案。探索本身也可以是一种有效的人生进程。',
      core: '你是一个拒绝使用默认路由的系统，正在寻找一个属于自己的域名。',
      thinking: '你习惯追问「这是不是我真正想要的」，而不是「我该不该按部就班」。',
      emotion: '迷茫感常在，但驱动你的更多是好奇而非焦虑。',
      social: '你不抗拒交流，但常和主流节奏保持一定距离。',
      strength: '有独立思考能力，不盲从，敢于走自己的路。',
      weakness: '长期的方向不确定，可能让你迟迟无法落地。',
      othersView: '别人觉得你有点「飘」，但也不得不承认你活得很真实。',
      blindSpot: '你以为必须找到「唯一正确」的方向，其实可以边探索边定义。',
      tips: ['把「探索」本身写进计划，而不是等想清楚再行动。', '允许自己有一个「临时域名」，先用着再改。', '定期复盘：哪些尝试值得继续，哪些该停止。'],
      warn: 'WARNING: DNS LOOKUP FAILED — DESTINATION NOT FOUND.',
      color: '#5eead4',
    },
    reset: {
      code: 'ERR_CONNECTION_RESET',
      name: 'CONNECTION RESET',
      personality: '信号不稳定型情绪生物',
      keywords: '敏感 · 情绪波动 · 关系反应 · 连接不稳定',
      desc: '你的连接状态有时非常稳定，有时又会毫无预兆地中断。你可能很在意别人，也很重视关系，但对外界刺激的反应比较明显。',
      symptoms: ['容易受到环境和他人态度影响。', '有时热情，有时突然沉默。', '对关系中的细节比较敏感。', '情绪恢复需要一定时间。'],
      diag: ['CONNECTION RESET BY PEER', 'SIGNAL STRENGTH: VARIABLE', 'RECONNECTING...'],
      advice: '不要把每一次情绪波动都理解为关系出了问题。给自己留出恢复连接的时间。',
      core: '你是一个情绪信号波动明显的系统，热情和沉默之间的切换常常没有预告。',
      thinking: '你对细节敏感，能从语气、标点里读出一大堆信息。',
      emotion: '情绪来得快去得也快，但中断期间需要独处来重新连接。',
      social: '你在意关系，却常因情绪波动而表现得忽近忽远。',
      strength: '感受力强，对他人情绪有敏锐的共情。',
      weakness: '情绪波动会让关系变得不稳定，也让自己疲惫。',
      othersView: '别人觉得你「情绪化」或「捉摸不定」，但也能感受到你的真诚。',
      blindSpot: '你以为别人能理解你的突然沉默，其实他们只感到困惑。',
      tips: ['情绪上来时，先告诉对方「我需要冷静一下」。', '给情绪恢复设定一个大致时长，而不是无限期断联。', '区分「关系问题」和「情绪波动」，别混为一谈。'],
      warn: 'WARNING: CONNECTION RESET BY PEER — RECONNECTING...',
      color: '#ff5e8a',
    },
  },
  hidden: {
    bsod: {
      code: 'BLUE SCREEN OF DEATH',
      name: '蓝屏死机型终极崩溃',
      text: '系统遭遇了无法恢复的错误。你已经尝试同时运行生活、工作、社交、自我提升和精神探索等多个程序。目前系统决定：全部关闭。',
      stop: 'STOP CODE: LIFE_EXCEPTION_NOT_HANDLED',
    },
    loop: {
      code: 'INFINITE LOOP',
      name: '无限循环型复读机',
      text: '你正在重复执行一个已经执行过 999 次的程序。你知道这个循环没有意义，但你还是决定再想一遍。',
      stop: 'LOOP COUNT: 999999+',
    },
    corrupt: {
      code: 'CORRUPTED DATA',
      name: '数据损坏型浪漫主义者',
      text: '你的系统中存在大量无法被现实正确读取的数据。你似乎总能从普通事物中读取出额外的意义。某些人称之为浪漫，某些人称之为过度解读。',
      stop: 'DATA INTEGRITY: 37%',
    },
    update: {
      code: 'SYSTEM UPDATE REQUIRED',
      name: '拒绝更新型古早系统',
      text: '检测到用户仍在使用旧版本操作系统。虽然新版本已经发布，但你拒绝更新。理由：当前版本虽然有很多 BUG，但至少还能运行。',
      stop: 'UPDATE STATUS: POSTPONED',
    },
  },
  popups: [
    'WARNING: HUMAN IS THINKING TOO MUCH.',
    'ERROR: MOTIVATION NOT FOUND.',
    'MEMORY LEAK DETECTED.',
    'REALITY CONNECTION UNSTABLE.',
    'TOO MANY EMOTIONS RUNNING IN BACKGROUND.',
  ],
}

export const ERROR_METRICS = [
  { key: 'onlineRate', label: 'ONLINE RATE', zh: '在线率' },
  { key: 'cpuUsage', label: 'CPU USAGE', zh: '精神处理器占用率' },
  { key: 'ping', label: 'PING', zh: '回应延迟' },
  { key: 'packetLoss', label: 'PACKET LOSS', zh: '信息丢失率' },
  { key: 'socialBattery', label: 'SOCIAL BATTERY', zh: '社交电量' },
  { key: 'bugCount', label: 'BUG COUNT', zh: '精神 BUG 数量' },
  { key: 'recoveryTime', label: 'RECOVERY TIME', zh: '恢复时间' },
]

const DIM_LABELS = {
  social: '社交连接',
  emotion: '情绪敏感',
  think: '思维复杂',
  action: '行动执行',
  info: '信息处理',
  stress: '压力承受',
  change: '变化接受',
  express: '自我表达',
}

function clamp(v) {
  return Math.max(2, Math.min(98, Math.round(v)))
}

function norm(raw) {
  return clamp(50 + raw * 3)
}

export function computeErrorReport(quiz, answers) {
  const dims = { social: 0, emotion: 0, think: 0, action: 0, info: 0, stress: 0, change: 0, express: 0 }
  answers.forEach((opt) => {
    if (!opt || !opt.dims) return
    for (const [k, v] of Object.entries(opt.dims)) {
      dims[k] = (dims[k] || 0) + v
    }
  })

  // 期望基准归一化：以「随机选择的期望分」为 50 分基准，让随机下各维度≈50
  const expected = {}
  for (const k of Object.keys(dims)) {
    let s = 0
    quiz.questions.forEach((q) => {
      s += q.options.reduce((a, o) => a + (o.dims[k] || 0), 0) / q.options.length
    })
    expected[k] = s
  }
  const d = {}
  for (const k of Object.keys(dims)) {
    d[k] = clamp(50 + (dims[k] - expected[k]) * 6)
  }

  // 主结果匹配度
  const match = {
    notfound: (100 - d.social) * 0.5 + (100 - d.action) * 0.5,
    serverError: d.think * 0.5 + d.emotion * 0.5,
    badGateway: (100 - d.express) * 0.7 + d.emotion * 0.3,
    unavailable: (100 - d.social) * 0.5 + (100 - d.stress) * 0.5,
    timeout: d.think * 0.6 + (100 - d.action) * 0.4,
    tooMany: d.info * 0.6 + (100 - d.action) * 0.4,
    nxdomain: d.change * 0.6 + (100 - d.action) * 0.2 + d.think * 0.2,
    reset: d.emotion * 0.6 + (100 - d.change) * 0.4,
  }
  const sorted = Object.entries(match).sort((a, b) => b[1] - a[1])
  const mainKey = sorted[0][0]
  const subKey = sorted.length > 1 ? sorted[1][0] : null

  // 隐藏结果
  let hiddenKey = null
  if (d.stress < 42 && d.think > 58 && d.emotion > 55) hiddenKey = 'bsod'
  else if (d.think > 65 && d.action < 42 && d.change < 46) hiddenKey = 'loop'
  else if (d.emotion > 65 && d.express > 55 && d.info > 50) hiddenKey = 'corrupt'
  else if (d.change < 40 && d.action < 44) hiddenKey = 'update'

  // 7 指标
  const metrics = {
    onlineRate: clamp(40 + d.social * 0.5 + d.stress * 0.2),
    cpuUsage: clamp(d.think * 0.7 + d.info * 0.3),
    ping: clamp(100 - d.action * 0.6 - d.express * 0.2),
    packetLoss: clamp(100 - d.express * 0.8),
    socialBattery: clamp(d.social * 0.7 + d.stress * 0.3),
    bugCount: clamp(d.emotion * 0.5 + d.think * 0.5),
    recoveryTime: clamp(d.emotion * 0.6 + (100 - d.stress) * 0.4),
  }

  return { dims: d, mainKey, subKey, hiddenKey, metrics }
}

export function metricComment(key, value) {
  const map = {
    onlineRate: [[70, '大多数时间稳定在线，随时可响应。'], [40, '时而上线时而失踪。'], [0, '长期失联，精神已漂移到别的宇宙。']],
    cpuUsage: [[70, '后台进程过多，建议关闭一些不必要的反刍任务。'], [40, '偶尔会卡，但还能运行。'], [0, '处理器长期空闲，运行状态佛系。']],
    ping: [[70, '回应延迟极高，别人可能以为你掉线了。'], [40, '偶尔秒回，偶尔失踪。'], [0, '秒回型选手，反应快得惊人。']],
    packetLoss: [[70, '你想表达的信息，一大半在传输途中丢失了。'], [40, '偶尔词不达意。'], [0, '表达精准，信息几乎无损传递。']],
    socialBattery: [[70, '社交对你来说是充电，不是放电。'], [40, '电量够用，但见完人需要回血。'], [0, '社交电量常年见底，维护模式常开。']],
    bugCount: [[70, '精神 BUG 数量惊人，建议重启一次。'], [40, '有 BUG，但还能凑合运行。'], [0, '系统干净，运行流畅。']],
    recoveryTime: [[70, '情绪恢复需要很长时间，请勿催促。'], [40, '恢复速度一般。'], [0, '恢复极快，睡一觉又是一台好机器。']],
  }
  const list = map[key] || [[100, '数据不足。']]
  for (const [th, text] of list) {
    if (value >= th) return text
  }
  return list[list.length - 1][1]
}

export function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}
