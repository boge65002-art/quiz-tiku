/* 示例题库数据 · 可自行替换 content */
window.QUIZ_DATA.med = {
  meta: {
    label: '内科',
    title: '临床医学综合能力 · 内科',
    desc: '示例题库：覆盖循环、呼吸、消化等系统，点击题组开始练习。'
  },
  chapters: ['循环系统', '呼吸系统', '消化系统'],
  sources: ['基础摸底卷', '章节练习', '易错小结'],
  lectures: [
    {
      id: 'med-l1', title: '心力衰竭 · 核心要点', page: '讲义 P12–15',
      html: '<p>心衰是各种心脏疾病导致心功能不全的一种综合征。<span class="hl">呼吸道感染</span>是最常见的诱因。</p><p>神经内分泌激活：<b>交感神经兴奋</b>、<b>RAAS 激活</b>、ADH 分泌增加，长期激活促进心室重构。</p><p>左心衰最早出现<b>劳力性呼吸困难</b>，重者出现端坐呼吸、夜间阵发性呼吸困难。</p>'
    },
    {
      id: 'med-l2', title: 'COPD 诊断速记', page: '讲义 P31',
      html: '<p>COPD 的诊断金标准：<span class="hl">吸入支气管扩张剂后 FEV1/FVC &lt; 70%</span>，提示持续气流受限。</p><p>急性加重最常见诱因为<b>呼吸道感染</b>；CAP 最常见病原体为<b>肺炎链球菌</b>。</p>'
    },
    {
      id: 'med-l3', title: '肝硬化 · 门脉高压', page: '讲义 P58–60',
      html: '<p>门脉高压三大表现：<b>脾大、侧支循环建立与开放、腹水</b>。</p><p>食管胃底静脉曲张破裂出血是肝硬化<span class="hl">最常见死亡原因</span>。</p><p>腹水形成机制：门脉压力升高、低白蛋白血症、淋巴液生成过多、继发醛固酮增多等。</p>'
    }
  ],
  groups: [
    {
      id: 'med-01', title: '循环系统 · 心力衰竭基础自测', chapter: '循环系统',
      source: '基础摸底卷', type: '单项选择', tags: ['常考', '基础'], lectureIds: ['med-l1'],
      stems: [
        {
          id: 'med-01-q1', type: 'single',
          text: '慢性心力衰竭最常见的诱因是下列哪一项？',
          options: [
            { key: 'A', text: '呼吸道感染' },
            { key: 'B', text: '严重心律失常' },
            { key: 'C', text: '过度体力劳动' },
            { key: 'D', text: '钠盐摄入过多' }
          ],
          answer: ['A'],
          explanation: '呼吸道感染是慢性心衰急性加重最常见的诱因，感染可增加代谢需求并加重心脏负担。'
        },
        {
          id: 'med-01-q2', type: 'multi',
          text: '心力衰竭时常见的神经内分泌激活机制包括哪些？',
          options: [
            { key: 'A', text: '交感神经系统兴奋' },
            { key: 'B', text: '肾素-血管紧张素-醛固酮系统激活' },
            { key: 'C', text: '抗利尿激素分泌增加' },
            { key: 'D', text: '甲状腺激素分泌显著增加' }
          ],
          answer: ['A', 'B', 'C'],
          explanation: '心衰时交感神经、RAAS 及抗利尿激素系统均被激活，参与心室重构与水钠潴留；甲状腺激素并非心衰典型激活轴。'
        },
        {
          id: 'med-01-q3', type: 'blank',
          text: '左心衰竭最早出现的症状是 ______。',
          blanks: ['劳力性呼吸困难'],
          answer: ['劳力性呼吸困难'],
          explanation: '左心衰导致肺淤血，最早表现为劳力性呼吸困难，随后可进展为端坐呼吸、夜间阵发性呼吸困难。'
        },
        {
          id: 'med-01-q4', type: 'judge',
          text: '洋地黄中毒最常见的心律失常是室性期前收缩，尤其呈二联律。',
          options: [{ key: '对', text: '正确' }, { key: '错', text: '错误' }],
          answer: ['对'],
          explanation: '洋地黄中毒最常见的心律失常为室性期前收缩，常呈二联律；快速房性心律失常伴传导阻滞也是其特征性表现。'
        }
      ]
    },
    {
      id: 'med-02', title: '呼吸系统 · 慢阻肺与肺炎', chapter: '呼吸系统',
      source: '章节练习', type: '多项选择', tags: ['高频'], lectureIds: ['med-l2'],
      stems: [
        {
          id: 'med-02-q1', type: 'single',
          text: '确诊慢性阻塞性肺疾病（COPD）的金标准是？',
          options: [
            { key: 'A', text: '胸部 X 线检查' },
            { key: 'B', text: '肺功能检查：吸入支气管扩张剂后 FEV1/FVC < 70%' },
            { key: 'C', text: '血气分析提示低氧血症' },
            { key: 'D', text: '长期咳嗽咳痰病史' }
          ],
          answer: ['B'],
          explanation: '肺功能检查是诊断 COPD 的金标准，吸入支气管扩张剂后 FEV1/FVC < 70% 可确定存在持续气流受限。'
        },
        {
          id: 'med-02-q2', type: 'single',
          text: '社区获得性肺炎（CAP）最常见的病原体是？',
          options: [
            { key: 'A', text: '肺炎链球菌' },
            { key: 'B', text: '金黄色葡萄球菌' },
            { key: 'C', text: '肺炎支原体' },
            { key: 'D', text: '铜绿假单胞菌' }
          ],
          answer: ['A'],
          explanation: '肺炎链球菌仍是社区获得性肺炎最常见的细菌病原体；支原体多见于年轻患者，铜绿假单胞菌多见于有基础肺病或住院患者。'
        },
        {
          id: 'med-02-q3', type: 'multi',
          text: '下列哪些属于 COPD 急性加重的常见诱因？',
          options: [
            { key: 'A', text: '呼吸道感染' },
            { key: 'B', text: '空气污染或吸烟暴露' },
            { key: 'C', text: '气温骤变' },
            { key: 'D', text: '规律吸入支气管扩张剂维持治疗' }
          ],
          answer: ['A', 'B', 'C'],
          explanation: '感染是急性加重最常见原因，空气污染、吸烟和气候变化亦可诱发；规律维持治疗反而可减少急性加重。'
        }
      ]
    },
    {
      id: 'med-03', title: '消化系统 · 肝硬化易错小结', chapter: '消化系统',
      source: '易错小结', type: '单项选择', tags: ['易错', '真题'], lectureIds: ['med-l3'],
      stems: [
        {
          id: 'med-03-q1', type: 'single',
          text: '肝硬化门脉高压症的三大临床表现是？',
          options: [
            { key: 'A', text: '脾大、侧支循环建立与开放、腹水' },
            { key: 'B', text: '黄疸、肝掌、蜘蛛痣' },
            { key: 'C', text: '肝大、腹痛、发热' },
            { key: 'D', text: '食欲减退、乏力、消瘦' }
          ],
          answer: ['A'],
          explanation: '门脉高压三大经典表现为脾大、侧支循环开放（食管胃底静脉曲张等）和腹水；其余选项多为肝功能减退表现。'
        },
        {
          id: 'med-03-q2', type: 'single',
          text: '肝硬化患者最常见的死亡原因是？',
          options: [
            { key: 'A', text: '肝性脑病' },
            { key: 'B', text: '食管胃底静脉曲张破裂大出血' },
            { key: 'C', text: '肝肾综合征' },
            { key: 'D', text: '原发性肝癌' }
          ],
          answer: ['B'],
          explanation: '食管胃底静脉曲张破裂出血起病急、出血量大，是肝硬化最常见的死亡原因；肝性脑病是最严重的并发症。'
        },
        {
          id: 'med-03-q3', type: 'blank',
          text: '肝硬化腹水形成的主要机制包括门脉压力升高、低白蛋白血症、淋巴液生成过多及 ______ 增多。',
          blanks: ['醛固酮'],
          answer: ['醛固酮'],
          explanation: '有效循环血量不足激活 RAAS，继发醛固酮增多，导致水钠潴留，是腹水形成的重要机制。'
        }
      ]
    }
  ]
};
