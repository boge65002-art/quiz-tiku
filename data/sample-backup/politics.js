/* 示例题库数据 · 可自行替换 content */
window.QUIZ_DATA.politics = {
  meta: {
    label: '政治',
    title: '考研政治 · 基础自测',
    desc: '示例题库：马克思主义哲学基本原理与政治经济学基础。'
  },
  chapters: ['马克思主义哲学', '政治经济学'],
  sources: ['基础自测', '专题练习'],
  lectures: [
    {
      id: 'pol-l1', title: '唯物辩证法 · 三大规律', page: '讲义 P10–14',
      html: '<p>三大规律：<b>对立统一规律</b>（实质与核心）、质量互变规律、否定之否定规律。</p><p><span class="hl">矛盾的普遍性与特殊性</span>是矛盾问题的精髓，也是马克思主义活的灵魂。</p>'
    }
  ],
  groups: [
    {
      id: 'pol-01', title: '马克思主义哲学 · 唯物辩证法自测', chapter: '马克思主义哲学',
      source: '基础自测', type: '单项选择', tags: ['高频'], lectureIds: ['pol-l1'],
      stems: [
        {
          id: 'pol-01-q1', type: 'single',
          text: '唯物辩证法的实质与核心是？',
          options: [
            { key: 'A', text: '质量互变规律' },
            { key: 'B', text: '对立统一规律' },
            { key: 'C', text: '否定之否定规律' },
            { key: 'D', text: '内容与形式辩证关系' }
          ],
          answer: ['B'],
          explanation: '对立统一规律揭示了事物发展的源泉和动力，是唯物辩证法的实质与核心。'
        },
        {
          id: 'pol-01-q2', type: 'multi',
          text: '矛盾问题的精髓包括哪些内容？',
          options: [
            { key: 'A', text: '矛盾的普遍性' },
            { key: 'B', text: '矛盾的特殊性' },
            { key: 'C', text: '矛盾的同一性与斗争性' },
            { key: 'D', text: '矛盾的主要方面与次要方面' }
          ],
          answer: ['A', 'B'],
          explanation: '矛盾的普遍性和特殊性（共性与个性）的关系问题是矛盾问题的精髓，也是马克思主义活的灵魂。'
        },
        {
          id: 'pol-01-q3', type: 'judge',
          text: '量变是质变的必要准备，质变是量变的必然结果。',
          options: [{ key: '对', text: '正确' }, { key: '错', text: '错误' }],
          answer: ['对'],
          explanation: '量变积累到一定程度必然引起质变，质变又为新的量变开辟道路，二者相互依存、相互转化。'
        }
      ]
    },
    {
      id: 'pol-02', title: '政治经济学 · 价值规律', chapter: '政治经济学',
      source: '专题练习', type: '多项选择', tags: ['基础'], lectureIds: [],
      stems: [
        {
          id: 'pol-02-q1', type: 'single',
          text: '商品的价值量由什么决定？',
          options: [
            { key: 'A', text: '个别劳动时间' },
            { key: 'B', text: '社会必要劳动时间' },
            { key: 'C', text: '市场供求关系' },
            { key: 'D', text: '货币发行量' }
          ],
          answer: ['B'],
          explanation: '商品价值量由生产该商品的社会必要劳动时间决定，供求关系只影响价格围绕价值上下波动。'
        },
        {
          id: 'pol-02-q2', type: 'blank',
          text: '价值规律的基本内容是：商品的价值量由生产商品的社会必要劳动时间决定，商品交换以 ______ 为基础实行等价交换。',
          blanks: ['价值量'],
          answer: ['价值量'],
          explanation: '价值规律的基本内容：商品的价值量由社会必要劳动时间决定，商品交换以价值量为基础实行等价交换。'
        }
      ]
    }
  ]
};
