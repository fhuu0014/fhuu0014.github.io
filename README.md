# 胡枫林 · 个人主页

胡枫林的 React 个人博客。Node.js 24 + npm。依赖在 node_modules，npm 缓存在 .cache/npm。

## 本地预览

第一次从仓库下载后先运行 `npm ci`。本机已安装依赖，可以直接双击「预览.cmd」，或在项目目录执行以下命令。

```powershell
npm.cmd run build
npm.cmd run preview
```

打开 http://127.0.0.1:4173/ 。关闭预览终端即可停止服务。修改界面时可用 `npm.cmd run dev` 热更新。预览服务运行时，在另一终端用 `npm.cmd test` 检查本机 Chrome 中的文章、菜单和交互，截图保存在 output/playwright。

## 编辑

- content.json 中的 posts 按随笔列表的顺序排列。新文章放在最前面，slug 用小写英文、数字和连字符。保留旧 slug 可沿用旧链接。
- site 保存联系方式。src/main.jsx 的 Hero 和 Education 组件展示个人介绍和教育背景。src/Bund.jsx 绘制首屏上海天际线。
- src/portfolio.js 保存项目、实习和照片顺序。src/Deck.jsx 处理拖拽和键盘切换。src/style.css 控制排版和动效。
- src/media 中的照片是去除原始元数据的网页副本。公司标识来自 Wikimedia Commons 的 [Siemens AG](https://commons.wikimedia.org/wiki/File:Siemens_AG_logo.svg) 与 [Schneider Electric](https://commons.wikimedia.org/wiki/File:SchneiderElectric_Logo.svg)。
- .legacy 是本机第一版备份，.audit 是本地核对记录。二者均不参与构建。

## GitHub Pages

站点地址为 https://fhuu0014.github.io/ 。Pages 从 main 分支的根目录发布。构建时会在 hufenglin385-sketch.github.io/ 下生成旧首页和随笔的跳转页，并保留原 RSS 订阅入口。

React 入口在 src/index.html。根目录的 index.html、assets、notes、404.html、RSS 和站点地图由构建生成。修改源码后运行 `npm run build:pages`，再检查 Git 差异并提交发布文件和源码。命令本身不会推送。站点地址变更时，更新 scripts/pages.mjs 的默认 URL 或通过 SITE_URL 指定完整地址。