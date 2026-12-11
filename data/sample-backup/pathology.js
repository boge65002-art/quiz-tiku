/* 示例题库数据 · 可自行替换 content */
window.QUIZ_DATA.pathology = {
  meta: {
    label: '病理',
    title: '临床医学综合能力 · 病理学',
    desc: '示例题库：细胞损伤、炎症与肿瘤pathology 基础。'
  },
  chapters: ['细胞与组织损伤', '炎症', '肿瘤'],
  sources: ['基础摸底卷', '章节练习'],
  lectures: [
    {
      id: 'path-l1', title: '可逆性损伤 vs 不可逆性损伤', page: '讲义 P4–7',
      html: '<p>细胞水肿、脂肪变、玻璃样变属于<span class="hl">可逆性损伤</span>。</p><p>不可逆损伤的标志：<b>核固缩、核碎裂、核溶解</b>；坏死是细胞死亡后的形态学改变。</p>'
    },
    {
      id: 'path-l2', title: '炎症与肿瘤速记', page: '讲义 P25 / P48',
      html: '<p>炎症基本病理变化：<b>变质、渗出、增生</b>；渗出是炎症最具特征性的变化。</p><p>恶性肿瘤的判断依据：<span class="hl">异型性 + 浸润性生长 + 转移</span>；转移是恶性肿瘤最可靠的证据。</p>'
    }
  ],
  groups: [
    {
      id: 'path-01', title: '细胞与组织损伤 · 基础自测', chapter: '细胞与组织损伤',
      source: '基础摸底卷', type: '单项选择', tags: ['基础'], lectureIds: ['path-l1'],
      stems: [
        {
          id: 'path-01-q1', type: 'single',
          text: '下列哪项属于细胞不可逆性损伤的形态学标志？',
          options: [
            { key: 'A', text: '细胞水肿' },
            { key: 'B', text: '脂肪变性' },
            { key: 'C', text: '核碎裂' },
            { key: 'D', text: '玻璃样变' }
          ],
          answer: ['C'],
          explanation: '核固缩、核碎裂和核溶解是细胞死亡（不可逆性损伤）的形态学标志；其余选项为可逆性损伤。'
        },
        {
          id: 'path-01-q2', type: 'multi',
          text: '下列属于可逆性损伤（变性）的有？',
          options: [
            { key: 'A', text: '细胞水肿' },
            { key: 'B', text: '脂肪变' },
            { key: 'C', text: '玻璃样变' },
            { key: 'D', text: '凝固性坏死' }
          ],
          answer: ['A', 'B', 'C'],
          explanation: '细胞水肿、脂肪变和玻璃样变均为可逆性损伤；凝固性坏死属于不可逆的细胞死亡。'
        },
        {
          id: 'path-01-q3', type: 'judge',
          text: '坏死组织周围出现炎性反应，是坏死与凋亡的重要区别之一。',
          options: [{ key: '对', text: '正确' }, { key: '错', text: '错误' }],
          answer: ['对'],
          explanation: '坏死常引起周围组织炎症反应；凋亡为程序性死亡，通常不引起炎症反应。'
        }
      ]
    },
    {
      id: 'path-02', title: '炎症与肿瘤 · 易错辨析', chapter: '肿瘤',
      source: '章节练习', type: '多项选择', tags: ['易错', '高频'], lectureIds: ['path-l2'],
      stems: [
        {
          id: 'path-02-q1', type: 'single',
          text: '判断恶性肿瘤最可靠的依据是？',
          options: [
            { key: 'A', text: '细胞异型性明显' },
            { key: 'B', text: '核分裂象增多' },
            { key: 'C', text: '出现转移' },
            { key: 'D', text: '生长速度较快' }
          ],
          answer: ['C'],
          explanation: '转移是恶性肿瘤最可靠的证据；异型性、核分裂象和生长速度均为重要参考但非绝对依据（例外：基底细胞癌很少转移但为恶性）。'
        },
        {
          id: 'path-02-q2', type: 'multi',
          text: '炎症的基本病理变化包括哪些？',
          options: [
            { key: 'A', text: '变质' },
            { key: 'B', text: '渗出' },
            { key: 'C', text: '增生' },
            { key: 'D', text: '化生' }
          ],
          answer: ['A', 'B', 'C'],
          explanation: '炎症的基本病理变化为变质、渗出和增生，其中渗出是炎症最具特征性的变化。'
        },
        {
          id: 'path-02-q3', type: 'blank',
          text: '癌来源于 ______ 组织，肉瘤来源于间叶组织。',
          blanks: ['上皮'],
          answer: ['上皮'],
          explanation: '癌是上皮组织来源的恶性肿瘤，肉瘤是间叶组织（结缔组织、肌肉、骨等）来源的恶性肿瘤。'
        }
      ]
    }
  ]
};
