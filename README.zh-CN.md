[English](README.md) | **简体中文** | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [العربية](README.ar.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/narrata-banner-dark.png">
  <img alt="Narrata: a free, open-source read-aloud app. The voice runs in your browser and highlights each word as it reads." src="docs/readme/narrata-banner-light.png">
</picture>

<p align="center">
  <a href="https://kernel-hunter.github.io/narrata/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/readme/open-narrata-dark.png">
      <img alt="Open Narrata" src="docs/readme/open-narrata-light.png" width="239">
    </picture>
  </a>
</p>

<p align="center">
  <a href="#chrome-扩展">Chrome 扩展</a> ·
  <a href="#语音与许可证">语音</a> ·
  <a href="#隐私">隐私</a>
</p>

> 这是精简版翻译。完整且以英文为准的版本是 [README.md](README.md)，其中还有未在此翻译的「How it works」「Development」「Credits」三节。

**Narrata** 可以朗读 PDF、EPUB、网页和你自己的文字，并在朗读时逐词高亮。它只能朗读英文：语音是美式和英式英语。语音在你的电脑上、在浏览器里运行：你读的内容不会被上传，不需要账号，一次性下载之后可以离线使用。它是 Speechify 的免费开源（MIT）替代品，提供网页应用和一个可以朗读当前页面的 Chrome 扩展。

![Narrata reading a PDF aloud, with the spoken word highlighted on the page](docs/demo.gif)

<p align="center"><sub>用自然语音朗读 PDF。高亮逐词跟随语音。</sub></p>

## 快速开始

**网页应用：** 打开 [kernel-hunter.github.io/narrata](https://kernel-hunter.github.io/narrata/)。选一种语音，然后试听示例、打开文件或粘贴文字。无需安装，不过浏览器可以把它安装成应用。

**Chrome 扩展：** 暂时不在 Chrome 网上应用店。[从 Releases 下载并加载](#chrome-扩展)，几步就能完成。

<details>
<summary>从源码运行</summary>

需要 Node.js 22 或更高版本以及 pnpm。

```sh
pnpm install
pnpm dev
```

然后打开 http://localhost:5330。其他命令见英文 README 的 [Development](README.md#development)。

</details>

## 功能

- **逐词高亮。** 正在读的词会被高亮，页面跟着它滚动。点击任意一个词，就从那里开始读。
- **PDF、EPUB 和网页。** PDF（在原始页面上，或作为重排文本）、EPUB 电子书、保存下来的网页、Markdown 和文本文件，也可以是你粘贴的文字。
- **在你的设备上运行的语音。** 28 种自然语音（美式和英式英语），另有 3 种适合旧电脑的快速语音。
- **发音设置。** 把名字或术语按读音写出来，就能教它怎么念（把 "Siobhan" 写成 "shiv awn"）。这份列表适用于网页应用中的每个文档、每种语音和每次音频导出。
- **0.5 倍到 3 倍速。** 音调保持自然。
- **阅读设置。** 阅读字体、字号和行距，包括 OpenDyslexic 字体。有浅色和深色主题。
- **记住阅读位置。** 每个文档都会从你上次停下的地方打开。
- **音频导出。** 把文档保存为音频文件（.m4a；浏览器无法编码 AAC 时为 .wav）。
- **键盘和媒体键。** 支持键盘快捷键、媒体键和锁屏控制，可以安装成应用。

## 与同类产品的对比

Speechify 一列的内容来自它的[价格页面](https://speechify.com/pricing/)，核对日期为 2026 年 10 月 30 日。NaturalReader 一列的内容来自它的[帮助中心](https://help.naturalreaders.com/en/articles/8854700-plans-pricing-personal-version)，核对日期为 2026 年 11 月 30 日；它自己的各个页面上价格不一致，做决定之前请再确认一下。

| | Narrata | Speechify | NaturalReader |
| --- | --- | --- | --- |
| 价格 | 免费 | 有免费版；Premium 每年 $139 或每月 $29 | 有免费版，其中较好的语音每天有使用上限；另有付费方案 |
| 语音 | 28 种自然语音和 3 种快速语音，仅英文 | 免费版：10 种「robotic sounding」语音。Premium：1000 多种自然语音，60 多种语言 | 有免费语音，付费方案包含高级语音 |
| 速度 | 最高 3 倍 | 免费版最高 1.5 倍，Premium 最高 5 倍 | 未核实 |
| 能否离线使用 | 可以，需要一次性下载语音 | 未核实 | 未核实 |
| 文字是否离开设备 | 否 | 未核实 | 未核实 |
| 运行位置 | 网页应用、Chrome 扩展（目前需「加载已解压的扩展程序」） | iPhone、iPad、Android、Mac、Windows、网页、Chrome 和 Edge 扩展 | 网页、手机应用、Chrome 扩展 |
| AI 摘要和对话 | 无 | Premium | 未核实 |
| 源代码 | 开源，MIT | 闭源 | 闭源 |

Speechify 支持的语言和设备多得多。Narrata 只读英文，只在电脑上运行，但它是免费的，你的文档也始终留在这台电脑上。

## 语音与许可证

下载任何东西之前，Narrata 会先问你想用哪种语音：

![The first-run voice choice: natural voice, 178 MB, or fast voice, 64 MB, with a speed test recommendation](docs/readme/voice-choice.png)

| | 自然语音 | 快速语音 |
| --- | --- | --- |
| 模型 | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | [Piper](https://github.com/rhasspy/piper)（Kristin、John、Cori） |
| 下载大小 | 178 MB（在显卡上运行需要 326 MB） | 64 MB |
| 音质 | 接近真人朗读 | 清晰，但机械感更强 |
| 要求 | 近几年的电脑 | 几乎任何电脑都能用 |

Narrata 会根据对你电脑的快速检查给出建议：核心数、浏览器报告的内存、是否支持 WebGPU，以及一次 0.2 秒的 WebAssembly 速度测试。这个速度测试是对照自然语音的实测数据校准的：一台 Apple M5 笔记本，以及同一台笔记本被操作系统降速到约 2、4 和 7 倍慢的情况（`scripts/bench/device-check.mjs`）。这只是一个估计，你随时可以在语音菜单里切换。选择快速语音时只会下载那一种语音；自然语音只有在你以后用到时才会下载。

如果朗读时发现自然语音太慢，Narrata 会提示一次，建议切换到快速语音。

| 语音 | 许可证 | 说明 |
| --- | --- | --- |
| Kokoro-82M，28 种英语语音 | Apache-2.0 | 使用[带词级时间戳的 ONNX 导出版本](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX-timestamped)，在运行时下载。 |
| Piper Kristin 和 Cori | MIT | 由 Bryce Beattie 基于公有领域的 [LibriVox](https://librivox.org/) 录音从零训练。 |
| Piper John | MIT | 在 Kristin 的基础上微调，同样使用公有领域的 LibriVox 录音。 |

其他大多数 Piper 语音是从 "lessac" 语音微调来的，它的录音只授权用于非商业研究，所以 Narrata 不提供它们。Piper 通常需要 eSpeak NG（GPL）把文字转成音素；Narrata 使用自己的音素转换器（misaki 的 TypeScript 移植版），因此不包含任何 eSpeak 代码或数据。Narrata 本身是 MIT 许可；它包含的全部第三方内容见 [NOTICE](NOTICE)。

## 隐私

一切都在你的浏览器里运行。应用会在第一次使用时，从 Hugging Face 下载你选的语音（另一种语音只在你以后选用时才下载）。应用打开期间，它还会检查自己所在的站点有没有新版本（一个很小的 `version.json` 文件），有的话会提示重新加载。除此之外，它自己不会发出任何网络请求：没有统计分析，没有服务器，没有账号。你的文档、阅读位置、设置和发音列表都保存在浏览器的存储里（IndexedDB、local storage 和 Origin Private File System），不会被上传。清除浏览器里该网站的数据，或者在「More」「About and storage」下选择 **Remove voice data**，就能删除它们。

## Chrome 扩展

这个扩展直接在网页上朗读，在页面上高亮正在读的词，并给当前句子加上底色。它使用和网页应用相同的语音，在扩展内部运行。

![Reading an article with the extension: the current word and sentence are highlighted on the page, with the floating player in the corner](docs/screenshots/ext-reading.png)

它暂时不在 Chrome 网上应用店。安装方法：

1. 从[最新版本](https://github.com/Kernel-Hunter/narrata/releases/latest)下载 `narrata-extension-<version>.zip`，解压到一个你会长期保留的文件夹。
2. 打开 `chrome://extensions`，开启 **Developer mode**，点击 **Load unpacked**，选择那个文件夹。
3. 在文章页面上点击 Narrata 按钮并选择 **Read this page**，或者按 Alt+Shift+R。第一次使用时，播放器会问你要下载哪种语音。

如果想自己构建：安装 [Node.js](https://nodejs.org/) 22 或更高版本和 [pnpm](https://pnpm.io/installation)，在本文件夹里运行 `pnpm install`，再运行 `pnpm build:ext`，然后加载 `dist-ext` 文件夹。

**更新。** Chrome 不会更新用这种方式加载的扩展。有新版本时，Narrata 的弹出窗口会提示你。更新步骤：

1. 从发布页面下载新的 zip。
2. 解压，把里面的文件复制到你的 Narrata 文件夹里，覆盖旧文件。
3. 在 `chrome://extensions` 里点击 Narrata 的重新加载按钮。

请始终使用同一个文件夹。Chrome 会把未打包的扩展和它所在的文件夹绑定，所以换一个文件夹加载，或者先移除扩展再加载，都会丢失设置和已下载的语音。

它能做什么：

- **Read this page** 会（用 Readability，在页面的副本上）找出文章正文并朗读。页面本身不会被修改：高亮是用 CSS Custom Highlight API 绘制的。
- **Read selection**（Alt+Shift+S，或右键菜单）只朗读选中的文字。**Start reading from here**（右键菜单）从那一段开始读。
- 点击页面上的任意一个词就能跳到那里。页面会跟着语音滚动；你自己滚动页面后，它就不再跟随，直到你按 **Back to current**。
- 悬浮播放器有播放和暂停、上一句和下一句、速度和语音。Alt+Shift+P 可以在任何地方播放或暂停。快捷键可以在 `chrome://extensions/shortcuts` 里修改。
- Chrome 不允许扩展读取它自己的页面、网上应用店，以及内置 PDF 查看器里的 PDF。PDF 和 EPUB 请用网页应用。

| 权限 | 用途 |
| --- | --- |
| `activeTab` | 读取你正在浏览的页面，仅在你点击按钮、使用快捷键或右键菜单之后。 |
| `scripting` | 把播放器和高亮添加到该页面。 |
| `offscreen` | 在一个隐藏的扩展页面里运行语音模型并播放音频。 |
| `storage` | 记住你的速度、语音和模型选择。 |
| `contextMenus` | 右键菜单项。 |

扩展没有主机权限。它的内容安全策略只允许连接 Hugging Face（用于下载语音）和 `api.github.com`（弹出窗口最多每天一次，用它检查有没有新版本）。这个请求不会发送任何关于你所读内容的信息。

## 浏览器支持

本版本检查过的内容（2026 年 10 月 30 日，Apple M5 笔记本上的 macOS 27）及检查方式：

| 浏览器 | 结果 |
| --- | --- |
| Chrome for Testing 156（Playwright） | 可用。在扩展里，自然语音在显卡上以 6.1 倍实时速度运行。 |
| Chromium 152（基于 Electron 的嵌入式浏览器） | 可用。Service worker 让页面成为跨源隔离（4 个线程）；检测到了 WebGPU。 |
| Safari 27 | 未知。没有测试：要自动化它，需要修改 Safari 的一项设置。 |
| Firefox、Edge，以及 Windows、Linux 或 Android 上的 Chrome | 未知。本版本没有测试。Edge 与 Chrome 使用相同的引擎。 |

如果你试了某个没有测试过的浏览器，欢迎提一个 issue，说明能不能用（以及「关于」对话框里显示的语音和设备），这会很有帮助。

Narrata 需要支持 SIMD 的 WebAssembly。使用多个处理器线程需要跨源隔离，应用的 service worker 在任何静态托管上都能提供，所以你不需要自己配置。

## 较慢的电脑

自然语音跑得多快取决于电脑。在 Apple M5 笔记本上，它在显卡上每秒大约生成 7 秒的语音，在处理器上用 4 个线程每秒生成 2 到 2.5 秒。低于大约 1 倍实时速度时，无论缓冲多少音频，自然语音都跟不上播放，这时快速语音就派上用场了。完整的模拟慢速电脑测量表见英文 [README.md](README.md#slower-computers)。

在较慢的电脑上，播放器会这样做：

- 如果生成速度只比播放略快，最开始的几个片段会切得很短，先攒出一点余量。
- 如果比播放慢，播放器会等到攒够音频、能一直播到下一分钟结束为止（最多 10 秒），并显示「Preparing audio」和预计时间。
- Chrome 会降低后台标签页的速度。当播放在后台标签页里等待音频，或者正在导出时，播放器会播放一个远低于听觉范围的音调（20 Hz，-60 dB），让生成保持全速。

## 参与贡献

欢迎提交 bug 报告、修复和小的改进。提交修改请看 [CONTRIBUTING.md](CONTRIBUTING.md)，报告安全问题请看 [SECURITY.md](SECURITY.md)。欢迎翻译这份 README，也欢迎母语者指出翻译中的错误，请通过 pull request 提交；英文 README 是准确的源文本。

## 许可证

MIT。详见 [LICENSE](LICENSE)，所含第三方作品见 [NOTICE](NOTICE)。
