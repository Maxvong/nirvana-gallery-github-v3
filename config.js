/**
 * 富贵山庄 · 厅房图库 - 前端公开配置
 *
 * 【安全提醒】
 * 1. 这里只允许填部署后的 Apps Script Web 应用网址（以 /exec 结尾）。
 * 2. 切勿把 ROOT_FOLDER_ID、ADMIN_KEY 或 VIEWER_KEY 写进这个文件！
 * 3. 暂时留空也能正常打开网页（自动进入演示预览模式，后续也可在网页右上角“设置”里直接填写）。
 */
window.GALLERY_CONFIG = {
  APP_TITLE: '富贵山庄 · 厅房图库',
  APP_SUBTITLE: '实拍直览 · 云端同步',
  // 后续部署完 Apps Script 后，把获得的 /exec 网址填到下面引号里：
  API_URL: '',
  // 单次并发拉取图片数量（手机建议 3，避免卡顿）
  IMAGE_CONCURRENCY: 3
};
