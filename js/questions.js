const questions = [
  // R (Realistic) - 现实型 - 6题
  {
    id: 1,
    dimension: "R",
    question: "我喜欢使用工具修理或组装东西",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 2,
    dimension: "R",
    question: "动手操作比纯粹的理论分析更让我有成就感",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 3,
    dimension: "R",
    question: "我愿意在户外工作，即使环境比较艰苦",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 4,
    dimension: "R",
    question: "我喜欢看说明书或教程来学习如何操作机器",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 5,
    dimension: "R",
    question: "我享受烹饪、编织或手工制作的过程",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 6,
    dimension: "R",
    question: "我更愿意从事需要实际技能而不是口头表达能力的工作",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },

  // I (Investigative) - 研究型 - 6题
  {
    id: 7,
    dimension: "I",
    question: "我喜欢研究事物的运作原理，追根究底",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 8,
    dimension: "I",
    question: "我享受解决复杂问题带来的挑战",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 9,
    dimension: "I",
    question: "我经常阅读科普文章或观看纪录片",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 10,
    dimension: "I",
    question: "我喜欢独立思考胜过团队讨论",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 11,
    dimension: "I",
    question: "我对数据分析或统计有天然的兴趣",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 12,
    dimension: "I",
    question: "我愿意花时间深入研究一个感兴趣的主题",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },

  // A (Artistic) - 艺术型 - 6题
  {
    id: 13,
    dimension: "A",
    question: "我经常有创意性的想法或灵感",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 14,
    dimension: "A",
    question: "我欣赏具有美感和设计感的事物",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 15,
    dimension: "A",
    question: "我更喜欢自由灵活的工作环境而非固定流程",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 16,
    dimension: "A",
    question: "我有某种形式的艺术爱好（如绘画、音乐、写作等）",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 17,
    dimension: "A",
    question: "我倾向于用创意的方式表达自己的想法",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 18,
    dimension: "A",
    question: "规则和约束会让我感到受限",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },

  // S (Social) - 社会型 - 6题
  {
    id: 19,
    dimension: "S",
    question: "帮助他人解决问题让我感到满足",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 20,
    dimension: "S",
    question: "我善于倾听他人的想法和感受",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 21,
    dimension: "S",
    question: "我享受与人交流和分享知识的过程",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 22,
    dimension: "S",
    question: "我愿意花时间教导或培训他人",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 23,
    dimension: "S",
    question: "我关心社会问题，愿意为公共利益出力",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 24,
    dimension: "S",
    question: "建立和维护人际关系对我很重要",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },

  // E (Enterprising) - 企业型 - 5题
  {
    id: 25,
    dimension: "E",
    question: "我喜欢领导和影响他人",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 26,
    dimension: "E",
    question: "我乐于说服他人接受我的观点",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 27,
    dimension: "E",
    question: "我对创业或管理有自己的想法和野心",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 28,
    dimension: "E",
    question: "我喜欢竞争和追求卓越",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 29,
    dimension: "E",
    question: "我相信自己有能力影响他人做出改变",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },

  // C (Conventional) - 常规型 - 6题
  {
    id: 30,
    dimension: "C",
    question: "我注重细节，善于处理繁琐的事务",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 31,
    dimension: "C",
    question: "我喜欢有明确规则和流程的工作",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 32,
    dimension: "C",
    question: "我善于整理和归档文件资料",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 33,
    dimension: "C",
    question: "我更倾向于做计划并按计划执行",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 34,
    dimension: "C",
    question: "稳定性和可预测性对我很重要",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 35,
    dimension: "C",
    question: "我擅长在压力下保持冷静，有条不紊地完成任务",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  }
];

