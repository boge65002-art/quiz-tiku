/* 示例题库数据 · 可自行替换 content */
window.QUIZ_DATA.physiology = {
  meta: {
    label: '生理',
    title: '临床医学综合能力 · 生理学',
    desc: '示例题库：细胞基本功能、血液与循环生理。'
  },
  chapters: ['细胞基本功能', '血液', '血液循环'],
  sources: ['基础摸底卷', '章节练习'],
  lectures: [
    {
      id: 'phy-l1', title: '细胞跨膜转运', page: '讲义 P3–5',
      html: '<p>单纯扩散：<b>脂溶性小分子</b>顺浓度差通过脂质双层，不耗能。</p><p>易化扩散：经载体或通道，顺浓度差、不耗能；<span class="hl">主动转运</span>逆浓度差、耗能（钠泵为原发性主动转运）。</p>'
    },
    {
      id: 'phy-l2', title: '心肌生理特性', page: '讲义 P38–41',
      html: '<p>心肌细胞四大特性：<b>兴奋性、自律性、传导性、收缩性</b>。</p><p>窦房结是正常起搏点；<span class="hl">心肌有效不应期长</span>，故不发生强直收缩。</p>'
    }
  ],
  groups: [
    {
      id: 'phy-01', title: '细胞基本功能 · 物质转运', chapter: '细胞基本功能',
      source: '基础摸底卷', type: '单项选择', tags: ['基础'], lectureIds: ['phy-l1'],
      stems: [
        {
          id: 'phy-01-q1', type: 'single',
          text: '下列跨膜转运方式中，属于原发性主动转运的是？',
          options: [
            { key: 'A', text: 'O₂ 通过肺泡膜' },
            { key: 'B', text: '葡萄糖经载体进入红细胞' },
            { key: 'C', text: 'Na⁺ 由钠泵泵出细胞' },
            { key: 'D', text: 'K⁺ 经通道外流' }
          ],
          answer: ['C'],
          explanation: '钠泵（Na⁺-K⁺-ATP 酶）直接消耗 ATP 逆浓度梯度转运 Na⁺ 和 K⁺，属于原发性主动转运；经通道或载体的顺浓度转运属易化扩散。'
        },
        {
          id: 'phy-01-q2', type: 'multi',
          text: '关于易化扩散，下列说法正确的有？',
          options: [
            { key: 'A', text: '顺浓度梯度转运' },
            { key: 'B', text: '不消耗 ATP' },
            { key: 'C', text: '需要膜蛋白介导' },
            { key: 'D', text: '均可逆浓度梯度转运' }
          ],
          answer: ['A', 'B', 'C'],
          explanation: '易化扩散是借助载体或通道蛋白、顺电化学梯度、不耗能的转运方式，不能逆浓度梯度。'
        },
        {
          id: 'phy-01-q3', type: 'judge',
          text: '钠泵每分解 1 分子 ATP，泵出 3 个 Na⁺ 并泵入 2 个 K⁺。',
          options: [{ key: '对', text: '正确' }, { key: '错', text: '错误' }],
          answer: ['对'],
          explanation: '钠泵每水解 1 分子 ATP，将 3 个 Na⁺ 移出胞外、2 个 K⁺ 移入胞内，造成膜内负电位，是生电性泵。'
        }
      ]
    },
    {
      id: 'phy-02', title: '血液循环 · 心肌特性', chapter: '血液循环',
      source: '章节练习', type: '多项选择', tags: ['高频'], lectureIds: ['phy-l2'],
      stems: [
        {
          id: 'phy-02-q1', type: 'single',
          text: '正常心脏的起搏点是？',
          options: [
            { key: 'A', text: '窦房结' },
            { key: 'B', text: '房室结' },
            { key: 'C', text: '浦肯野纤维' },
            { key: 'D', text: '心室肌' }
          ],
          answer: ['A'],
          explanation: '窦房结自律性最高，是正常心脏的起搏点；其他部位为潜在起搏点。'
        },
        {
          id: 'phy-02-q2', type: 'single',
          text: '心肌不发生强直收缩的主要原因是？',
          options: [
            { key: 'A', text: '心肌收缩力较弱' },
            { key: 'B', text: '有效不应期长，占据整个收缩期' },
            { key: 'C', text: '心肌细胞呈分支状' },
            { key: 'D', text: '心肌依赖外源性钙' }
          ],
          answer: ['B'],
          explanation: '心肌细胞有效不应期特别长，一直延续到舒张早期，因此在收缩期内不会接受新的刺激产生强直收缩。'
        },
        {
          id: 'phy-02-q3', type: 'blank',
          text: '心肌细胞的四大生理特性是兴奋性、自律性、传导性和 ______。',
          blanks: ['收缩性'],
          answer: ['收缩性'],
          explanation: '心肌细胞具有兴奋性、自律性、传导性和收缩性四大特性，前三者为电生理特性。'
        }
      ]
    }
  ]
};
