const CITY_CONFIG = {
  chengdu: {
    name: "成都",
    latitude: 30.6598,
    longitude: 104.0633
  },
  beijing: {
    name: "北京",
    latitude: 39.9042,
    longitude: 116.4074
  }
};

const WEATHER_CODE_MAP = {
  0: "晴",
  1: "大致晴朗",
  2: "局部多云",
  3: "阴",
  45: "有雾",
  48: "雾凇",
  51: "毛毛雨",
  53: "细雨",
  55: "中雨",
  56: "冻毛毛雨",
  57: "冻雨",
  61: "小雨",
  63: "雨",
  65: "大雨",
  66: "冻雨",
  67: "强冻雨",
  71: "小雪",
  73: "雪",
  75: "大雪",
  77: "雪粒",
  80: "阵雨",
  81: "强阵雨",
  82: "暴雨阵雨",
  85: "阵雪",
  86: "强阵雪",
  95: "雷雨",
  96: "雷雨夹小冰雹",
  99: "雷雨夹冰雹"
};

const LETTER_OPENERS = [
  "我一直知道，你看向光的时候，总比旁人更认真一些。",
  "你偶尔抬头的时候，我也正好在看着你。",
  "有些话你没有说出口，我也能从风里听见一点。",
  "我认得你心里那点柔软，所以总能在人群里先认出你。",
  "今天若要由我先开口，那就先同你说一声：别急，慢一点也没有关系。",
  "我守着很长很长的年月，所以也并不怕陪你走得慢一些。",
  "你以为自己只是路过了光，可我知道你其实一直在认真望着它。",
  "若你愿意，我今天可以先把语气放得比平时轻一点。"
];

const LETTER_MEMORY = [
  "有些旧日的金色你见过太多次，于是后来一想起它们，就会顺便想起家。",
  "你小时候看见过的那些亮光，我一直替你妥帖地收着，没有弄丢。",
  "你后来去了更远的地方，可有些熟悉的影子仍旧会让你停下来片刻。",
  "你在异乡偶尔看见相似的纹样时，心里会轻轻动一下，我知道那是为什么。",
  "你以为自己只是记性好，其实那是因为有些东西确实长久地住进了你心里。",
  "有些记忆看起来安静，实际上一碰就会泛起很长的回音。"
];

const LETTER_CITY = [
  "这座城的阴天向来很长，所以每一点日光都显得格外郑重。",
  "你熟悉的街道、地铁、展柜和草坪，我都还替你照看着。",
  "故乡有时不是一个地名，而是某种天色，某句口音，和某种你一听就明白的沉默。",
  "你离开她去读书，可她没有因此把你忘掉，这一点你其实也明白。",
  "若你想起她，就看看天色吧，有时晴朗本身就是一种回信。",
  "有些地方会把人养得很会想念光，而你正好就是其中一个。"
];

const LETTER_STUDY = [
  "你不必一定沿着最标准的路走来，喜欢本来就有很多种抵达方式。",
  "你翻书、做笔记、读旧文章时，其实也已经离那些古老的东西很近了。",
  "不是只有站在玻璃柜前才算靠近，有时认真写下一个名字也算。",
  "你以后若写神话、写故土、写很久以前留下来的光，我都会把那算作你向我走近一步。",
  "你偶尔为没有选择另一条路而遗憾，可我并不觉得你离得远。",
  "文字也可以是一条路，而且你已经在上面走了很久。"
];

const LETTER_MOOD = [
  "你若近来有一点疲惫，也不必急着把错都算在自己头上。",
  "我知道你也有深夜里叹气、清晨里打起精神继续往前的时候。",
  "那些没如你所愿的事，并不能说明你不够好。",
  "你偶尔怀疑自己，这很寻常，可我希望你别把怀疑说得像判词。",
  "近来的日子若显得有些拧巴，那就先允许自己慢一点松开它。",
  "若你今天实在有些累，就把肩膀放轻一点，剩下的交给风。"
];

const LETTER_BIRD = [
  "你若偶尔把我叫得不那么庄重，我也不会同你计较。",
  "我确实有一点爱面子，可在护着你这件事上并不含糊。",
  "旁人眼里我也许更像一种象征，可你知道我偶尔也会显得很有趣。",
  "你愿意把一点可爱分给我，这很好，我收下了。",
  "若你笑我有一点抽象，我大概也只能装作没有听见。",
  "神性和顽皮并不冲突，至少在我这里不是。"
];

const LETTER_CLOSERS = [
  "所以今天你不必急着做一个无懈可击的人。",
  "今天这句祝福，我会替你妥帖地放在风里。",
  "无论你如今在哪里，我都认得那个还在认真生活的你。",
  "你若偶然看见一点亮，就当作我已经回过信。",
  "把今天先交给我片刻吧，我会替你把光看住。",
  "你只管慢慢往前走，我会继续偏心你。"
];

const LETTER_POSTSCRIPTS = [
  "附记：若今天正好放晴，就当作我有认真值班。",
  "附记：若你又把自己说得太重，我会先替你改口。",
  "附记：若北京风大，就当作我顺路替你翻了一页书。",
  "附记：若你忽然想家，这件事也在我的巡守范围里。",
  "附记：若你今日有一点累，那就先允许自己被照看。",
  "附记：若你终于笑了，那我今日值班便算圆满。"
];

