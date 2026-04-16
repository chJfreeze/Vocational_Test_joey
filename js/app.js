class CareerTest {
  constructor() {
    this.currentQuestion = 0;
    this.answers = {};
    this.dimensionScores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    this.dimensionCounts = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    this.shuffledQuestions = [];
    this.refinementQuestions = [];
    this.selectedRefinementQuestions = [];
    this.testPhase = 1;
    this.init();
  }

  init() {
    this.showScreen('home');
    document.getElementById('startBtn').addEventListener('click', () => this.startTest());
    document.getElementById('restartBtn').addEventListener('click', () => this.restart());
  }

  showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
      screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
  }

  shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  startTest() {
    this.answers = {};
    this.dimensionScores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    this.dimensionCounts = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    this.testPhase = 1;

    this.shuffledQuestions = this.shuffleArray(questions);
    this.currentQuestion = 0;

    this.showScreen('test');
    this.renderQuestion();
  }

  renderQuestion() {
    let question, total, progress;

    if (this.testPhase === 1) {
      question = this.shuffledQuestions[this.currentQuestion];
      total = this.shuffledQuestions.length;
      progress = ((this.currentQuestion + 1) / total) * 100;
      document.getElementById('phase2Hint').style.display = 'none';
    } else {
      question = this.selectedRefinementQuestions[this.currentQuestion];
      total = this.selectedRefinementQuestions.length;
      progress = ((this.currentQuestion + 1) / total) * 100;
      document.getElementById('phase2Hint').style.display = 'block';
    }

    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('questionCount').textContent = `${this.currentQuestion + 1}/${total}`;
    document.getElementById('questionDimension').textContent = dimensionNames[question.dimension].name;

    const phaseText = this.testPhase === 1 ? '' : '细化测试';
    document.getElementById('questionNumber').textContent = `第 ${this.currentQuestion + 1} 题`;
    if (this.testPhase === 2) {
      document.getElementById('questionNumber').innerHTML = `第 ${this.currentQuestion + 1} 题 <span style="color: #F472B6; font-size: 12px;">（细化）</span>`;
    }
    document.getElementById('questionText').textContent = question.question;

    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];
    question.options.forEach((option, index) => {
      const optionEl = document.createElement('div');
      optionEl.className = 'option';
      optionEl.innerHTML = `
        <span class="option-letter">${letters[index]}</span>
        <span class="option-text">${option.text}</span>
      `;
      optionEl.addEventListener('click', () => this.selectOption(index, option.score, question.dimension));
      optionsContainer.appendChild(optionEl);
    });
  }

  selectOption(index, score, dimension) {
    const currentTotal = this.testPhase === 1 ? this.shuffledQuestions.length : this.selectedRefinementQuestions.length;
    const answerKey = this.testPhase === 1
      ? `phase1_${this.currentQuestion}`
      : `phase2_${this.currentQuestion}`;

    this.answers[answerKey] = { dimension, score };
    this.dimensionScores[dimension] += score;
    this.dimensionCounts[dimension]++;

    document.querySelectorAll('.option').forEach((opt, i) => {
      opt.classList.remove('selected');
      if (i === index) opt.classList.add('selected');
    });

    setTimeout(() => {
      if (this.currentQuestion < currentTotal - 1) {
        this.currentQuestion++;
        this.renderQuestion();
      } else if (this.testPhase === 1) {
        this.startPhase2();
      } else {
        this.showResults();
      }
    }, 300);
  }

  startPhase2() {
    const avgScores = this.calculateAvgScores();

    const sortedDimensions = Object.entries(avgScores)
      .sort((a, b) => b[1] - a[1])
      .map(item => item[0]);

    const primary = sortedDimensions[0];
    const secondary = sortedDimensions[1];

    const primaryQuals = refinementQuestions.filter(q => q.dimension === primary);
    const secondaryQuals = refinementQuestions.filter(q => q.dimension === secondary);

    let pool = [];

    if (primaryQuals.length >= 3) {
      pool.push(...this.shuffleArray(primaryQuals).slice(0, 3));
    } else {
      pool.push(...primaryQuals);
    }

    if (secondaryQuals.length >= 2) {
      pool.push(...this.shuffleArray(secondaryQuals).slice(0, 2));
    } else {
      pool.push(...secondaryQuals);
    }

    if (pool.length < 5) {
      const otherQuals = refinementQuestions.filter(
        q => q.dimension !== primary && q.dimension !== secondary
      );
      pool.push(...this.shuffleArray(otherQuals).slice(0, 5 - pool.length));
    }

    this.selectedRefinementQuestions = this.shuffleArray(pool).slice(0, 5);
    this.currentQuestion = 0;
    this.testPhase = 2;

    this.showScreen('test');
    this.renderQuestion();
  }

  calculateAvgScores() {
    const avgScores = {};
    for (const dim in this.dimensionScores) {
      if (this.dimensionCounts[dim] > 0) {
        avgScores[dim] = this.dimensionScores[dim] / this.dimensionCounts[dim];
      } else {
        avgScores[dim] = 0;
      }
    }
    return avgScores;
  }

  calculateResults() {
    const avgScores = this.calculateAvgScores();

    const sortedDimensions = Object.entries(avgScores)
      .sort((a, b) => b[1] - a[1])
      .map(item => item[0]);

    return {
      primary: sortedDimensions[0],
      secondary: sortedDimensions[1],
      tertiary: sortedDimensions[2],
      scores: avgScores
    };
  }

  getRecommendedCareers(primary, secondary) {
    const combo = primary + secondary;
    if (careerData[combo]) {
      return careerData[combo];
    }

    const reverseCombo = secondary + primary;
    if (careerData[reverseCombo]) {
      return careerData[reverseCombo];
    }

    return [...careerData[primary], ...careerData[secondary]].slice(0, 4);
  }

  showResults() {
    this.showScreen('loading');

    setTimeout(() => {
      const results = this.calculateResults();
      const careers = this.getRecommendedCareers(results.primary, results.secondary);

      document.getElementById('resultType').textContent =
        `${dimensionNames[results.primary].name} + ${dimensionNames[results.secondary].name}`;
      document.getElementById('resultTitle').textContent = `你的职业倾向类型`;

      const typeDesc = `${dimensionNames[results.primary].desc}，同时兼具${dimensionNames[results.secondary].name}的特点。`;
      document.getElementById('resultSubtitle').textContent = typeDesc;

      this.renderRadarChart(results.scores);

      const careersContainer = document.getElementById('careersContainer');
      careersContainer.innerHTML = '';

      careers.slice(0, 4).forEach((career, index) => {
        const careerCard = document.createElement('div');
        careerCard.className = 'career-card';
        careerCard.style.animationDelay = `${0.2 + index * 0.1}s`;

        const traits = this.getCareerTraits(career.name);

        careerCard.innerHTML = `
          <div class="career-header">
            <span class="career-name">${career.name}</span>
            <span class="career-match">${career.matchRate}% 匹配</span>
          </div>
          <p class="career-desc">${career.description}</p>
          <div class="match-bar">
            <div class="match-bar-fill" style="width: 0%" data-width="${career.matchRate}%"></div>
          </div>
          <div class="trait-tags">
            ${traits.map(t => `<span class="trait-tag">${t}</span>`).join('')}
          </div>
        `;
        careersContainer.appendChild(careerCard);
      });

      setTimeout(() => {
        document.querySelectorAll('.match-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.width;
        });
      }, 100);

      const tertiaryDesc = dimensionNames[results.tertiary]?.name || '常规型';
      const tipsContainer = document.getElementById('tipsContainer');
      tipsContainer.innerHTML = `
        <h4>
          <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
          职业发展建议
        </h4>
        <ul>
          <li>你的主要职业倾向是${dimensionNames[results.primary].name}，寻找能发挥这一特质的环境</li>
          <li>次要倾向为${dimensionNames[results.secondary].name}，可作为职业发展的补充方向</li>
          <li>第三倾向${tertiaryDesc}特征也不可忽视，可能在某些场景下发挥作用</li>
          <li>建议选择与你价值观相符的企业文化</li>
          <li>持续学习相关领域的专业知识，提升竞争力</li>
        </ul>
      `;

      this.showScreen('result');
    }, 2500);
  }

  getCareerTraits(careerName) {
    const traitMap = {
      '工程师': ['技术挑战', '问题解决', '创新'],
      '设计师': ['创意表达', '审美能力', '用户思维'],
      '分析师': ['数据敏锐', '逻辑思维', '洞察力'],
      '咨询师': ['沟通能力', '同理心', '专业度'],
      '经理': ['领导力', '决策力', '执行力'],
      '教师': ['耐心', '表达力', '责任感'],
      '医生': ['专业', '耐心', '责任'],
      '研究员': ['探索精神', '专注', '严谨'],
      '创作': ['想象力', '表达力', '独立'],
      '销售': ['人际', '说服力', '目标导向'],
      '财务': ['细心', '诚信', '数字敏感'],
      '行政': ['组织', '协调', '细致'],
      '飞行员': ['专注', '冷静', '技术'],
      '律师': ['逻辑', '沟通', '正义'],
      '主管': ['协调', '监督', '责任'],
      '策划': ['创意', '组织', '策略'],
      '顾问': ['专业', '倾听', '建议'],
      '特工': ['观察', '应变', '保密']
    };

    for (const key in traitMap) {
      if (careerName.includes(key)) {
        return traitMap[key];
      }
    }
    return ['专业技能', '持续发展', '团队协作'];
  }

  renderRadarChart(scores) {
    const canvas = document.getElementById('radarCanvas');
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 280;
    const height = canvas.height = 280;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = 100;

    ctx.clearRect(0, 0, width, height);

    const dimensions = ['R', 'I', 'A', 'S', 'E', 'C'];
    const angleStep = (Math.PI * 2) / 6;

    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath();
      for (let j = 0; j <= 6; j++) {
        const angle = j * angleStep - Math.PI / 2;
        const r = radius * (i / 5);
        const x = centerX + r * Math.cos(angle);
        const y = centerY + r * Math.sin(angle);
        if (j === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }

    for (let i = 0; i < 6; i++) {
      const angle = i * angleStep - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle));
      ctx.strokeStyle = '#E2E8F0';
      ctx.stroke();
    }

    ctx.font = '12px Noto Sans SC';
    ctx.fillStyle = '#64748B';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const labels = ['现实型', '研究型', '艺术型', '社会型', '企业型', '常规型'];
    for (let i = 0; i < 6; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const labelRadius = radius + 25;
      const x = centerX + labelRadius * Math.cos(angle);
      const y = centerY + labelRadius * Math.sin(angle);
      ctx.fillText(labels[i], x, y);
    }

    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const dim = dimensions[i];
      const score = scores[dim] || 0;
      const normalizedScore = (score - 1) / 4;
      const r = radius * normalizedScore;
      const angle = i * angleStep - Math.PI / 2;
      const x = centerX + r * Math.cos(angle);
      const y = centerY + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();

    const gradient = ctx.createLinearGradient(centerX, centerY - radius, centerX, centerY + radius);
    gradient.addColorStop(0, 'rgba(99, 102, 241, 0.6)');
    gradient.addColorStop(1, 'rgba(139, 92, 246, 0.6)');
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.strokeStyle = '#6366F1';
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let i = 0; i < 6; i++) {
      const dim = dimensions[i];
      const score = scores[dim] || 0;
      const normalizedScore = (score - 1) / 4;
      const r = radius * normalizedScore;
      const angle = i * angleStep - Math.PI / 2;
      const x = centerX + r * Math.cos(angle);
      const y = centerY + r * Math.sin(angle);

      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#6366F1';
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  restart() {
    this.startTest();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CareerTest();
});
