/**
 * 科目配置与数据注册中心
 * 每个科目对应 data/<key>.js，首次切换到该科目时才加载。
 */
window.QUIZ_SUBJECTS = [
  { key: 'med',        label: '内科',  file: 'data/med.js',        title: '临床医学综合能力 · 内科' },
  { key: 'surgery',    label: '外科',  file: 'data/surgery.js',    title: '临床医学综合能力 · 外科' },
  { key: 'pathology',  label: '病理',  file: 'data/pathology.js',  title: '临床医学综合能力 · 病理学' },
  { key: 'physiology', label: '生理',  file: 'data/physiology.js', title: '临床医学综合能力 · 生理学' },
  { key: 'biochem',    label: '生化',  file: 'data/biochem.js',    title: '临床医学综合能力 · 生物化学' },
  { key: 'politics',   label: '政治',  file: 'data/politics.js',   title: '考研政治 · 基础自测' }
];

window.QUIZ_DATA = window.QUIZ_DATA || {};

/** 动态加载科目数据（带缓存） */
window.loadSubjectData = function (subject) {
  if (window.QUIZ_DATA[subject.key]) return Promise.resolve(window.QUIZ_DATA[subject.key]);
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = subject.file;
    script.onload = () => window.QUIZ_DATA[subject.key]
      ? resolve(window.QUIZ_DATA[subject.key])
      : reject(new Error('数据文件未注册科目：' + subject.key));
    script.onerror = () => reject(new Error('数据文件加载失败：' + subject.file));
    document.head.appendChild(script);
  });
};