// 第二阶段细化题库 - 30题
const refinementQuestions = [
  // R维度细化 - 5题
  {
    id: 101,
    dimension: "R",
    question: "我擅长使用各种维修工具解决生活中的小问题",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 102,
    dimension: "R",
    question: "我喜欢养宠物或照顾植物",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 103,
    dimension: "R",
    question: "我prefer户外运动如登山、骑行、钓鱼",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 104,
    dimension: "R",
    question: "我喜欢拆解和组装电子产品",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 105,
    dimension: "R",
    question: "我擅长烹饪，能独立完成一桌家常菜",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },

  // I维度细化 - 5题
  {
    id: 106,
    dimension: "I",
    question: "我擅长从复杂信息中找出规律和逻辑",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 107,
    dimension: "I",
    question: "我喜欢编写代码或脚本解决重复性问题",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 108,
    dimension: "I",
    question: "我愿意阅读技术文档来深入了解某个系统",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 109,
    dimension: "I",
    question: "我对科学实验和验证假设有浓厚兴趣",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 110,
    dimension: "I",
    question: "我习惯用数据支撑决策而非凭直觉",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },

  // A维度细化 - 5题
  {
    id: 111,
    dimension: "A",
    question: "我能通过写作、绘画或音乐表达复杂情感",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 112,
    dimension: "A",
    question: "我容易被故事、电影或艺术作品深深打动",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 113,
    dimension: "A",
    question: "我享受打破常规，创造独特的东西",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 114,
    dimension: "A",
    question: "我prefer不确定性和变化而非稳定的环境",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 115,
    dimension: "A",
    question: "我擅长从不同角度看待问题并提出新颖方案",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },

  // S维度细化 - 5题
  {
    id: 116,
    dimension: "S",
    question: "我擅长调解冲突，帮助他人达成共识",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 117,
    dimension: "S",
    question: "我容易感受到他人的情绪，并给予支持",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 118,
    dimension: "S",
    question: "我prefer团队合作而非独自工作",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 119,
    dimension: "S",
    question: "我愿意参与志愿服务或公益活动",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 120,
    dimension: "S",
    question: "我善于用简单语言解释复杂概念给非专业人士",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },

  // E维度细化 - 5题
  {
    id: 121,
    dimension: "E",
    question: "我擅长制定策略并推动团队达成目标",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 122,
    dimension: "E",
    question: "我善于在压力下做出果断决策",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 123,
    dimension: "E",
    question: "我渴望在职业生涯中不断晋升",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 124,
    dimension: "E",
    question: "我相信自己有能力承担更多责任",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 125,
    dimension: "E",
    question: "我擅长发现商业机会并付诸行动",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },

  // C维度细化 - 5题
  {
    id: 126,
    dimension: "C",
    question: "我能长时间专注处理重复性高的工作",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 127,
    dimension: "C",
    question: "我prefer明确的KPI和可量化的目标",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 128,
    dimension: "C",
    question: "我善于管理时间，能同时处理多个任务",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 129,
    dimension: "C",
    question: "我习惯保留详细的工作记录和文档",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  },
  {
    id: 130,
    dimension: "C",
    question: "我遵守规则和制度，不喜欢走捷径",
    options: [
      { text: "非常同意", score: 5 },
      { text: "有点同意", score: 4 },
      { text: "有点不同意", score: 2 },
      { text: "非常不同意", score: 1 }
    ]
  }
];

const dimensionNames = {
  "R": { name: "现实型", desc: "喜欢动手操作、机械维修、户外活动" },
  "I": { name: "研究型", desc: "喜欢分析思考、探索研究、解决复杂问题" },
  "A": { name: "艺术型", desc: "喜欢创意表达、追求美感、向往自由" },
  "S": { name: "社会型", desc: "喜欢帮助他人、善于沟通、重视人际关系" },
  "E": { name: "企业型", desc: "喜欢领导影响、有说服力、追求成功" },
  "C": { name: "常规型", desc: "喜欢有序执行、注重细节、追求稳定" }
};

