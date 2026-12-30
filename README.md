# my-wed · 周玉锋个人主页

在本目录运行 `npm run dev` 或 `node server.mjs`，打开[新版画册](http://127.0.0.1:5173/)。[原版对照](http://127.0.0.1:5173/original.html)保留了最初下载的前端预览及两处资源修复。服务仅监听本机，支持视频分段读取。按 Ctrl+C 停止。

## 栏目与素材

| 页 | 栏目 | 内容 |
| --- | --- | --- |
| [封面](http://127.0.0.1:5173/#home) | 周玉锋 | 乐启享资深教师、教学理念、栏目入口、滚动照片 |
| [01](http://127.0.0.1:5173/#about) | 关于我 | 个人简介、教学理念和师生合影 |
| [02](http://127.0.0.1:5173/#showcase) | 项目展示 | [乐享英语](https://eng.codebn.cn/)、[乐享数学](https://math.codebn.cn/)、[乐享造物](https://codebn.cn/forest/)和[乐享岛](https://codebn.cn/lexiang/)的海报、介绍与体验入口 |
| [03](http://127.0.0.1:5173/#courses) | 课程方向 | Scratch 编程、Python 编程、机器人创客和 AI 课程，每门课配有可重复播放的示例动画 |
| [04](http://127.0.0.1:5173/#projects) | 创客作品 | 机器人、电脑组装、教学应用与工具截图 |
| [05](http://127.0.0.1:5173/#classroom) | 课堂影像 | 课堂相册、七段精选短片和原版封面视频 |
| [06](http://127.0.0.1:5173/#awards) | 赛事荣誉 | 参赛指导、现场照片、奖牌与证书 |
| [联系](http://127.0.0.1:5173/#contact) | 联系与合作 | 微信和抖音二维码 |

点击顶部导航、底部圆点或使用左右方向键、滚轮、滑动手势翻页。桌面端可拖动内页照片调整拼贴，点击照片可放大。按 Esc 关闭媒体窗口。

## 编辑

新版采用模板的画册结构和内嵌的 Lexend、Pinyon Script 字体，按浏览器宽高自适应。预览不需要安装第三方依赖。

- `public/index.html` 包含首屏、导航和媒体窗口。封面使用仓库里的真人透明人像（public/portrait.png），点击可查看个人相册的原照。人像的尺寸与位置由 `public/portfolio.css` 中的 `.portrait` 控制。
- `public/content.js` 维护栏目、文案、相册分组与拼贴布局。拼贴使用的图片需要同时出现在该栏目的相册中。
- `public/courses.js` 和 `public/courses.css` 负责课程海报与演示。手势识别是本地模拟，不使用摄像头。
- `public/sounds/` 下的四段 MP3 与课程编号对应。点击演示时播放，切换演示或离开课程页时停止。课程页右上角可关闭音效，浏览器会记住选择。
- `public/media.js` 对应照片、课程图、应用截图和视频文件。新照片追加到数组末尾即可保留既有编号。
- `public/sky-lab.png` 是为封面生成的科创场景背景，联系页也使用它作底图。
- `public/portfolio.css` 负责桌面和移动端布局，各栏目按 `data-chapter` 设置底色。`public/portfolio.js` 处理翻页、拖动和媒体查看。
- `public/assets`、`public/media` 和根目录中的照片来自[原站](https://zyf.codebn.cn/)。原站公开的是构建文件，未取得原始 React 工程。原版对照中将缺失的 JPG 改为同名 WebP，并移除失效的字体样式导入。

原站简介的“六年”和成果区的“4 年”口径不同，画册暂未标注教龄。参赛人数沿用原站的 300+。未配置网址的抖音入口改为原站二维码。

## 图片维护与验收

使用 Node.js 启动本地预览，无需额外安装包。发布用的 WebP 文件保存在 public/optimized，按原相册编号命名。改动照片顺序、封面或项目图后，可在开发机执行以下命令重新生成并检查。生成器使用 Sharp 0.35.3，运行网站不依赖 Sharp。

~~~sh
npm install --no-save --package-lock=false sharp@0.35.3
node tools/generate.mjs
node tools/check.mjs
~~~

相册预览按栏目读取，放大时才读取大图。视频在打开播放器后加载，翻页或关闭后停止。证书、微信和抖音二维码保留原文件。部署时先发布新资源和脚本，最后切换首页。保留 assets 和 media 目录中的历史素材，避免旧链接失效。
