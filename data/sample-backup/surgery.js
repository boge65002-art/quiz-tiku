/* 示例题库数据 · 可自行替换 content */
window.QUIZ_DATA.surgery = {
  meta: {
    label: '外科',
    title: '临床医学综合能力 · 外科',
    desc: '示例题库：外科总论、常见急腹症与肝胆疾病。'
  },
  chapters: ['外科总论', '腹部疾病', '胸部疾病'],
  sources: ['基础摸底卷', '章节练习'],
  lectures: [
    {
      id: 'sur-l1', title: '外科感染与无菌术', page: '讲义 P6–9',
      html: '<p>无菌术的核心是<span class="hl">消灭细菌、防止污染</span>。手术区皮肤消毒应<b>由中心向四周</b>涂擦，感染伤口则相反。</p><p>外科感染常见病原体：金黄色葡萄球菌、链球菌、大肠埃希菌等。</p>'
    },
    {
      id: 'sur-l2', title: '急性阑尾炎 · 诊断要点', page: '讲义 P42',
      html: '<p>典型表现：<b>转移性右下腹痛</b>，伴发热、恶心呕吐；右下腹固定压痛是重要体征。</p><p><span class="hl">腰大肌试验阳性</span>提示盲肠后位阑尾炎；闭孔内肌试验阳性提示盆位阑尾炎。</p>'
    }
  ],
  groups: [
    {
      id: 'sur-01', title: '外科总论 · 无菌术与感染', chapter: '外科总论',
      source: '基础摸底卷', type: '单项选择', tags: ['基础'], lectureIds: ['sur-l1'],
      stems: [
        {
          id: 'sur-01-q1', type: 'single',
          text: '手术区皮肤消毒的正确方法是？',
          options: [
            { key: 'A', text: '由手术区中心向四周涂擦' },
            { key: 'B', text: '由四周向手术区中心涂擦' },
            { key: 'C', text: '随意涂擦，覆盖即可' },
            { key: 'D', text: '仅消毒切口画线处' }
          ],
          answer: ['A'],
          explanation: '清洁手术区消毒应由中心向四周涂擦；若为感染伤口或肛门会阴部，则由外周向感染处涂擦。'
        },
        {
          id: 'sur-01-q2', type: 'multi',
          text: '外科感染常见的致病菌包括哪些？',
          options: [
            { key: 'A', text: '金黄色葡萄球菌' },
            { key: 'B', text: '溶血性链球菌' },
            { key: 'C', text: '大肠埃希菌' },
            { key: 'D', text: '结核分枝杆菌（典型外科急性感染常见病原体）' }
          ],
          answer: ['A', 'B', 'C'],
          explanation: '金黄色葡萄球菌、链球菌、大肠埃希菌是外科急性感染的常见病原体；结核分枝杆菌引起的是特异性慢性感染。'
        },
        {
          id: 'sur-01-q3', type: 'judge',
          text: '酰胺类局麻药（如利多卡因）过敏发生率高于酯类局麻药。',
          options: [{ key: '对', text: '正确' }, { key: '错', text: '错误' }],
          answer: ['错'],
          explanation: '酯类局麻药（如普鲁卡因）代谢产物含对氨基苯甲酸，过敏反应较常见；酰胺类过敏罕见。'
        }
      ]
    },
    {
      id: 'sur-02', title: '腹部疾病 · 急性阑尾炎', chapter: '腹部疾病',
      source: '章节练习', type: '多项选择', tags: ['高频', '体征'], lectureIds: ['sur-l2'],
      stems: [
        {
          id: 'sur-02-q1', type: 'single',
          text: '急性阑尾炎最典型的症状是？',
          options: [
            { key: 'A', text: '持续性右上腹痛' },
            { key: 'B', text: '转移性右下腹痛' },
            { key: 'C', text: '阵发性脐周痛' },
            { key: 'D', text: '左下腹痛伴腹泻' }
          ],
          answer: ['B'],
          explanation: '转移性右下腹痛是急性阑尾炎的典型症状，约 70%～80% 患者出现，由上腹或脐周开始，数小时后转移并固定在右下腹。'
        },
        {
          id: 'sur-02-q2', type: 'multi',
          text: '提示阑尾位置特殊的体征包括哪些？',
          options: [
            { key: 'A', text: '腰大肌试验阳性 — 盲肠后位阑尾炎' },
            { key: 'B', text: '闭孔内肌试验阳性 — 盆位阑尾炎' },
            { key: 'C', text: '结肠充气试验阳性 — 支持阑尾炎诊断' },
            { key: 'D', text: '墨菲征阳性 — 提示阑尾炎' }
          ],
          answer: ['A', 'B', 'C'],
          explanation: '墨菲征阳性提示急性胆囊炎，而非阑尾炎；其余三项均与阑尾位置或诊断相关。'
        },
        {
          id: 'sur-02-q3', type: 'blank',
          text: '急性阑尾炎最重要、最常见的体征是右下腹 ______。',
          blanks: ['固定压痛'],
          answer: ['固定压痛'],
          explanation: '右下腹固定压痛是急性阑尾炎最常见和最重要的体征，压痛点通常位于麦氏点。'
        }
      ]
    }
  ]
};
