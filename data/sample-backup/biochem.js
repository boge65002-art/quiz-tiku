/* 示例题库数据 · 可自行替换 content */
window.QUIZ_DATA.biochem = {
  meta: {
    label: '生化',
    title: '临床医学综合能力 · 生物化学',
    desc: '示例题库：糖代谢、生物氧化与氨基酸代谢。'
  },
  chapters: ['糖代谢', '生物氧化', '氨基酸代谢'],
  sources: ['基础摸底卷', '章节练习'],
  lectures: [
    {
      id: 'bio-l1', title: '糖酵解与三羧酸循环', page: '讲义 P18–22',
      html: '<p>糖酵解在<b>胞浆</b>进行，终产物为乳酸；关键酶：己糖激酶、<span class="hl">磷酸果糖激酶-1</span>、丙酮酸激酶。</p><p>三羧酸循环在线粒体进行，是三大营养物质彻底氧化的共同通路。</p>'
    },
    {
      id: 'bio-l2', title: '氧化磷酸化速记', page: '讲义 P29',
      html: '<p>呼吸链组分：NADH 经复合体Ⅰ进入，FADH₂ 经复合体Ⅱ进入。</p><p><span class="hl">P/O 比值</span>：NADH 约 2.5，FADH₂ 约 1.5；ATP 合酶复合体Ⅴ催化 ATP 生成。</p>'
    }
  ],
  groups: [
    {
      id: 'bio-01', title: '糖代谢 · 糖酵解关键酶', chapter: '糖代谢',
      source: '基础摸底卷', type: '单项选择', tags: ['基础', '数字'], lectureIds: ['bio-l1'],
      stems: [
        {
          id: 'bio-01-q1', type: 'single',
          text: '糖酵解过程中最重要的限速酶是？',
          options: [
            { key: 'A', text: '己糖激酶' },
            { key: 'B', text: '磷酸果糖激酶-1' },
            { key: 'C', text: '丙酮酸激酶' },
            { key: 'D', text: '葡萄糖-6-磷酸酶' }
          ],
          answer: ['B'],
          explanation: '磷酸果糖激酶-1 是糖酵解最重要的限速酶，受 ATP/AMP、柠檬酸及果糖-2,6-二磷酸调控。'
        },
        {
          id: 'bio-01-q2', type: 'multi',
          text: '糖酵解的关键酶包括哪些？',
          options: [
            { key: 'A', text: '己糖激酶' },
            { key: 'B', text: '磷酸果糖激酶-1' },
            { key: 'C', text: '丙酮酸激酶' },
            { key: 'D', text: '丙酮酸羧化酶' }
          ],
          answer: ['A', 'B', 'C'],
          explanation: '糖酵解三个不可逆步骤的关键酶为己糖激酶、磷酸果糖激酶-1 和丙酮酸激酶；丙酮酸羧化酶是糖异生关键酶。'
        },
        {
          id: 'bio-01-q3', type: 'blank',
          text: '糖酵解的终产物是 ______。',
          blanks: ['乳酸'],
          answer: ['乳酸'],
          explanation: '在缺氧或无线粒体条件下，丙酮酸还原为乳酸，是糖酵解的终产物。'
        }
      ]
    },
    {
      id: 'bio-02', title: '生物氧化 · 呼吸链与 P/O', chapter: '生物氧化',
      source: '章节练习', type: '多项选择', tags: ['数字', '易错'], lectureIds: ['bio-l2'],
      stems: [
        {
          id: 'bio-02-q1', type: 'single',
          text: ' NADH 经呼吸链氧化磷酸化的 P/O 比值约为？',
          options: [
            { key: 'A', text: '1.0' },
            { key: 'B', text: '1.5' },
            { key: 'C', text: '2.5' },
            { key: 'D', text: '3.0' }
          ],
          answer: ['C'],
          explanation: '现行教材中 NADH 的 P/O 比值约为 2.5，FADH₂ 约为 1.5（旧数据为 3 和 2）。'
        },
        {
          id: 'bio-02-q2', type: 'multi',
          text: '关于呼吸链，下列说法正确的有？',
          options: [
            { key: 'A', text: 'NADH 经复合体Ⅰ进入呼吸链' },
            { key: 'B', text: 'FADH₂ 经复合体Ⅱ进入呼吸链' },
            { key: 'C', text: '复合体Ⅴ为 ATP 合酶' },
            { key: 'D', text: '全部组分均位于细胞质中' }
          ],
          answer: ['A', 'B', 'C'],
          explanation: '呼吸链组分位于线粒体内膜；NADH 从复合体Ⅰ进入，FADH₂ 从复合体Ⅱ进入，复合体Ⅴ催化 ATP 合成。'
        },
        {
          id: 'bio-02-q3', type: 'judge',
          text: '氰化物中毒可抑制复合体Ⅳ，使呼吸链电子传递中断。',
          options: [{ key: '对', text: '正确' }, { key: '错', text: '错误' }],
          answer: ['对'],
          explanation: 'CN⁻ 与复合体Ⅳ（细胞色素 c 氧化酶）中 Fe³⁺ 结合，阻断电子传递给氧，导致细胞内窒息。'
        }
      ]
    }
  ]
};
