# 贴好 · AI 复制排版助手

**[打开贴好，直接使用](https://m1hat0.github.io/tiehao-markdown-paste/)**　·　[English](#english)　·　[反馈问题](https://github.com/m1hat0/tiehao-markdown-paste/issues/new?template=feedback.md)

从 ChatGPT、DeepSeek 复制了一段回答，发到微信却满是 `##` 和 `**`？把原文粘到贴好，选择要贴到哪里，确认预览后复制。免费、免登录，正文在浏览器本地整理。

[![贴好界面，左边是含有 Markdown 表格的徒步计划，右边是适合发到微信群的分行文字](preview.png)](https://m1hat0.github.io/tiehao-markdown-paste/)

## 同一份内容，三种粘贴方式

| 要贴到哪里 | 复制结果 |
| --- | --- |
| 微信、群聊、备忘录 | 去掉常见 Markdown 标记，简单表格变成逐行文字 |
| Word、WPS 文字 | 复制带有标题、加粗、列表和表格的富文本，粘贴时选「保留源格式」 |
| Excel、WPS 表格 | 提取一张表，用制表符分列，跳过正文。若有多张表可单独选择 |

试试首页的「AI 回答」示例，切换三个选项看看差别。要修复从 PDF 复制的文字断行，勾选「合并 PDF 断行」并核对结果。支持 `Ctrl / ⌘ + V` 粘贴和 `Ctrl / ⌘ + Enter` 复制。

## 数据与限制

- 点击「粘贴替换」会请求浏览器读取剪贴板中的文字。也可直接在输入框里粘贴。没有内容上传、分析脚本或外部依赖。GitHub Pages 提供网页托管。
- 处理常用 Markdown 和简单表格，每次最多 60,000 字符。暂不转换公式、图片、合并单元格或 PDF 文件。复杂排版请核对实际粘贴效果。
- 表格版会在疑似公式的内容前添加英文单引号。编号或日期可能被接收软件转换，必要时先把目标区域设为文本。
- [离线下载 ZIP](https://github.com/m1hat0/tiehao-markdown-paste/archive/refs/heads/main.zip) 后解压，双击 `index.html` 即可使用。剪贴板权限受限时请手动复制粘贴。

## English

**[Try TieHao in your browser](https://m1hat0.github.io/tiehao-markdown-paste/)** · [Report a formatting issue](https://github.com/m1hat0/tiehao-markdown-paste/issues/new?template=feedback.md)

Clean up Markdown from ChatGPT, DeepSeek or other AI tools before pasting. Switch between readable chat text, rich text for Microsoft Word or WPS, and tab-separated data for Excel. Pick an individual table from a longer answer or join broken lines copied from a PDF.

The interface supports English and Chinese. Text processing stays in your browser. The single HTML file also works offline. Check the preview before pasting, especially for dates, leading zeros and formula-like cells. Complex math, images and merged cells are outside this version.

Run the optional tests with `node --test test.cjs`. No packages or build step required.

AI 辅助开发 · Built with AI assistance.