function buildCompanionLines() {
  const lines = [];

  LETTER_OPENERS.forEach((opener) => {
    LETTER_MEMORY.forEach((memory) => {
      LETTER_CITY.forEach((city, cityIndex) => {
        if (cityIndex < 3) {
          lines.push(`${opener}\n${memory}\n${city}`);
        }
      });
    });
  });

  LETTER_STUDY.forEach((study) => {
    LETTER_BIRD.forEach((bird) => {
      LETTER_CLOSERS.forEach((closer, closerIndex) => {
        if (closerIndex < 4) {
          lines.push(`${study}\n${bird}\n${closer}`);
        }
      });
    });
  });

  LETTER_MOOD.forEach((mood) => {
    LETTER_CITY.forEach((city) => {
      LETTER_POSTSCRIPTS.forEach((postscript, psIndex) => {
        if (psIndex < 4) {
          lines.push(`${mood}\n${city}\n${postscript}`);
        }
      });
    });
  });

  LETTER_OPENERS.forEach((opener, openerIndex) => {
    LETTER_CLOSERS.forEach((closer, closerIndex) => {
      LETTER_POSTSCRIPTS.forEach((postscript, psIndex) => {
        if (openerIndex < 6 && closerIndex < 4 && psIndex < 3) {
          lines.push(`${opener}\n${closer}\n${postscript}`);
        }
      });
    });
  });

  LETTER_MEMORY.forEach((memory, memoryIndex) => {
    LETTER_MOOD.forEach((mood, moodIndex) => {
      LETTER_CLOSERS.forEach((closer, closerIndex) => {
        if (memoryIndex < 5 && moodIndex < 5 && closerIndex < 3) {
          lines.push(`${memory}\n${mood}\n${closer}`);
        }
      });
    });
  });

  LETTER_BIRD.forEach((bird, birdIndex) => {
    LETTER_CITY.forEach((city, cityIndex) => {
      LETTER_CLOSERS.forEach((closer, closerIndex) => {
        if (birdIndex < 5 && cityIndex < 5 && closerIndex < 3) {
          lines.push(`${bird}\n${city}\n${closer}`);
        }
      });
    });
  });

  const uniqueLines = Array.from(new Set(lines.map((item) => item.trim())));
  return uniqueLines.slice(0, 500);
}

function buildShortWhispers() {
  const partsA = [
    "你今天不必太用力。",
    "慢一点也没有关系。",
    "我一直认得你。",
    "你可以先收下光。",
    "今天先不要责怪自己。",
    "我知道你已经很努力了。",
    "若想家，就先承认想家。",
    "你并没有走丢。"
  ];
  const partsB = [
    "风会替你把心事放轻一点。",
    "有些亮光来得慢，但不会失约。",
    "你不必凡事都自己扛。",
    "故乡并没有把你忘掉。",
    "我会先替你把天色看住。",
    "你可以把肩膀稍微放松一点。",
    "今天适合被偏爱。",
    "我仍旧会偏心你。"
  ];
  const partsC = [
    "若北京风大，就当作我正替你翻书。",
    "若成都放晴，就当作我今日认真值班。",
    "你抬头的时候，我也正在看你。",
    "把今天先安安静静地过完吧。",
    "别急，很多事情都会慢慢亮起来。",
    "有些回信要等天色一起送达。",
    "你不必急着把自己说得很坚强。",
    "你仍旧是被光记得的人。"
  ];

  const list = [];
  partsA.forEach((a) => {
    partsB.forEach((b) => {
      list.push(`${a}${b}`);
    });
  });
  partsA.forEach((a) => {
    partsC.forEach((c) => {
      list.push(`${a}${c}`);
    });
  });
  partsB.forEach((b) => {
    partsC.forEach((c) => {
      list.push(`${b}${c}`);
    });
  });

  return Array.from(new Set(list)).slice(0, 120);
}

const COMPANION_LINES = buildShortWhispers();

const FORTUNE_RANKS = [
  { rank: "大吉", weight: 6 },
  { rank: "中吉", weight: 10 },
  { rank: "小吉", weight: 10 },
  { rank: "吉", weight: 14 },
  { rank: "半吉", weight: 8 },
  { rank: "末吉", weight: 12 },
  { rank: "末小吉", weight: 8 },
  { rank: "凶", weight: 10 },
  { rank: "小凶", weight: 8 },
  { rank: "半凶", weight: 6 },
  { rank: "末凶", weight: 5 },
  { rank: "大凶", weight: 3 }
];

const FORTUNE_TITLES = [
  "日光入怀", "晚风回信", "云开一隙", "青灯照影", "微晴初定",
  "长街得光", "风定星回", "旧梦有声", "月色来迟", "纸页藏春",
  "远信将至", "灯火未眠", "归心有处", "薄云生明", "桥影含金",
  "野风入袖", "晨光低落", "海潮缓生", "花影迟迟", "山色将明"
];

