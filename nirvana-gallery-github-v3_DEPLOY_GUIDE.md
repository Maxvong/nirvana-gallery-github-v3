# 富贵山庄 · 厅房图库 v3 部署指南

本次升级已经修复你截图里「访问口令错误」的协议冲突，加入了**多园区直达标签（支持 `#semenyih` 等链接）**、**参考第三张图的「连接后端与设置」入口**，以及**完全隐身的特殊口令管理者模式**。

## 压缩包结构

```text
nirvana-gallery-github-v3/
├── github-pages/          ← 只把这里面的 7 个文件上传到 GitHub nirvana-gallery 根目录
│   ├── index.html
│   ├── config.js
│   ├── manifest.json
│   ├── sw.js
│   ├── icon-192.png
│   ├── icon-512.png
│   └── apple-touch-icon.png
├── apps-script/
│   └── Code.gs            ← 升级版 v5.0 后端（严禁上传到公开 GitHub！）
└── DEPLOY_GUIDE.md        ← 本说明文件
```

---

## 为什么之前截图会提示「访问口令错误」？

旧版 `index_5.html` 发给后端的字段是 `key` / `action: 'auth'`，而你部署的 `Code_v4.js` 读取的是 `passcode` / `action: 'login'`，两边对不上所以永远提示口令错误。
**本版 v3 已彻底修复**：
- 新前端默认发送 `passcode` / `login`，**无需重部署后端也能直接兼容你现有的 `Code_v4.js`**。
- 随包附带的 `apps-script/Code.gs`（v5.0）同时兼容两套字段，并且增加了**Drive 可视化选文件/整夹绑定、排序、备份导入、防暴力破解、18MB 大图代理**以及**隐身报错文案**。

---

## 第一步：更新 GitHub Pages 网页前端

1. 打开你的 `nirvana-gallery` 仓库（确认是 **Public**）。
2. 点 **Add file → Upload files**。
3. 解压本压缩包后，打开 **`github-pages`** 文件夹，把里面的 **7 个文件全部拖进去**覆盖旧文件，然后点 **Commit changes** 提交。
   - 检查：仓库根目录直接能看到 `index.html`、`config.js`、`manifest.json`、`sw.js` 和 3 个 `.png` 图标，不要多套一层 `github-pages/` 文件夹。
   - **切勿上传 `apps-script/Code.gs`！**
4. 如希望团队成员打开网址时**免填接口网址**，在 GitHub 编辑 `config.js`，把你部署好的 Apps Script `/exec` 网址填进 `API_URL: ''` 引号内并提交（**不要把任何口令填进 `config.js`！**）。
5. 等待约 1 分钟刷新网页（如手机缓存旧版，下拉刷新或点「连接 / 设置 → 清空图片缓存」即可）。

---

## 第二步：更新 Google Apps Script 后端（强烈建议升级到 v5.0）

> 提示：你原有的 `ROOT_FOLDER_ID`、管理员口令、同事口令均已完整保留在 `apps-script/Code.gs` 顶部，无需重填。

1. 用电脑打开 [script.google.com](https://script.google.com) → 打开你原来的图库项目 → 左侧点 **`代码.gs`**。
2. 全选删除旧代码，完整复制粘贴压缩包里的 **`apps-script/Code.gs`** 全部内容 → 按 `Ctrl + S` 保存。
3. 在顶部函数下拉框选择 **`authorizeDrive`** 点一次「运行」，确认日志显示 `OK 自检通过！`。
4. 点右上角 **部署 → 管理部署 → 编辑（铅笔图标） → 版本选「新建版本」 → 部署**。
   - 这样更新**不会改变你原来的 `/exec` 网址**！

---

## 第三步：隐身管理者怎么进入？

1. 打开网页右上角的 **`连接 / 设置`**（或配置了 `API_URL` 后的登录入口页）。
2. 在同一个 **`访问口令`** 输入框里：
   - 同事输入**普通访问口令** → 正常看图、筛选、收藏、复制 WhatsApp 话术、预览 PDF。界面上**不会出现任何“管理员”、“只读”、“管理后台”等字样**，别人完全不知道有隐藏管理模式。
   - 你自己输入**特殊管理口令** → 静默解锁顶部的 **「内容管理」** 标签页，以及每个厅房内的 **编辑 / 换文件夹 / 浏览 Drive 选文件 / 上传照片与 PDF / 设为封面 / 删除 / 同步 / 排序 / 备份恢复 / 预览同事视角**。
3. 在公共或同事手机上使用后，记得点 `连接 / 设置 → 退出登录`，以免留下管理员登录状态。

---

## 快捷直达链接（适合发 WhatsApp）

在网页地址后加上园区标签即可直达对应园区筛选，例如：
- `https://你的用户名.github.io/nirvana-gallery/#semenyih`（士毛月）
- `https://你的用户名.github.io/nirvana-gallery/#n2`（N2 生命馆）
- `https://你的用户名.github.io/nirvana-gallery/#n3`（N3 艺术馆）
- 也可直接点网页园区栏旁边的 **「复制链接」** 按钮分享。
