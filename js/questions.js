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

const dimensionNames = {
  "R": { name: "现实型", desc: "喜欢动手操作、机械维修、户外活动" },
  "I": { name: "研究型", desc: "喜欢分析思考、探索研究、解决复杂问题" },
  "A": { name: "艺术型", desc: "喜欢创意表达、追求美感、向往自由" },
  "S": { name: "社会型", desc: "喜欢帮助他人、善于沟通、重视人际关系" },
  "E": { name: "企业型", desc: "喜欢领导影响、有说服力、追求成功" },
  "C": { name: "常规型", desc: "喜欢有序执行、注重细节、追求稳定" }
};

const careerData = {
  "R": [
    { name: "机械工程师", matchRate: 92, description: "你享受动手操作和解决技术问题，适合从事机械设计、设备维护等技术领域工作。" },
    { name: "建筑工程师", matchRate: 88, description: "你务实且动手能力强，适合参与建筑项目的规划与实施。" },
    { name: "飞行员", matchRate: 85, description: "你对机械和操作有天赋，能够在高压环境下保持专注。" }
  ],
  "I": [
    { name: "数据分析师", matchRate: 94, description: "你热爱探索和分析数据，适合从事数据挖掘、统计分析等工作。" },
    { name: "研究员/科学家", matchRate: 90, description: "你具备深入钻研的精神，适合在科研领域发展。" },
    { name: "软件工程师", matchRate: 87, description: "你善于逻辑思考和问题解决，编程工作会让你获得成就感。" }
  ],
  "A": [
    { name: "UI/UX设计师", matchRate: 93, description: "你对美感和用户体验有敏锐的直觉，适合从事界面和交互设计。" },
    { name: "内容创作者", matchRate: 89, description: "你富有创意且善于表达，适合创作视频、文章等内容。" },
    { name: "产品设计师", matchRate: 86, description: "你追求创新和美感，适合从事产品外观和功能设计。" }
  ],
  "S": [
    { name: "心理咨询师", matchRate: 94, description: "你善于倾听和理解他人，适合帮助人们解决心理困扰。" },
    { name: "教师/培训师", matchRate: 91, description: "你乐于分享知识且善于沟通，适合从事教育工作。" },
    { name: "人力资源专员", matchRate: 88, description: "你重视人际关系，适合从事招聘、培训等人力资源工作。" }
  ],
  "E": [
    { name: "项目经理", matchRate: 93, description: "你具备领导才能和说服力，适合管理和协调团队项目。" },
    { name: "销售经理", matchRate: 90, description: "你善于影响他人，适合从事销售和客户关系管理工作。" },
    { name: "创业者", matchRate: 87, description: "你敢于冒险且追求成功，适合开创自己的事业。" }
  ],
  "C": [
    { name: "财务分析师", matchRate: 92, description: "你注重细节且善于处理数据，适合从事财务和会计工作。" },
    { name: "行政专员", matchRate: 89, description: "你擅长组织和管理事务，适合从事行政支持工作。" },
    { name: "法律助理", matchRate: 86, description: "你善于处理繁琐的文书工作，适合在法律领域发展。" }
  ],
  "RI": [
    { name: "生物医学工程师", matchRate: 91, description: "你兼具技术能力和研究精神，适合开发医疗设备。" },
    { name: "质量检测工程师", matchRate: 88, description: "你注重细节且善于分析，适合从事产品质量控制。" }
  ],
  "RS": [
    { name: "护士", matchRate: 92, description: "你既有动手能力又关心他人，适合从事护理工作。" },
    { name: "康复治疗师", matchRate: 89, description: "你善于帮助他人恢复功能，适合物理或职业治疗领域。" }
  ],
  "IA": [
    { name: "用户体验研究员", matchRate: 91, description: "你兼具分析能力和创意，适合研究用户需求和行为。" },
    { name: "医疗技术专家", matchRate: 88, description: "你善于研究且追求创新，适合医疗技术开发。" }
  ],
  "IS": [
    { name: "医生", matchRate: 93, description: "你热爱研究且乐于助人，医学领域是理想的职业选择。" },
    { name: "学术研究员", matchRate: 90, description: "你具备钻研精神和分享意愿，适合学术研究工作。" }
  ],
  "AS": [
    { name: "艺术治疗师", matchRate: 92, description: "你结合创意和关怀，适合用艺术帮助他人疗愈。" },
    { name: "特殊教育教师", matchRate: 89, description: "你有耐心且富有创造力，适合从事特殊教育工作。" }
  ],
  "AE": [
    { name: "广告创意总监", matchRate: 93, description: "你兼具创意和说服力，适合引领广告创意方向。" },
    { name: "品牌策划", matchRate: 89, description: "你有美感且善于表达，适合从事品牌形象设计。" }
  ],
  "SE": [
    { name: "人力资源经理", matchRate: 92, description: "你善于与人打交道且有领导力，适合管理人才。" },
    { name: "公关经理", matchRate: 88, description: "你擅长沟通且有影响力，适合处理公共关系。" }
  ],
  "SC": [
    { name: "社区工作者", matchRate: 91, description: "你关心他人且有条理，适合服务社区居民。" },
    { name: "非营利组织管理", matchRate: 88, description: "你重视社会价值且善于组织，适合公益领域。" }
  ],
  "EC": [
    { name: "企业管理顾问", matchRate: 92, description: "你有商业头脑且注重效率，适合为企业提供咨询。" },
    { name: "律师", matchRate: 88, description: "你善于说服且追求秩序，法律是你的舞台。" }
  ],
  "IC": [
    { name: "精算师", matchRate: 93, description: "你擅长分析且注重精确，适合保险和金融领域。" },
    { name: "知识产权顾问", matchRate: 89, description: "你懂技术且细心，适合处理专利和法务事务。" }
  ],
  "IE": [
    { name: "投资分析师", matchRate: 92, description: "你善于研究且有商业眼光，适合投资领域。" },
    { name: "管理咨询师", matchRate: 88, description: "你分析问题且影响决策，适合咨询行业。" }
  ],
  "RC": [
    { name: "技术员", matchRate: 91, description: "你动手能力强且注重细节，适合技术支持工作。" },
    { name: "质量工程师", matchRate: 88, description: "你技术扎实且认真负责，适合质量控制领域。" }
  ],
  "AC": [
    { name: "平面设计师", matchRate: 92, description: "你有美感且追求精确，适合视觉设计工作。" },
    { name: "图书管理员", matchRate: 87, description: "你重视秩序且热爱知识，适合信息管理领域。" }
  ]
};