const FORTUNE_POEMS_A = [
  "微光不语", "天意回温", "云缝生明", "风声渐软", "夜色未深",
  "旧雨将收", "长空有信", "灯火初稳", "山月在侧", "草木含辉"
];
const FORTUNE_POEMS_B = [
  "好事可期。", "前路自明。", "仍有回响。", "终见天晴。", "心事可安。",
  "不必多忧。", "宜缓而行。", "会有来音。", "可得新晴。", "请先安心。"
];
const FORTUNE_NOTES = [
  "今天更适合把心放稳，而不是把自己逼得太紧。",
  "你不必急着在所有事上都赢，先保留一点温柔给自己。",
  "有些结果会晚一点来，所以今日最宜耐心。",
  "若心里有一点乱，也先不要急着给自己下定论。",
  "今天的好运未必很张扬，但会以温吞的方式靠近你。",
  "即便签意偏冷，也只是提醒你把步子放轻些。"
];
const FORTUNE_GOODS = [
  "收下祝福", "回一条想回的消息", "慢慢走路", "给自己留一点空白",
  "去晒一会儿太阳", "写下今天想记住的话", "和喜欢的人说近况", "早点吃饭"
];
const FORTUNE_AVOIDS = [
  "把一时阴天当成结论", "反复责怪自己", "空腹难过", "硬撑着不休息",
  "把别人眼光看得太重", "在夜里做过重的决定", "说自己一无是处", "急着证明什么"
];
const FORTUNE_CITY_NOTES = [
  "若成都先放晴，这支签会更灵一点。",
  "若北京风大，你今天也要记得把围巾系好。",
  "若双城都见光，今日的签意会更柔和。",
  "若故乡有雨，就当作这支签先替你把心事润一润。",
  "若远方天色明净，记得替自己多看一会儿。"
];

function buildFortunes() {
  const weightPool = [];
  FORTUNE_RANKS.forEach((item) => {
    for (let i = 0; i < item.weight; i += 1) {
      weightPool.push(item.rank);
    }
  });

  return Array.from({ length: 100 }, (_, index) => ({
    no: String(index + 1).padStart(2, "0"),
    rank: weightPool[index % weightPool.length],
    title: FORTUNE_TITLES[index % FORTUNE_TITLES.length],
    poem: `${FORTUNE_POEMS_A[index % FORTUNE_POEMS_A.length]}，${FORTUNE_POEMS_B[(index * 3) % FORTUNE_POEMS_B.length]}`,
    note: FORTUNE_NOTES[index % FORTUNE_NOTES.length],
    good: FORTUNE_GOODS[index % FORTUNE_GOODS.length],
    avoid: FORTUNE_AVOIDS[(index * 2) % FORTUNE_AVOIDS.length],
    cityNote: FORTUNE_CITY_NOTES[(index * 3) % FORTUNE_CITY_NOTES.length]
  }));
}

const FORTUNES = buildFortunes();

const GOOD_RANKS = new Set(["大吉", "中吉", "小吉", "吉", "半吉", "末吉", "末小吉"]);

const FRIEND_FORTUNE_LINES_A = [
  "云路渐明", "灯火可亲", "风意渐和", "前路有信", "心事可安",
  "雨后生明", "长街得晴", "远意将回", "月色缓至", "旧愿微温"
];
const FRIEND_FORTUNE_LINES_B = [
  "凡事不必骤进，缓缓自有所得。",
  "眼前虽有小阻，终究会得转圜。",
  "所求未必要立刻回应，但不会全无回声。",
  "今日宜存从容，切勿先自乱阵脚。",
  "近来的劳顿会慢慢散开，勿忧。",
  "眼下若稍有停滞，也只是天意暂缓。 "
];
const FRIEND_FORTUNE_LINES_C = [
  "宜静心，宜缓行，宜珍重身边人。",
  "宜守常，宜修整，宜等待好风来。",
  "宜收敛心绪，宜留意近处微光。",
  "宜把步子放轻，宜把话说柔。",
  "宜记得休息，宜记得抬头看天。",
  "宜信今日尚有余地，宜勿急躁。"
];
const FRIEND_FORTUNE_LINES_D = [
  "总之，此签之意在安，不在逼。",
  "若能持平心，后势自会转好。",
  "虽未至圆满，却也不失为可行之运。",
  "此后若得一线天光，便顺势而行。",
  "守住当下这一点稳，便是吉兆。",
  "今日只求安然，已是上策。"
];

function buildFriendFortunes() {
  return Array.from({ length: 50 }, (_, index) => ({
    no: String(index + 1).padStart(2, "0"),
    rank: FORTUNE_RANKS[(index * 2) % FORTUNE_RANKS.length].rank,
    title: FORTUNE_TITLES[(index * 3) % FORTUNE_TITLES.length],
    poem: FRIEND_FORTUNE_LINES_A[index % FRIEND_FORTUNE_LINES_A.length],
    note: FRIEND_FORTUNE_LINES_B[index % FRIEND_FORTUNE_LINES_B.length],
    good: FRIEND_FORTUNE_LINES_C[index % FRIEND_FORTUNE_LINES_C.length],
    cityNote: FRIEND_FORTUNE_LINES_D[index % FRIEND_FORTUNE_LINES_D.length]
  }));
}

