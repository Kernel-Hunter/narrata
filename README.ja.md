[English](README.md) | [简体中文](README.zh-CN.md) | **日本語** | [한국어](README.ko.md) | [Español](README.es.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [العربية](README.ar.md)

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
  <a href="#chrome-拡張機能">Chrome 拡張機能</a> ·
  <a href="#音声とライセンス">音声</a> ·
  <a href="#プライバシー">プライバシー</a>
</p>

> 抄訳です。完全版で正本となるのは英語の [README.md](README.md) で、ここでは訳していない「How it works」「Development」「Credits」の各節もそちらにあります。

**Narrata** は、PDF、EPUB、Web ページ、自分で用意したテキストを読み上げ、読んでいる単語を1語ずつハイライトします。読み上げは英語のみで、音声はアメリカ英語とイギリス英語です。音声はお使いのコンピューター上、ブラウザー内で動きます。読んだ内容はアップロードされず、アカウントも不要で、最初に一度ダウンロードすればオフラインでも使えます。Speechify の無料のオープンソース（MIT）代替で、Web アプリと、開いているページを読み上げる Chrome 拡張機能があります。

![Narrata reading a PDF aloud, with the spoken word highlighted on the page](docs/demo.gif)

<p align="center"><sub>自然な音声で PDF を読み上げているところ。ハイライトは音声に合わせて1語ずつ進みます。</sub></p>

## はじめに

**Web アプリ：** [kernel-hunter.github.io/narrata](https://kernel-hunter.github.io/narrata/) を開き、音声を選んで、サンプルを試すかファイルを開くかテキストを貼り付けます。インストールは不要ですが、ブラウザーからアプリとしてインストールすることもできます。

**Chrome 拡張機能：** Chrome ウェブストアにはまだありません。[リリースからダウンロードして読み込めば](#chrome-拡張機能)、数ステップで使えます。

<details>
<summary>ソースから実行する</summary>

Node.js 22 以降と pnpm が必要です。

```sh
pnpm install
pnpm dev
```

そのあと http://localhost:5330 を開きます。ほかのコマンドは英語版 README の [Development](README.md#development) を見てください。

</details>

## 機能

- **単語ハイライト。** 読み上げ中の単語がハイライトされ、ページもそれに付いてきます。単語をクリックすると、そこから読み始めます。
- **PDF、EPUB、Web ページ。** PDF（元のページのまま、またはリフローしたテキストで）、EPUB の本、保存した Web ページ、Markdown とテキストファイル、貼り付けたテキストに対応します。
- **端末上で動く音声。** 自然な音声が28種類（アメリカ英語とイギリス英語）、古いコンピューター向けの高速な音声が3種類あります。
- **発音の登録。** 名前や用語を、聞こえ方どおりに書いて教えられます（"Siobhan" を "shiv awn" と書くなど）。この一覧は、Web アプリのすべてのドキュメント、音声、音声書き出しに適用されます。
- **0.5倍から3倍までの速度。** 声の高さは自然なままです。
- **読書の設定。** 読書用フォント、文字サイズ、行間（OpenDyslexic フォントを含む）。ライトとダークのテーマ。
- **読んだ位置を記憶。** どのドキュメントも、前に止めたところから開きます。
- **音声の書き出し。** ドキュメントを音声ファイルとして保存します（.m4a。ブラウザーが AAC をエンコードできない場合は .wav）。
- **キーボードとメディアキー。** キーボードショートカット、メディアキー、ロック画面のコントロールに対応し、アプリとしてインストールできます。

## 比較

Speechify の列は[料金ページ](https://speechify.com/pricing/)から、2026年10月30日に確認した内容です。NaturalReader の列は[ヘルプセンター](https://help.naturalreaders.com/en/articles/8854700-plans-pricing-personal-version)から、2026年11月30日に確認した内容です。NaturalReader は自社のページ間で価格が食い違っているため、決める前にご自身で確認してください。

| | Narrata | Speechify | NaturalReader |
| --- | --- | --- | --- |
| 価格 | 無料 | 無料プランあり。Premium は年 $139 または月 $29 | 無料プランあり（質の高い音声には1日の上限）。有料プランもあり |
| 音声 | 自然な音声28種と高速な音声3種、英語のみ | 無料：10種の「robotic sounding」な音声。Premium：1000種以上の自然な音声、60以上の言語 | 無料の音声あり。有料プランでプレミアム音声 |
| 速度 | 最大3倍 | 無料は最大1.5倍、Premium は5倍 | 未確認 |
| オフラインで使える | はい（音声を最初に一度ダウンロードした後） | 未確認 | 未確認 |
| テキストが端末の外に出る | いいえ | 未確認 | 未確認 |
| 動作環境 | Web アプリ、Chrome 拡張機能（今のところ「パッケージ化されていない拡張機能を読み込む」方式） | iPhone、iPad、Android、Mac、Windows、Web、Chrome と Edge の拡張機能 | Web、モバイルアプリ、Chrome 拡張機能 |
| AI 要約とチャット | なし | Premium | 未確認 |
| ソースコード | 公開、MIT | 非公開 | 非公開 |

Speechify は、対応する言語も端末もはるかに多いです。Narrata は英語のみで、コンピューターで動きますが、無料で、ドキュメントがそのコンピューターの外に出ることはありません。

## 音声とライセンス

何かをダウンロードする前に、Narrata はどの音声を使うかを尋ねます。

![The first-run voice choice: natural voice, 178 MB, or fast voice, 64 MB, with a speed test recommendation](docs/readme/voice-choice.png)

| | 自然な音声 | 高速な音声 |
| --- | --- | --- |
| モデル | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | [Piper](https://github.com/rhasspy/piper)（Kristin、John、Cori） |
| ダウンロード | 178 MB（グラフィックチップで動かす場合は 326 MB） | 64 MB |
| 音質 | 人が読むのに近い | はっきりしているが、より合成音声らしい |
| 必要な環境 | ここ数年のコンピューター | ほとんどのコンピューターで動作 |

お使いのコンピューターを簡単に調べて、おすすめを提案します。調べるのは、コア数、ブラウザーが報告するメモリ、WebGPU が使えるか、そして0.2秒の WebAssembly 速度テストです。この速度テストは、自然な音声を実測した結果に合わせて較正してあります。測定は Apple M5 のノートパソコンと、同じノートパソコンをオペレーティングシステムで約2倍、4倍、7倍遅くしたものです（`scripts/bench/device-check.mjs`）。あくまで推定で、音声は音声メニューからいつでも切り替えられます。高速な音声を選んだときは、その音声だけをダウンロードします。自然な音声は、あとで使ったときにだけダウンロードされます。

自然な音声が読み上げ中に遅すぎると分かった場合は、Narrata が一度だけ高速な音声への切り替えを提案します。

| 音声 | ライセンス | 備考 |
| --- | --- | --- |
| Kokoro-82M、英語の音声28種 | Apache-2.0 | [単語タイムスタンプ付きの ONNX エクスポート](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX-timestamped)を、実行時にダウンロードして使います。 |
| Piper の Kristin と Cori | MIT | Bryce Beattie が、パブリックドメインの [LibriVox](https://librivox.org/) の録音からゼロから学習させたものです。 |
| Piper の John | MIT | Kristin からファインチューニングしたもので、こちらもパブリックドメインの LibriVox の録音です。 |

ほかの Piper の音声の多くは "lessac" 音声からファインチューニングされていて、その録音は非商用の研究にしか使えないライセンスのため、提供していません。Piper は通常、テキストを音素に変換するのに eSpeak NG（GPL）を必要としますが、Narrata は独自の音素変換（misaki の TypeScript 移植版）を使うので、eSpeak のコードもデータも含まれません。Narrata 自体は MIT です。含まれているものはすべて [NOTICE](NOTICE) にあります。

## プライバシー

すべてブラウザー内で動きます。アプリは、選んだ音声を最初に一度 Hugging Face からダウンロードします（もう一方の音声は、あとで選んだときだけ）。開いている間は、読み込み元のサイトに新しいバージョンがないかも確認し（小さな `version.json` ファイル）、あれば再読み込みを提案します。それ以外には、アプリ自身がネットワークリクエストを送ることはありません。アナリティクスも、サーバーも、アカウントもありません。ドキュメント、読んだ位置、設定、発音の一覧は、ブラウザーのストレージ（IndexedDB、ローカルストレージ、Origin Private File System）に残り、アップロードされることはありません。ブラウザーでサイトのデータを消去するか、More の About and storage にある **Remove voice data** を使うと削除されます。

## Chrome 拡張機能

拡張機能は、Web ページをその場で読み上げ、読んでいる単語をページ上でハイライトし、その文に色を付けます。Web アプリと同じ音声を、拡張機能の内部で動かして使います。

![Reading an article with the extension: the current word and sentence are highlighted on the page, with the floating player in the corner](docs/screenshots/ext-reading.png)

Chrome ウェブストアにはまだありません。インストールの手順は次のとおりです。

1. [最新のリリース](https://github.com/Kernel-Hunter/narrata/releases/latest)から `narrata-extension-<version>.zip` をダウンロードし、ずっと残しておくフォルダーに展開します。
2. `chrome://extensions` を開き、**Developer mode** をオンにして、**Load unpacked** をクリックし、そのフォルダーを選びます。
3. 記事のページで Narrata のボタンをクリックして **Read this page** を選ぶか、Alt+Shift+R を押します。初回は、プレーヤーがどの音声をダウンロードするかを尋ねます。

自分でビルドする場合は、[Node.js](https://nodejs.org/) 22 以降と [pnpm](https://pnpm.io/installation) をインストールし、このフォルダーで `pnpm install` と `pnpm build:ext` を実行して、`dist-ext` フォルダーを読み込みます。

**更新。** この方法で読み込んだ拡張機能は、Chrome が更新してくれません。新しいバージョンが出ると、Narrata のポップアップでお知らせします。更新の手順は次のとおりです。

1. リリースページから新しい zip をダウンロードします。
2. 展開して、中のファイルを Narrata のフォルダーに上書きコピーします。
3. `chrome://extensions` で、Narrata の再読み込みボタンをクリックします。

同じフォルダーを使い続けてください。Chrome はパッケージ化されていない拡張機能をフォルダーに結び付けるため、別のフォルダーから読み込んだり、拡張機能をいったん削除したりすると、設定とダウンロード済みの音声が失われて最初からになります。

できること：

- **Read this page** は、（ページのコピーに対して Readability を使って）記事を見つけて読み上げます。ページ自体は変更されません。ハイライトは CSS Custom Highlight API で描画しています。
- **Read selection**（Alt+Shift+S、または右クリック）は、選択したテキストだけを読み上げます。**Start reading from here**（右クリック）は、その段落から読み始めます。
- ページ上の単語をクリックすると、そこへ移動します。ページは音声に合わせてスクロールします。自分でスクロールすると、**Back to current** を押すまで追従を止めます。
- フローティングプレーヤーには、再生と一時停止、前後の文への移動、速度、音声があります。Alt+Shift+P でどこからでも再生と一時停止ができます。ショートカットは `chrome://extensions/shortcuts` で変更できます。
- Chrome は、拡張機能が Chrome 自身のページ、ウェブストア、内蔵の PDF ビューアーで開いた PDF を読むことを許可していません。PDF と EPUB には Web アプリを使ってください。

| 権限 | 理由 |
| --- | --- |
| `activeTab` | 今開いているページを読むため。ボタンをクリックしたとき、ショートカットを使ったとき、右クリックメニューを使ったときだけです。 |
| `scripting` | そのページにプレーヤーとハイライトを追加するため。 |
| `offscreen` | 非表示の拡張機能ページで、音声モデルを動かして音声を再生するため。 |
| `storage` | 速度、音声、モデルの選択を記憶するため。 |
| `contextMenus` | 右クリックメニューの項目。 |

ホスト権限はありません。拡張機能のコンテンツセキュリティポリシーは、音声のダウンロード用の Hugging Face と、ポップアップが新しいリリースを1日に最大1回確認する `api.github.com` への接続だけを許可しています。このリクエストで、読んでいる内容が送られることはありません。

## ブラウザーの対応状況

このリリースで確認した内容（2026年10月30日、Apple M5 ノートパソコンの macOS 27）と、その方法です。

| ブラウザー | 結果 |
| --- | --- |
| Chrome for Testing 156（Playwright） | 動作します。拡張機能では、自然な音声がグラフィックチップ上でリアルタイムの 6.1 倍で動きました。 |
| Chromium 152（Electron ベースの組み込みブラウザー） | 動作します。Service worker によりページがクロスオリジン分離され（4スレッド）、WebGPU が検出されました。 |
| Safari 27 | 不明です。テストしていません。自動化するには Safari の設定を変更する必要があります。 |
| Firefox、Edge、Windows・Linux・Android の Chrome | 不明です。このリリースではテストしていません。Edge は Chrome と同じエンジンを使っています。 |

テストしていないブラウザーを試した場合は、動いたかどうか（と、About ダイアログに表示される音声と端末）を issue で知らせてもらえると助かります。

Narrata には SIMD に対応した WebAssembly が必要です。複数のプロセッサースレッドにはクロスオリジン分離が必要で、アプリの service worker がどの静的ホスティングでもそれを提供するため、自分で設定する必要はありません。

## 遅いコンピューター

自然な音声の速さはコンピューター次第です。Apple M5 のノートパソコンでは、グラフィックチップで1秒あたり約7秒分、プロセッサーの4スレッドでは1秒あたり2〜2.5秒分の音声を生成します。リアルタイムの約1倍を下回ると、どれだけ音声をバッファーしても自然な音声は再生に追い付けなくなり、そこで高速な音声が役に立ちます。遅いコンピューターをエミュレートした測定結果の表は、英語版の [README.md](README.md#slower-computers) にあります。

遅いコンピューターでのプレーヤーの動作：

- 生成が再生よりわずかに速い場合は、最初のチャンクを短くして先行分を作ります。
- 再生より遅い場合は、次の1分の終わりまで止まらずに再生できる量の音声がたまるまで待ち（最大10秒）、見積もりとともに「Preparing audio」と表示します。
- Chrome は非表示のタブを遅くします。非表示のタブで音声の生成待ちになっているときや書き出し中は、生成が全速で動き続けるように、聞こえない低さの音（20 Hz、-60 dB）をプレーヤーが再生します。

## コントリビュート

バグ報告、修正、小さな改善を歓迎します。変更を送るには [CONTRIBUTING.md](CONTRIBUTING.md) を、セキュリティの問題の報告には [SECURITY.md](SECURITY.md) を見てください。この README の翻訳も歓迎します。ネイティブスピーカーの方からの訂正も歓迎しますので、pull request で送ってください。英語版の README が元になる正本です。

## ライセンス

MIT。[LICENSE](LICENSE) と、含まれるサードパーティの成果物については [NOTICE](NOTICE) を見てください。