const careerData = {
  // 单一维度 - 各4种职业
  "R": [
    { name: "机械工程师", matchRate: 95, description: "你享受动手操作和解决技术问题，适合从事机械设计、设备维护等技术领域工作。" },
    { name: "建筑工程师", matchRate: 92, description: "你务实且动手能力强，适合参与建筑项目的规划与实施。" },
    { name: "飞行员", matchRate: 90, description: "你对机械和操作有天赋，能够在高压环境下保持专注。" },
    { name: "电工技师", matchRate: 88, description: "你喜欢电路和电气系统，适合从事电气安装和维修工作。" }
  ],
  "I": [
    { name: "数据分析师", matchRate: 96, description: "你热爱探索和分析数据，适合从事数据挖掘、统计分析等工作。" },
    { name: "研究员/科学家", matchRate: 94, description: "你具备深入钻研的精神，适合在科研领域发展。" },
    { name: "软件工程师", matchRate: 92, description: "你善于逻辑思考和问题解决，编程工作会让你获得成就感。" },
    { name: "医学研究员", matchRate: 90, description: "你对生命科学有好奇心，适合医学研究和药物开发。" }
  ],
  "A": [
    { name: "UI/UX设计师", matchRate: 96, description: "你对美感和用户体验有敏锐的直觉，适合从事界面和交互设计。" },
    { name: "内容创作者", matchRate: 93, description: "你富有创意且善于表达，适合创作视频、文章等内容。" },
    { name: "产品设计师", matchRate: 91, description: "你追求创新和美感，适合从事产品外观和功能设计。" },
    { name: "室内设计师", matchRate: 89, description: "你对空间和美学有感觉，适合从事室内设计工作。" }
  ],
  "S": [
    { name: "心理咨询师", matchRate: 96, description: "你善于倾听和理解他人，适合帮助人们解决心理困扰。" },
    { name: "教师/培训师", matchRate: 94, description: "你乐于分享知识且善于沟通，适合从事教育工作。" },
    { name: "人力资源专员", matchRate: 92, description: "你重视人际关系，适合从事招聘、培训等人力资源工作。" },
    { name: "社会工作者", matchRate: 90, description: "你关心弱势群体，适合从事社会服务和支持工作。" }
  ],
  "E": [
    { name: "项目经理", matchRate: 96, description: "你具备领导才能和说服力，适合管理和协调团队项目。" },
    { name: "销售经理", matchRate: 93, description: "你善于影响他人，适合从事销售和客户关系管理工作。" },
    { name: "创业者", matchRate: 91, description: "你敢于冒险且追求成功，适合开创自己的事业。" },
    { name: "企业高管", matchRate: 89, description: "你有商业头脑和领导力，适合企业管理和战略规划。" }
  ],
  "C": [
    { name: "财务分析师", matchRate: 95, description: "你注重细节且善于处理数据，适合从事财务和会计工作。" },
    { name: "行政专员", matchRate: 92, description: "你擅长组织和管理事务，适合从事行政支持工作。" },
    { name: "法律助理", matchRate: 90, description: "你善于处理繁琐的文书工作，适合在法律领域发展。" },
    { name: "审计师", matchRate: 88, description: "你细心且重视合规，适合从事审计和风险管理工作。" }
  ],

  // 双维度组合 - 各3种职业
  "RI": [
    { name: "生物医学工程师", matchRate: 94, description: "你兼具技术能力和研究精神，适合开发医疗设备。" },
    { name: "质量检测工程师", matchRate: 91, description: "你注重细节且善于分析，适合从事产品质量控制。" },
    { name: "农业工程师", matchRate: 88, description: "你喜欢农业和技术结合，适合农业机械和系统设计。" }
  ],
  "RS": [
    { name: "护士", matchRate: 94, description: "你既有动手能力又关心他人，适合从事护理工作。" },
    { name: "康复治疗师", matchRate: 92, description: "你善于帮助他人恢复功能，适合物理或职业治疗领域。" },
    { name: "急救医疗技师", matchRate: 89, description: "你能在紧急情况下保持冷静，适合紧急医疗救援。" }
  ],
  "RE": [
    { name: "项目工程师", matchRate: 93, description: "你兼具技术背景和领导能力，适合工程项目的管理。" },
    { name: "建筑承包商", matchRate: 90, description: "你有商业头脑和执行能力，适合建筑项目管理。" },
    { name: "制造主管", matchRate: 87, description: "你擅长协调生产流程，适合制造业管理岗位。" }
  ],
  "RC": [
    { name: "技术员", matchRate: 92, description: "你动手能力强且注重细节，适合技术支持工作。" },
    { name: "质量工程师", matchRate: 90, description: "你技术扎实且认真负责，适合质量控制领域。" },
    { name: "供应链专员", matchRate: 87, description: "你擅长协调和优化流程，适合供应链管理工作。" }
  ],
  "RA": [
    { name: "工业设计师", matchRate: 93, description: "你兼具工程知识和美学素养，适合产品设计工作。" },
    { name: "文物保护修复师", matchRate: 89, description: "你喜欢动手且重视历史，适合文物修复工作。" },
    { name: "摄影记者", matchRate: 86, description: "你擅长捕捉瞬间且有技术能力，适合新闻摄影。" }
  ],

  "IR": [
    { name: "算法工程师", matchRate: 95, description: "你擅长数学和编程，适合算法研究和开发。" },
    { name: "网络安全工程师", matchRate: 92, description: "你喜欢研究系统漏洞，适合网络安全领域。" },
    { name: "机器人工程师", matchRate: 89, description: "你对自动化和智能系统有兴趣，适合机器人开发。" }
  ],
  "IA": [
    { name: "用户体验研究员", matchRate: 94, description: "你兼具分析能力和创意，适合研究用户需求和行为。" },
    { name: "医疗技术专家", matchRate: 91, description: "你善于研究且追求创新，适合医疗技术开发。" },
    { name: "游戏设计师", matchRate: 88, description: "你懂技术又有创意，适合游戏设计和开发。" }
  ],
  "IS": [
    { name: "医生", matchRate: 95, description: "你热爱研究且乐于助人，医学领域是理想的职业选择。" },
    { name: "学术研究员", matchRate: 92, description: "你具备钻研精神和分享意愿，适合学术研究工作。" },
    { name: "流行病学家", matchRate: 89, description: "你喜欢研究公共卫生问题，适合疾病预防和控制。" }
  ],
  "IE": [
    { name: "投资分析师", matchRate: 94, description: "你善于研究且有商业眼光，适合投资领域。" },
    { name: "管理咨询师", matchRate: 91, description: "你分析问题且影响决策，适合咨询行业。" },
    { name: "专利代理人", matchRate: 88, description: "你懂技术且善于表达，适合知识产权领域。" }
  ],
  "IC": [
    { name: "精算师", matchRate: 95, description: "你擅长分析且注重精确，适合保险和金融领域。" },
    { name: "知识产权顾问", matchRate: 91, description: "你懂技术且细心，适合处理专利和法务事务。" },
    { name: "统计学家", matchRate: 88, description: "你热爱数据和分析，适合统计研究工作。" }
  ],

  "AR": [
    { name: "建筑设计师", matchRate: 94, description: "你兼具审美和技术能力，适合建筑设计工作。" },
    { name: "景观设计师", matchRate: 91, description: "你喜欢自然和设计结合，适合园林景观设计。" },
    { name: "珠宝设计师", matchRate: 88, description: "你对工艺和美学有感觉，适合珠宝和配饰设计。" }
  ],
  "AI": [
    { name: "AI产品经理", matchRate: 94, description: "你懂技术又懂用户，适合AI产品规划。" },
    { name: "创意技术专家", matchRate: 91, description: "你兼具创意和编程能力，适合互动媒体开发。" },
    { name: "用户体验设计师", matchRate: 88, description: "你追求创新且重数据，适合用户体验设计。" }
  ],
  "AS": [
    { name: "艺术治疗师", matchRate: 94, description: "你结合创意和关怀，适合用艺术帮助他人疗愈。" },
    { name: "特殊教育教师", matchRate: 91, description: "你有耐心且富有创造力，适合从事特殊教育工作。" },
    { name: "艺术策展人", matchRate: 88, description: "你懂艺术且善于组织，适合博物馆和画廊工作。" }
  ],
  "AE": [
    { name: "广告创意总监", matchRate: 95, description: "你兼具创意和说服力，适合引领广告创意方向。" },
    { name: "品牌策划", matchRate: 92, description: "你有美感且善于表达，适合从事品牌形象设计。" },
    { name: "营销策划师", matchRate: 89, description: "你创意十足且懂市场，适合营销策划工作。" }
  ],
  "AC": [
    { name: "平面设计师", matchRate: 93, description: "你有美感且追求精确，适合视觉设计工作。" },
    { name: "图书管理员", matchRate: 89, description: "你重视秩序且热爱知识，适合信息管理领域。" },
    { name: "档案管理员", matchRate: 86, description: "你细心且有耐心，适合档案管理工作。" }
  ],

  "SR": [
    { name: "职业治疗师", matchRate: 94, description: "你帮助他人恢复生活能力，适合康复领域。" },
    { name: "体育教练", matchRate: 91, description: "你热爱运动且善于指导，适合体育训练工作。" },
    { name: "导游", matchRate: 88, description: "你喜欢分享和户外，适合旅游引导工作。" }
  ],
  "SI": [
    { name: "营养师", matchRate: 94, description: "你关注健康且有知识，适合营养咨询工作。" },
    { name: "健康管理师", matchRate: 91, description: "你关心他人健康，适合健康管理工作。" },
    { name: "公共卫生专家", matchRate: 88, description: "你关心群体健康，适合公共卫生领域。" }
  ],
  "SA": [
    { name: "语言治疗师", matchRate: 94, description: "你善于沟通且有创意，适合语言康复工作。" },
    { name: "游戏治疗师", matchRate: 91, description: "你用游戏帮助他人疗愈，适合心理治疗领域。" },
    { name: "博物馆教育员", matchRate: 88, description: "你热爱艺术且善于讲解，适合博物馆教育。" }
  ],
  "SE": [
    { name: "人力资源经理", matchRate: 95, description: "你善于与人打交道且有领导力，适合管理人才。" },
    { name: "公关经理", matchRate: 92, description: "你擅长沟通且有影响力，适合处理公共关系。" },
    { name: "市场部经理", matchRate: 89, description: "你善于人际交往且有策略，适合市场营销。" }
  ],
  "SC": [
    { name: "社区工作者", matchRate: 93, description: "你关心他人且有条理，适合服务社区居民。" },
    { name: "非营利组织管理", matchRate: 90, description: "你重视社会价值且善于组织，适合公益领域。" },
    { name: "患者协调员", matchRate: 87, description: "你善于沟通且有耐心，适合医疗协调工作。" }
  ],

  "ER": [
    { name: "销售工程师", matchRate: 94, description: "你兼具技术背景和销售能力，适合技术产品销售。" },
    { name: "业务发展经理", matchRate: 91, description: "你善于开拓市场，适合业务发展工作。" },
    { name: "采购经理", matchRate: 88, description: "你擅长谈判和协调，适合采购管理。" }
  ],
  "EI": [
    { name: "管理咨询师", matchRate: 95, description: "你分析问题且有商业头脑，适合咨询行业。" },
    { name: "商业分析师", matchRate: 92, description: "你懂业务且善研究，适合商业分析。" },
    { name: "创业顾问", matchRate: 89, description: "你支持创业者成长，适合创业辅导。" }
  ],
  "EA": [
    { name: "媒体制作人", matchRate: 94, description: "你有创意且有执行力，适合媒体内容制作。" },
    { name: "活动策划师", matchRate: 91, description: "你创意十足且善于组织，适合活动策划。" },
    { name: "影视制片人", matchRate: 88, description: "你懂艺术且有商业头脑，适合影视制作。" }
  ],
  "ES": [
    { name: "人力资源总监", matchRate: 95, description: "你有领导力且懂人，适合人力资源管理。" },
    { name: "培训总监", matchRate: 92, description: "你善于影响和培养人才，适合培训工作。" },
    { name: "客户成功经理", matchRate: 89, description: "你擅长关系维护，适合客户成功领域。" }
  ],
  "EC": [
    { name: "企业管理顾问", matchRate: 94, description: "你有商业头脑且注重效率，适合为企业提供咨询。" },
    { name: "律师", matchRate: 91, description: "你善于说服且追求秩序，法律是你的舞台。" },
    { name: "合规经理", matchRate: 88, description: "你注重规则且有商业头脑，适合合规管理。" }
  ],

  "CR": [
    { name: "设备维护工程师", matchRate: 93, description: "你擅长维护设备，适合技术支持工作。" },
    { name: "物流专员", matchRate: 90, description: "你注重流程和效率，适合物流管理。" },
    { name: "仓库管理员", matchRate: 87, description: "你细心且有条理，适合仓储管理。" }
  ],
  "CI": [
    { name: "数据管理员", matchRate: 94, description: "你注重数据质量，适合数据库管理。" },
    { name: "IT支持专员", matchRate: 91, description: "你有技术基础且细心，适合IT支持。" },
    { name: "信息架构师", matchRate: 88, description: "你善于组织信息，适合信息架构设计。" }
  ],
  "CA": [
    { name: "出版编辑", matchRate: 93, description: "你细心且有审美，适合出版编辑工作。" },
    { name: "文字编辑", matchRate: 90, description: "你注重细节且有语言能力，适合文字编辑。" },
    { name: "排版设计师", matchRate: 87, description: "你有美感且精确，适合出版设计。" }
  ],
  "CE": [
    { name: "银行柜员", matchRate: 93, description: "你细心且善于服务，适合金融服务。" },
    { name: "证券分析师", matchRate: 90, description: "你懂金融且爱分析，适合证券分析。" },
    { name: "保险代理人", matchRate: 87, description: "你善于沟通且细致，适合保险销售。" }
  ],
  "CS": [
    { name: "客服主管", matchRate: 93, description: "你善于协调且有耐心，适合客服管理。" },
    { name: "医疗行政", matchRate: 90, description: "你细心且关心健康，适合医疗行政。" },
    { name: "学校行政", matchRate: 87, description: "你善于组织且关心教育，适合学校管理。" }
  ]
};