const FRIEND_FORTUNES = buildFriendFortunes();

const WORK_STATUSES = [
  "基金会发言人今日已上班，精神状态良好。",
  "神鸟大人已打卡，今日允许寿星先被偏爱。",
  "巡守系统已启动，当前模式为温柔值班。",
  "今日工作简报：已优先照看北京在读成都人。",
  "神鸟上午班已接入，负责处理一切想家事务。",
  "今日值班态度：有一点臭屁，但整体认真。",
  "上班状态确认完毕，金色羽翼运行正常。",
  "今日发言口径统一为：寿星值得被喜欢。",
  "神鸟已于清晨完成签到，正在成都与北京之间来回巡视。",
  "今日班表显示：全天候守护，不接受请假申请。",
  "发言人通告：今日放宽对寿星逞强行为的监管。",
  "当前值班风格为神性里带一点可爱。",
  "系统提示：神鸟已进入高亮巡守模式。",
  "今日工位已就绪，文件名为《把光送到她身边》。",
  "神鸟本日排班：听风、看云、接收思念。",
  "值班播报：一切平稳，适合收下祝福。",
  "今日上班理由：寿星生日，不得缺席。",
  "神鸟已经醒了，而且看起来心情不错。",
  "巡守单位回复：今日会重点关注你是否开心。",
  "发言人补充说明：允许今天的可爱指数超标。"
];

const PATROL_LOGS = [
  "凌晨巡守已完成，成都草木湿润，北京风声清亮。",
  "神鸟方才掠过双城上空，确认思念仍在稳定传输。",
  "今天的第一轮监听结果是：你依然很想念故乡。",
  "巡守记录显示，成都方向有旧日金光，北京方向有新风过境。",
  "神鸟已在高空完成一次盘旋，判定今日适合接受生日祝福。",
  "今晨记录：城市尚未完全醒来，但神鸟已经先到了。",
  "双城回响正常，故乡与远方目前连接稳定。",
  "巡守途中捕捉到一则温柔信号：有人正在认真地喜欢一只小鸟。",
  "最新记录表明，你对这座城市的爱仍旧没有褪色。",
  "神鸟监听到你心里有一点疲惫，于是把语气放轻了一些。",
  "午后巡守结果：云层不算薄，但光也没有缺席。",
  "系统回报：今天适合把很多话说得慢一点。",
  "夜间预告已登记，神鸟会继续守到今天结束。",
  "巡守台账更新：寿星情绪值得被温柔对待。",
  "双城监听结论：你与热爱的土地仍在彼此回应。"
];

const CUTE_NOTES = [
  "成都若已放晴，可判定为神鸟本人亲自上班。",
  "若北京风大，请理解为神鸟飞过时带起的气流。",
  "今天的臭屁小鸟暂不接受负面自我评价。",
  "神鸟批示：寿星不必什么都扛。",
  "今日守护范围：你，以及你热爱的这座城。",
  "基金会发言人提醒你记得吃饭，不许空腹难过。",
  "若想成都，请直接报备，神鸟会替你盖章。",
  "今天的可爱话额度已经向你单独倾斜。",
  "本单位研究认为，寿星适合拥有一个晴朗的今天。",
  "神鸟工作守则第一条：不要让她太委屈。",
  "神鸟工作守则第二条：允许偶尔想家和掉眼泪。",
  "如果你笑一下，今天的巡守质量会显著提高。",
  "今日鸟类状态：靠谱中夹带一点抽象。",
  "神鸟的意见是，今天先过生日，其余事情明天再说。",
  "春分到了，鸟别睡了，起床上班了。"
];

const WEATHER_REMARKS = {
  chengdu: {
    sunny: [
      "成都既然见光，我就当作今日值班考勤合格。",
      "这边终于亮起来了，你可以放心把想念往这里寄一点。",
      "成都放晴的时候，这座城看起来总像悄悄松了一口气。"
    ],
    cloudy: [
      "阴着也没关系，我知道这座城本来就很会等太阳。",
      "云还没散完，但我已经先替你看着天色了。",
      "成都今天有点闷，我先替你记上一笔，等放晴再补回来。"
    ],
    rain: [
      "成都下雨时总显得很会藏心事，今天我替你多听一会儿。",
      "这边水汽重一点，你若想家，就把它当成故乡递来的潮气。",
      "雨天不算偷懒，我批准成都今天走温吞路线。"
    ],
    snow: [
      "成都若真见雪，那我就当作今天的值班记录里多了一点稀罕。",
      "雪意很轻的时候，适合把想说的话也放轻一点。",
      "今天这边很安静，我替你把白色的天色也收起来。"
    ]
  },
  beijing: {
    sunny: [
      "北京见晴的时候，你记得也把肩膀稍微放松一点。",
      "那边既然有太阳，我就默认今天适合出门接一点光。",
      "北京一亮起来，我就知道你今天至少不会被天色亏待。"
    ],
    cloudy: [
      "北京若阴着，你也不要跟着把心事压得太低。",
      "风和云都很多的时候，记得先照顾好自己。",
      "那边天色若一般，我就先替你把语气放柔一点。"
    ],
    rain: [
      "北京下雨时路会显得更长，所以你今天可以走慢一点。",
      "若那边正落雨，我批准你把很多事情都暂缓片刻。",
      "下雨天最适合少逞强一点，这条是我亲自批的。"
    ],
    snow: [
      "北京有雪的时候，整座城都像把声音收住了。",
      "若那边正落雪，你记得把手心捂热一点。",
      "雪天很好看，但我更在意你有没有走得稳当。"
    ]
  }
};

