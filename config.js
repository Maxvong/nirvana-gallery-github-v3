/**
 * 富贵山庄 · 厅房图库 - 前端公开配置（v3）
 *
 * 【安全提醒】
 * 1. 这里只允许填写部署后的 Apps Script Web 应用网址（以 /exec 结尾）。
 * 2. 切勿把 ROOT_FOLDER_ID、管理员口令或访问口令写进这个文件！
 * 3. 若暂时留空，打开网页会自动进入演示预览模式，可点右上角「连接 / 设置」随时填入网址。
 */
window.GALLERY_CONFIG = {
  APP_TITLE: '富贵山庄 · 厅房图库',
  APP_SUBTITLE: '实拍直览 · 云端同步',
  // 部署好 Apps Script 后，把获得的 /exec 网址填到下面引号里（团队打开即可免填网址）：
  API_URL: 'https://script.google.com/macros/s/AKfycbwKgvLaOHfHoN-hk6WsXe2xr864x-A52md3CO2J-VJS3gMVWPmagYhydTUv_c5zoQ0l/exec',
  // 单次并发拉取图片数量（手机端建议 3，避免卡顿）
  IMAGE_CONCURRENCY: 3,
  // 快捷园区标签（访问网址后加 #semenyih 等即可直达对应园区筛选）
  PRESET_PARKS: [
    { slug: 'semenyih', label: '士毛月', keywords: ['semenyih', 'smy', '士毛月', '588', '209', 'cmg'] },
    { slug: 'n2', label: 'N2 生命馆', keywords: ['n2', 'nckl', 'nirvana 2', '生命馆'] },
    { slug: 'n3', label: 'N3 艺术馆', keywords: ['n3', 'nirvana 3', '艺术馆', 'nexus', 'venus', '心宸', '光曜'] },
    { slug: 'klang', label: '巴生', keywords: ['klang', '巴生'] },
    { slug: 'ipoh', label: '怡保', keywords: ['ipoh', '怡保'] },
    { slug: 'melaka', label: '马六甲', keywords: ['melaka', '马六甲'] }
  ]
};
