# 作品集网站

## 打开方式

直接双击根目录的 `index.html` 即可浏览。完整目录结构需要保留，因为首页和两个新增专题页会读取现有项目文件夹中的图片与视频。

推荐使用本地静态服务器预览，以获得更稳定的视频加载体验：

```powershell
python -m http.server 4173
```

然后访问 `http://localhost:4173/`。

## 页面结构

- `index.html`：作品集首页与全部项目入口
- `ip-design.html`：XINGYA / Purple Li 原创 IP 专题
- `aigc-visual.html`：AI 短片与角色视觉创作专题
- 三个原有案例页继续保留，并从首页进入

## 替换个人信息

优先编辑 `portfolio-data.js` 中的 `profile`：

- `name`
- `title`
- `tagline`
- `location`
- `availability`
- `email`
- `bio`

同时把 `index.html` 中的 `mailto:yourname@example.com` 替换为真实邮箱。

## 页面内编辑

鼠标移到左上角可看到编辑工具；也可按 `E` 开关编辑模式，按 `Ctrl/Cmd + S` 保存。修改会保存在浏览器本地，点击“导出 HTML”可下载包含当前文字修改的页面文件。

## 部署

部署时请上传整个根目录，确保中文文件夹名称与层级不变。可使用 GitHub Pages、Cloudflare Pages 或任意静态托管服务；入口文件为根目录 `index.html`。