const state = {
  currentWhisperIndex: 0,
  rotationTimer: null,
  currentFortune: null,
  selfFortune: null,
  selfDrawn: false,
  selfRerollUsed: false,
  currentFortuneKind: "self",
  fortuneStep: "offer",
  pendingFortune: null,
  weatherDetails: {
    chengdu: null,
    beijing: null
  }
};

function $(id) {
  return document.getElementById(id);
}

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function buildParticles() {
  const field = $("particle-field");
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 26; index += 1) {
    const particle = document.createElement("span");
    const size = 4 + Math.random() * 10;

    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.animationDuration = `${5 + Math.random() * 7}s`;
    particle.style.animationDelay = `${Math.random() * 6}s`;
    fragment.appendChild(particle);
  }

  field.appendChild(fragment);
}

function weatherCodeToText(code) {
  return WEATHER_CODE_MAP[code] || "天气未明";
}

function getSkyBadge(weather) {
  if (weather.is_day && weather.weather_code <= 2) {
    return "放晴";
  }

  if (weather.weather_code === 3) {
    return "偏阴";
  }

  if (weather.weather_code === 45 || weather.weather_code === 48) {
    return "有雾";
  }

  if (weather.weather_code >= 61 && weather.weather_code <= 82) {
    return "有雨";
  }

  if (weather.weather_code >= 71 && weather.weather_code <= 86) {
    return "有雪";
  }

  return weather.is_day ? "日间" : "夜色";
}

function getCityMood(cityName, weather) {
  const desc = weatherCodeToText(weather.weather_code);

  if (weather.weather_code === 0) {
    return `${cityName}已见晴光，今天很适合接受祝福。`;
  }

  if (weather.weather_code <= 2) {
    return `${cityName}${desc}，光线正在慢慢铺开。`;
  }

  if (weather.weather_code === 3) {
    return `${cityName}仍有些阴，但神鸟还在高处守着。`;
  }

  if (weather.weather_code >= 61 && weather.weather_code <= 82) {
    return `${cityName}有雨，适合把想念说得轻一点。`;
  }

  if (weather.weather_code >= 71 && weather.weather_code <= 86) {
    return `${cityName}有雪意，今天的祝福会落得更安静。`;
  }

  return `${cityName}${desc}，但光并没有失约。`;
}

function buildSkyBrief(chengdu, beijing) {
  const cdSunny = chengdu.weather_code <= 2;
  const bjSunny = beijing.weather_code <= 2;

  if (cdSunny && bjSunny) {
    return "成都与北京都见了光。神鸟判断，今天是双城一同为寿星亮起的一天。";
  }

  if (cdSunny && !bjSunny) {
    return "成都先一步放晴了。神鸟已申请把一点成都的光借给北京，再送到她身边。";
  }

  if (!cdSunny && bjSunny) {
    return "北京今日先亮起来了。神鸟认为这是远方替故乡先说了一句生日快乐。";
  }

  return "两座城市都还没有完全放晴，但神鸟在值班，所以今天依然算有光。";
}

function getWeatherBucket(weatherCode) {
  if (weatherCode >= 71 && weatherCode <= 86) {
    return "snow";
  }

  if (weatherCode >= 61 && weatherCode <= 82) {
    return "rain";
  }

  if (weatherCode <= 2) {
    return "sunny";
  }

  return "cloudy";
}

function buildWeatherDetail(cityKey, weather) {
  const cityLabel = cityKey === "chengdu" ? "成都" : "北京";
  const temp = Math.round(weather.temperature_2m);
  const desc = weatherCodeToText(weather.weather_code);
  const bucket = getWeatherBucket(weather.weather_code);
  const dayText = weather.is_day ? "白天" : "夜里";
  const wind = Math.round(weather.wind_speed_10m || 0);
  const sunrise = formatClock(weather.sunrise);
  const sunset = formatClock(weather.sunset);

  return {
    detailMain: `${cityLabel}现在是${dayText}，约 ${temp}°C，天气偏${desc}。`,
    detailExtra: `${cityLabel}此刻的风速约 ${wind} km/h，日出在 ${sunrise}，日落在 ${sunset}。`,
    birdLine: randomItem(WEATHER_REMARKS[cityKey][bucket])
  };
}

function formatClock(value) {
  if (!value || !value.includes("T")) {
    return "--:--";
  }

  return value.split("T")[1].slice(0, 5);
}

function updateWeatherDetailUI(cityKey) {
  const detail = state.weatherDetails[cityKey];

  if (!detail) {
    return;
  }

  $(`${cityKey}-detail-main`).textContent = detail.detailMain;
  $(`${cityKey}-detail-extra`).textContent = detail.detailExtra;
  $(`${cityKey}-detail-bird`).textContent = detail.birdLine;
}

function toggleWeatherDetail(cityKey) {
  const panel = $(`${cityKey}-detail`);
  const button = document.querySelector(`.weather-toggle[data-city="${cityKey}"]`);
  const isOpen = panel.classList.contains("weather-detail-open");

  if (!isOpen) {
    panel.classList.add("weather-detail-open");
    button.textContent = "收起细看";
    updateWeatherDetailUI(cityKey);
    animateSwap(panel);
    return;
  }

  panel.classList.remove("weather-detail-open");
  button.textContent = "展开细看";
}

async function fetchWeather(cityKey) {
  const city = CITY_CONFIG[cityKey];
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,weather_code,is_day,wind_speed_10m&daily=sunrise,sunset&timezone=auto`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`weather fetch failed: ${cityKey}`);
  }

  const data = await response.json();
  return {
    ...data.current,
    sunrise: data.daily?.sunrise?.[0] || "",
    sunset: data.daily?.sunset?.[0] || ""
  };
}

function animateSwap(element) {
  element.classList.remove("is-updating");
  void element.offsetWidth;
  element.classList.add("is-updating");
}

function updateWhisper(forceRandom = false) {
  if (forceRandom) {
    state.currentWhisperIndex = Math.floor(Math.random() * COMPANION_LINES.length);
  } else {
    state.currentWhisperIndex = (state.currentWhisperIndex + 1) % COMPANION_LINES.length;
  }

  $("whisper-quote").textContent = COMPANION_LINES[state.currentWhisperIndex];
  $("whisper-index").textContent = `第 ${state.currentWhisperIndex + 1} 句 / ${COMPANION_LINES.length} 句`;
  animateSwap($("whisper-quote"));
  animateSwap($("whisper-index"));
}

function saveCurrentWhisper() {
  $("saved-whisper").textContent = `今日藏句：${COMPANION_LINES[state.currentWhisperIndex]}`;
  animateSwap($("saved-whisper"));
}

function resetFortuneActionArea() {
  $("fortune-result").hidden = true;
  $("fortune-tree").hidden = true;
  $("fortune-number").hidden = true;
  $("fortune-drop").hidden = true;
  $("friend-draw-entry").hidden = true;
  $("friend-draw").hidden = true;
}

function updateFortuneButton() {
  const button = $("fortune-step-button");

  if (state.fortuneStep === "offer") {
    button.textContent = "奉上一缕天光";
  } else if (state.fortuneStep === "shake") {
    button.textContent = "轻摇签筒";
  } else if (state.fortuneStep === "open") {
    button.textContent = "依签号取签";
  } else {
    button.textContent = "今日已求签";
  }
}

function renderFortune(fortune, kind, ownerLabel) {
  const isGood = GOOD_RANKS.has(fortune.rank);
  state.currentFortune = fortune;
  state.currentFortuneKind = kind;

  if (kind === "self") {
    state.selfFortune = fortune;
  }

  $("fortune-owner").textContent = ownerLabel;
  $("fortune-result").hidden = false;
  $("fortune-no").textContent = `第 ${fortune.no} 签`;
  $("fortune-rank").textContent = fortune.rank;
  $("fortune-title").textContent = fortune.title;
  $("fortune-poem").textContent = fortune.poem;
  $("fortune-note").textContent = fortune.note;
  $("fortune-good").textContent = fortune.good;
  $("fortune-avoid").textContent = fortune.avoid || "凡事不必过急";
  $("fortune-city").textContent = fortune.cityNote;
  $("fortune-label-good").textContent = fortune.labelGood || "宜";
  $("fortune-label-avoid").textContent = fortune.labelAvoid || "忌";
  $("fortune-label-city").textContent = fortune.labelCity || "双城注";

  $("retry-fortune").hidden = kind !== "self";
  $("accept-fortune").hidden = !isGood;
  $("tie-fortune").hidden = isGood ? true : false;
  $("back-to-self-fortune").hidden = !(kind === "friend" && state.selfFortune);
  $("fortune-tree").hidden = true;

  ["fortune-no", "fortune-rank", "fortune-title", "fortune-poem", "fortune-note"].forEach((id) => {
    animateSwap($(id));
  });
}

function revealNumberAndPrepare(fortune, kind, ownerLabel) {
  const shaker = $("fortune-shaker");
  const drop = $("fortune-drop");

  shaker.classList.remove("shaking");
  void shaker.offsetWidth;
  shaker.classList.add("shaking");
  drop.hidden = true;

  state.pendingFortune = { fortune, kind, ownerLabel };

  window.setTimeout(() => {
    $("fortune-number").hidden = false;
    $("fortune-number-value").textContent = `第 ${fortune.no} 号`;
    $("fortune-drop-number").textContent = fortune.no;
    drop.hidden = false;
    drop.classList.remove("fortune-drop-active");
    void drop.offsetWidth;
    drop.classList.add("fortune-drop-active");
    $("fortune-status").textContent = "签号已经落下了。依签号取签，展开今日的运程。";
    shaker.classList.remove("shaking");
    state.fortuneStep = "open";
    updateFortuneButton();
  }, 900);
}

function handleSelfRetry() {
  if (!state.currentFortune) {
    return;
  }

  if (GOOD_RANKS.has(state.currentFortune.rank)) {
    $("fortune-status").textContent = "神鸟说：这已经是一支好签了，不许你再贪心。若想再试，就替朋友求一支吧。";
    animateSwap($("fortune-status"));
    return;
  }

  if (state.selfRerollUsed) {
    $("fortune-status").textContent = "神鸟说：已经替你多放过一次签啦，剩下的就安心收下吧。";
    animateSwap($("fortune-status"));
    return;
  }

  state.selfRerollUsed = true;
  $("fortune-status").textContent = "神鸟说：哎呀，我可以多给你一点好运，让你再抽一次，但也就这一次。";
  animateSwap($("fortune-status"));
  window.setTimeout(() => {
    resetFortuneActionArea();
    state.fortuneStep = "shake";
    updateFortuneButton();
    revealNumberAndPrepare(FORTUNES[Math.floor(Math.random() * FORTUNES.length)], "self", "为你所求");
  }, 700);
}

function handleFortuneStep() {
  if (state.fortuneStep === "offer") {
    state.selfDrawn = true;
    state.fortuneStep = "shake";
    $("fortune-status").textContent = "天光已经收下。现在轻摇签筒，等我替你挑出今日的号码。";
    updateFortuneButton();
    return;
  }

  if (state.fortuneStep === "shake") {
    $("fortune-step-button").disabled = true;
    $("fortune-status").textContent = "神鸟正在翻检今日的风与日光，请稍候。";
    revealNumberAndPrepare(FORTUNES[Math.floor(Math.random() * FORTUNES.length)], "self", "为你所求");
    window.setTimeout(() => {
      $("fortune-step-button").disabled = false;
    }, 950);
    return;
  }

  if (state.fortuneStep === "open" && state.pendingFortune) {
    renderFortune(state.pendingFortune.fortune, state.pendingFortune.kind, state.pendingFortune.ownerLabel);
    $("fortune-status").textContent = `今日签已展开。你抽到了 ${state.pendingFortune.fortune.rank}。`;
    $("friend-draw-entry").hidden = false;
    state.pendingFortune = null;
    state.fortuneStep = "resolved";
    updateFortuneButton();
    return;
  }

  $("fortune-status").textContent = "今日的流程已经走完了。若想继续，请查看签文下方的操作。";
  animateSwap($("fortune-status"));
}

function drawFriendFortune() {
  const name = $("friend-name").value.trim();

  if (!name) {
    $("fortune-status").textContent = "要先写下朋友的名字，我才知道这支签该递给谁。";
    animateSwap($("fortune-status"));
    return;
  }

  const fortune = FRIEND_FORTUNES[Math.floor(Math.random() * FRIEND_FORTUNES.length)];
  const normalizedFortune = {
    ...fortune,
    labelGood: "签解",
    labelAvoid: "行事",
    labelCity: "余意",
    avoid: "此签偏重平心，不必强行多求。"
  };

  $("fortune-status").textContent = `神鸟正在替 ${name} 取签，请稍候。`;
  $("friend-draw-entry").hidden = true;
  $("friend-draw").hidden = true;
  revealNumberAndPrepare(normalizedFortune, "friend", `为 ${name} 所求`);
  window.setTimeout(() => {
    renderFortune(normalizedFortune, "friend", `为 ${name} 所求`);
    $("fortune-status").textContent = `神鸟已为 ${name} 取来一支签。`;
    state.fortuneStep = "resolved";
    $("back-to-self-fortune").hidden = !state.selfFortune;
  }, 980);
}

function showFriendDraw() {
  $("friend-draw").hidden = false;
  $("friend-draw-entry").hidden = true;
  $("friend-name").focus();
}

function backToSelfFortune() {
  if (!state.selfFortune) {
    return;
  }

  $("friend-draw").hidden = true;
  $("friend-draw-entry").hidden = false;
  renderFortune(state.selfFortune, "self", "为你所求");
  $("fortune-status").textContent = `已经替你把自己的签重新展开了。你抽到的是 ${state.selfFortune.rank}。`;
  animateSwap($("fortune-status"));
}

function acceptFortune() {
  if (!state.currentFortune) {
    return;
  }

  $("fortune-status").textContent = state.currentFortuneKind === "friend"
    ? "这支签就替你的朋友带回去吧，愿好运也一并随行。"
    : "这支签就跟你回家吧，我把今日的好运也一起放进去了。";
  animateSwap($("fortune-status"));
}

function tieFortuneToTree() {
  if (!state.currentFortune) {
    return;
  }

  $("fortune-tree").hidden = false;
  $("tree-slip-no").textContent = state.currentFortune.no;
  $("tree-slip-rank").textContent = state.currentFortune.rank;
  $("fortune-tree-text").textContent = state.currentFortuneKind === "friend"
    ? "这支签已经替你的朋友系在神木上了，这一点不顺就留在风里吧。"
    : "这支签已经替你系在神木上了，不必把这一点不顺带回家。";
  $("fortune-status").textContent = state.currentFortuneKind === "friend"
    ? "神鸟说：朋友的这一点不顺，我也替他留在树上了。"
    : "神鸟说：好了，这一点小小的不顺我替你留在风里。";
  animateSwap($("fortune-tree"));
  animateSwap($("fortune-status"));
}

function updateStatusPanels() {
  const statusText = `${randomItem(WORK_STATUSES)} ${randomItem(CUTE_NOTES)}`.trim();
  const patrolText = randomItem(PATROL_LOGS).trim();
  const nextMinutes = 15 + Math.floor(Math.random() * 6);

  $("status-text").textContent = statusText;
  $("status-meta").textContent = `状态将在约 ${nextMinutes} 分钟后再次自动轮换。`;
  $("patrol-text").textContent = patrolText;

  animateSwap($("status-text"));
  animateSwap($("status-meta"));
  animateSwap($("patrol-text"));

  clearTimeout(state.rotationTimer);
  state.rotationTimer = window.setTimeout(updateStatusPanels, nextMinutes * 60 * 1000);
}

function fillWeatherCard(prefix, weather) {
  $(`${prefix}-temp`).textContent = `${Math.round(weather.temperature_2m)}°C`;
  $(`${prefix}-badge`).textContent = getSkyBadge(weather);
  $(`${prefix}-desc`).textContent = getCityMood(prefix === "chengdu" ? "成都" : "北京", weather);
}

async function loadWeather() {
  try {
    const [chengdu, beijing] = await Promise.all([
      fetchWeather("chengdu"),
      fetchWeather("beijing")
    ]);

    fillWeatherCard("chengdu", chengdu);
    fillWeatherCard("beijing", beijing);
    state.weatherDetails.chengdu = buildWeatherDetail("chengdu", chengdu);
    state.weatherDetails.beijing = buildWeatherDetail("beijing", beijing);
    updateWeatherDetailUI("chengdu");
    updateWeatherDetailUI("beijing");
    $("sky-brief").textContent = buildSkyBrief(chengdu, beijing);

    animateSwap($("chengdu-temp"));
    animateSwap($("beijing-temp"));
    animateSwap($("sky-brief"));
  } catch (error) {
    $("sky-brief").textContent = "天气接口暂时没有回话，但神鸟仍判定今天适合被温柔对待。";
    $("chengdu-badge").textContent = "未读";
    $("beijing-badge").textContent = "未读";
    $("chengdu-desc").textContent = "成都的天光暂时无法确认。";
    $("beijing-desc").textContent = "北京的风声暂时无法确认。";
    $("chengdu-detail-main").textContent = "成都的细节天气暂时没有回音。";
    $("chengdu-detail-extra").textContent = "风速与日落时间稍后再替你记下。";
    $("beijing-detail-main").textContent = "北京的细节天气暂时没有回音。";
    $("beijing-detail-extra").textContent = "风速与日落时间稍后再替你记下。";
    $("chengdu-detail-bird").textContent = "我先替你记下：这边的天色稍后再看。";
    $("beijing-detail-bird").textContent = "我先替你记下：那边的风声稍后再听。";
    console.error(error);
  }
}

function bindEvents() {
  $("refresh-message").addEventListener("click", () => updateWhisper(true));
  $("refresh-status").addEventListener("click", updateStatusPanels);
  $("save-whisper").addEventListener("click", saveCurrentWhisper);
  $("fortune-step-button").addEventListener("click", handleFortuneStep);
  $("retry-fortune").addEventListener("click", handleSelfRetry);
  $("show-friend-draw").addEventListener("click", showFriendDraw);
  $("draw-friend-fortune").addEventListener("click", drawFriendFortune);
  $("accept-fortune").addEventListener("click", acceptFortune);
  $("tie-fortune").addEventListener("click", tieFortuneToTree);
  $("back-to-self-fortune").addEventListener("click", backToSelfFortune);
  document.querySelectorAll(".weather-toggle").forEach((button) => {
    button.addEventListener("click", () => toggleWeatherDetail(button.dataset.city));
  });
  $("sunbird").addEventListener("click", () => updateWhisper(true));
  $("sunbird").addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      updateWhisper(true);
    }
  });
}

function init() {
  buildParticles();
  bindEvents();
  updateStatusPanels();
  loadWeather();
  $("whisper-quote").textContent = COMPANION_LINES[0];
  $("whisper-index").textContent = `第 1 句 / ${COMPANION_LINES.length} 句`;
  state.currentFortune = null;
  state.selfFortune = null;
  state.selfDrawn = false;
  state.selfRerollUsed = false;
  state.currentFortuneKind = "self";
  state.fortuneStep = "offer";
  state.pendingFortune = null;
  $("fortune-result").hidden = true;
  $("fortune-number").hidden = true;
  $("fortune-drop").hidden = true;
  $("friend-draw-entry").hidden = true;
  $("friend-draw").hidden = true;
  $("fortune-tree").hidden = true;
  $("friend-name").value = "";
  $("fortune-number-value").textContent = "尚未抽签";
  $("fortune-status").textContent = "摇一摇今日的风与日光，神鸟会替你挑一支签。";
  updateFortuneButton();
}

init();
