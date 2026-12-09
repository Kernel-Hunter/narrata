[English](README.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | **한국어** | [Español](README.es.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [العربية](README.ar.md)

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
  <a href="#chrome-확장-프로그램">Chrome 확장 프로그램</a> ·
  <a href="#음성과-라이선스">음성</a> ·
  <a href="#개인정보-보호">개인정보 보호</a>
</p>

> 요약 번역본입니다. 전체 내용이 담긴 기준 문서는 영어 [README.md](README.md)이며, 여기에 옮기지 않은 「How it works」「Development」「Credits」 항목도 그쪽에 있습니다.

**Narrata**는 PDF, EPUB, 웹 페이지, 직접 입력한 텍스트를 소리 내어 읽어 주고, 읽는 단어를 하나씩 강조 표시합니다. 영어만 읽을 수 있고, 음성은 미국식 영어와 영국식 영어입니다. 음성은 내 컴퓨터의 브라우저 안에서 실행됩니다. 읽는 내용은 업로드되지 않고, 계정도 필요 없으며, 한 번 내려받은 뒤에는 오프라인에서도 동작합니다. Speechify를 대신할 수 있는 무료 오픈 소스(MIT) 앱이고, 웹 앱과 지금 보고 있는 페이지를 읽어 주는 Chrome 확장 프로그램이 있습니다.

![Narrata reading a PDF aloud, with the spoken word highlighted on the page](docs/demo.gif)

<p align="center"><sub>자연스러운 음성으로 PDF를 읽는 모습. 강조 표시가 음성을 따라 단어 단위로 움직입니다.</sub></p>

## 시작하기

**웹 앱:** [kernel-hunter.github.io/narrata](https://kernel-hunter.github.io/narrata/)를 엽니다. 음성을 고른 다음 샘플을 들어 보거나, 파일을 열거나, 텍스트를 붙여 넣으세요. 설치할 필요는 없지만, 브라우저에서 앱으로 설치할 수도 있습니다.

**Chrome 확장 프로그램:** 아직 Chrome 웹 스토어에는 없습니다. [릴리스에서 내려받아 불러오면](#chrome-확장-프로그램) 몇 단계로 쓸 수 있습니다.

<details>
<summary>소스에서 실행하기</summary>

Node.js 22 이상과 pnpm이 필요합니다.

```sh
pnpm install
pnpm dev
```

그다음 http://localhost:5330을 엽니다. 다른 명령은 영어 README의 [Development](README.md#development)를 참고하세요.

</details>

## 기능

- **단어 강조.** 읽고 있는 단어가 강조되고 페이지가 그 위치를 따라갑니다. 아무 단어나 클릭하면 거기서부터 읽습니다.
- **PDF, EPUB, 웹 페이지.** PDF(원본 페이지 그대로, 또는 줄바꿈을 다시 맞춘 텍스트로), EPUB 책, 저장한 웹 페이지, Markdown과 텍스트 파일, 붙여 넣은 텍스트를 지원합니다.
- **기기에서 실행되는 음성.** 자연스러운 음성 28종(미국식·영국식 영어)과 오래된 컴퓨터를 위한 빠른 음성 3종.
- **발음 사전.** 이름이나 용어를 들리는 대로 적어서 읽는 법을 알려 줄 수 있습니다("Siobhan"을 "shiv awn"으로 적는 식). 이 목록은 웹 앱의 모든 문서, 음성, 오디오 내보내기에 적용됩니다.
- **0.5배에서 3배까지 속도 조절.** 음높이는 자연스럽게 유지됩니다.
- **읽기 설정.** 읽기용 글꼴, 크기, 줄 간격(OpenDyslexic 글꼴 포함). 라이트 테마와 다크 테마.
- **읽던 위치 기억.** 모든 문서가 마지막으로 멈춘 곳에서 열립니다.
- **오디오 내보내기.** 문서를 오디오 파일로 저장합니다(.m4a, 브라우저가 AAC를 인코딩할 수 없으면 .wav).
- **키보드와 미디어 키.** 키보드 단축키, 미디어 키, 잠금 화면 컨트롤을 지원하며 앱으로 설치할 수 있습니다.

## 비교

Speechify 열은 [요금 페이지](https://speechify.com/pricing/)를 2026년 10월 30일에 확인한 내용입니다. NaturalReader 열은 [도움말 센터](https://help.naturalreaders.com/en/articles/8854700-plans-pricing-personal-version)를 2026년 11월 30일에 확인한 내용입니다. NaturalReader는 자체 페이지마다 가격이 달라서, 결정하기 전에 직접 확인해 보세요.

| | Narrata | Speechify | NaturalReader |
| --- | --- | --- | --- |
| 가격 | 무료 | 무료 요금제 있음. Premium은 연 $139 또는 월 $29 | 무료 요금제 있음(더 좋은 음성은 하루 사용 한도 있음). 유료 요금제도 있음 |
| 음성 | 자연스러운 음성 28종과 빠른 음성 3종, 영어만 | 무료: "robotic sounding" 음성 10종. Premium: 자연스러운 음성 1000종 이상, 60개 이상의 언어 | 무료 음성이 있고, 유료 요금제에서 프리미엄 음성 |
| 속도 | 최대 3배 | 무료는 최대 1.5배, Premium은 5배 | 확인 안 함 |
| 오프라인 동작 | 예, 음성을 한 번 내려받은 뒤 | 확인 안 함 | 확인 안 함 |
| 텍스트가 기기 밖으로 나가는지 | 아니요 | 확인 안 함 | 확인 안 함 |
| 실행 환경 | 웹 앱, Chrome 확장 프로그램(지금은 "압축해제된 확장 프로그램을 로드합니다" 방식) | iPhone, iPad, Android, Mac, Windows, 웹, Chrome·Edge 확장 프로그램 | 웹, 모바일 앱, Chrome 확장 프로그램 |
| AI 요약과 채팅 | 없음 | Premium | 확인 안 함 |
| 소스 코드 | 공개, MIT | 비공개 | 비공개 |

Speechify는 훨씬 많은 언어와 기기를 지원합니다. Narrata는 영어만 읽고 컴퓨터에서만 실행되지만, 무료이고 문서는 그 컴퓨터 밖으로 나가지 않습니다.

## 음성과 라이선스

무언가를 내려받기 전에, Narrata가 어떤 음성을 쓸지 먼저 묻습니다.

![The first-run voice choice: natural voice, 178 MB, or fast voice, 64 MB, with a speed test recommendation](docs/readme/voice-choice.png)

| | 자연스러운 음성 | 빠른 음성 |
| --- | --- | --- |
| 모델 | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | [Piper](https://github.com/rhasspy/piper)(Kristin, John, Cori) |
| 다운로드 | 178 MB(그래픽 칩에서 실행하려면 326 MB) | 64 MB |
| 소리 | 사람이 읽는 것에 가까움 | 또렷하지만 더 인공적임 |
| 필요한 환경 | 최근 몇 년 안에 나온 컴퓨터 | 거의 모든 컴퓨터에서 동작 |

컴퓨터를 간단히 살펴본 뒤 하나를 추천합니다. 코어 수, 브라우저가 알려 주는 메모리, WebGPU 사용 가능 여부, 0.2초짜리 WebAssembly 속도 테스트를 봅니다. 이 속도 테스트는 자연스러운 음성을 실제로 측정한 결과에 맞춰 보정했습니다. 측정에는 Apple M5 노트북과, 같은 노트북을 운영체제로 약 2배, 4배, 7배 느리게 만든 경우를 썼습니다(`scripts/bench/device-check.mjs`). 어디까지나 추정치이며, 음성 메뉴에서 언제든 바꿀 수 있습니다. 빠른 음성을 고르면 그 음성만 내려받고, 자연스러운 음성은 나중에 쓸 때만 내려받습니다.

읽는 도중 자연스러운 음성이 너무 느리다고 판단되면, Narrata가 빠른 음성으로 바꾸자고 한 번 제안합니다.

| 음성 | 라이선스 | 비고 |
| --- | --- | --- |
| Kokoro-82M, 영어 음성 28종 | Apache-2.0 | [단어 타임스탬프가 포함된 ONNX 내보내기](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX-timestamped)를 실행 중에 내려받아 사용합니다. |
| Piper Kristin과 Cori | MIT | Bryce Beattie가 퍼블릭 도메인인 [LibriVox](https://librivox.org/) 녹음으로 처음부터 학습시켰습니다. |
| Piper John | MIT | Kristin에서 파인튜닝했으며, 역시 퍼블릭 도메인 LibriVox 녹음을 썼습니다. |

다른 Piper 음성 대부분은 "lessac" 음성에서 파인튜닝한 것인데, 그 녹음은 비상업적 연구에만 쓸 수 있는 라이선스라서 제공하지 않습니다. Piper는 보통 텍스트를 음소로 바꾸는 데 eSpeak NG(GPL)가 필요하지만, Narrata는 자체 음소 변환기(misaki의 TypeScript 포트)를 쓰기 때문에 eSpeak 코드나 데이터가 들어 있지 않습니다. Narrata 자체는 MIT입니다. 포함된 모든 것은 [NOTICE](NOTICE)를 참고하세요.

## 개인정보 보호

모든 것이 브라우저 안에서 실행됩니다. 앱은 처음에 고른 음성을 Hugging Face에서 내려받습니다(다른 음성은 나중에 고를 때만). 앱이 열려 있는 동안에는 불러온 사이트에 새 버전이 있는지도 확인하고(작은 `version.json` 파일), 있으면 새로고침을 권합니다. 그 외에는 앱이 스스로 네트워크 요청을 보내지 않습니다. 분석 도구도, 서버도, 계정도 없습니다. 문서, 읽던 위치, 설정, 발음 목록은 브라우저 저장소(IndexedDB, 로컬 스토리지, Origin Private File System)에만 남고 업로드되지 않습니다. 브라우저에서 사이트 데이터를 지우거나, More의 About and storage에 있는 **Remove voice data**를 누르면 삭제됩니다.

## Chrome 확장 프로그램

확장 프로그램은 웹 페이지를 그 자리에서 읽어 주고, 읽는 단어를 페이지에서 강조하며, 문장에 색을 입힙니다. 웹 앱과 같은 음성을 확장 프로그램 안에서 실행합니다.

![Reading an article with the extension: the current word and sentence are highlighted on the page, with the floating player in the corner](docs/screenshots/ext-reading.png)

아직 Chrome 웹 스토어에는 없습니다. 설치하려면 다음과 같이 하세요.

1. [최신 릴리스](https://github.com/Kernel-Hunter/narrata/releases/latest)에서 `narrata-extension-<version>.zip`을 내려받아, 계속 보관할 폴더에 압축을 풉니다.
2. `chrome://extensions`를 열고 **Developer mode**를 켠 다음 **Load unpacked**를 클릭해 그 폴더를 고릅니다.
3. 기사 페이지에서 Narrata 버튼을 클릭하고 **Read this page**를 고르거나 Alt+Shift+R을 누릅니다. 처음에는 플레이어가 어떤 음성을 내려받을지 묻습니다.

직접 빌드하려면 [Node.js](https://nodejs.org/) 22 이상과 [pnpm](https://pnpm.io/installation)을 설치하고, 이 폴더에서 `pnpm install`과 `pnpm build:ext`를 실행한 뒤 `dist-ext` 폴더를 불러오세요.

**업데이트.** 이 방식으로 불러온 확장 프로그램은 Chrome이 업데이트해 주지 않습니다. 새 버전이 나오면 Narrata 팝업이 알려 줍니다. 업데이트하는 방법은 다음과 같습니다.

1. 릴리스 페이지에서 새 zip을 내려받습니다.
2. 압축을 풀고 그 안의 파일을 기존 Narrata 폴더에 덮어씁니다.
3. `chrome://extensions`에서 Narrata의 새로고침 버튼을 클릭합니다.

같은 폴더를 계속 쓰세요. Chrome은 압축 해제된 확장 프로그램을 폴더에 묶어서 관리하기 때문에, 다른 폴더에서 불러오거나 확장 프로그램을 제거하면 설정과 내려받은 음성이 사라지고 처음부터 다시 시작하게 됩니다.

할 수 있는 일:

- **Read this page**는 (페이지의 복사본에 Readability를 써서) 기사 본문을 찾아 읽습니다. 페이지 자체는 수정하지 않으며, 강조 표시는 CSS Custom Highlight API로 그립니다.
- **Read selection**(Alt+Shift+S 또는 마우스 오른쪽 클릭)은 선택한 텍스트만 읽습니다. **Start reading from here**(마우스 오른쪽 클릭)는 그 문단부터 읽기 시작합니다.
- 페이지의 단어를 클릭하면 그 위치로 이동합니다. 페이지는 음성을 따라 스크롤되며, 직접 스크롤하면 **Back to current**를 누를 때까지 따라가지 않습니다.
- 플로팅 플레이어에는 재생과 일시정지, 이전·다음 문장, 속도, 음성이 있습니다. Alt+Shift+P로 어디서나 재생하거나 일시정지할 수 있습니다. 단축키는 `chrome://extensions/shortcuts`에서 바꿀 수 있습니다.
- Chrome은 확장 프로그램이 Chrome 자체 페이지, 웹 스토어, 내장 PDF 뷰어에서 연 PDF를 읽지 못하게 합니다. PDF와 EPUB은 웹 앱을 쓰세요.

| 권한 | 이유 |
| --- | --- |
| `activeTab` | 지금 보고 있는 페이지를 읽기 위해서이며, 버튼을 클릭하거나 단축키 또는 마우스 오른쪽 클릭 메뉴를 쓴 뒤에만 사용합니다. |
| `scripting` | 그 페이지에 플레이어와 강조 표시를 추가합니다. |
| `offscreen` | 숨겨진 확장 프로그램 페이지에서 음성 모델을 실행하고 오디오를 재생합니다. |
| `storage` | 속도, 음성, 모델 선택을 기억합니다. |
| `contextMenus` | 마우스 오른쪽 클릭 메뉴 항목. |

호스트 권한은 없습니다. 확장 프로그램의 콘텐츠 보안 정책은 음성을 내려받기 위한 Hugging Face와, 팝업이 새 릴리스를 하루에 최대 한 번 확인하는 `api.github.com`에만 네트워크 연결을 허용합니다. 이 요청에는 읽고 있는 내용이 전혀 실리지 않습니다.

## 브라우저 지원

이번 릴리스에서 확인한 내용(2026년 10월 30일, Apple M5 노트북의 macOS 27)과 확인 방법입니다.

| 브라우저 | 결과 |
| --- | --- |
| Chrome for Testing 156(Playwright) | 동작합니다. 확장 프로그램에서 자연스러운 음성이 그래픽 칩에서 실시간의 6.1배 속도로 실행되었습니다. |
| Chromium 152(Electron 기반 내장 브라우저) | 동작합니다. Service worker가 페이지를 교차 출처 격리 상태로 만들었고(스레드 4개), WebGPU가 감지되었습니다. |
| Safari 27 | 알 수 없음. 테스트하지 않았습니다. 자동화하려면 Safari 설정을 바꿔야 합니다. |
| Firefox, Edge, Windows·Linux·Android의 Chrome | 알 수 없음. 이번 릴리스에서는 테스트하지 않았습니다. Edge는 Chrome과 같은 엔진을 씁니다. |

테스트하지 않은 브라우저를 써 보셨다면, 동작했는지 여부(그리고 About 대화상자에 표시된 음성과 기기)를 이슈로 알려 주시면 도움이 됩니다.

Narrata에는 SIMD를 지원하는 WebAssembly가 필요합니다. 여러 프로세서 스레드를 쓰려면 교차 출처 격리가 필요한데, 앱의 service worker가 어떤 정적 호스팅에서든 이를 제공하므로 따로 설정할 필요는 없습니다.

## 느린 컴퓨터

자연스러운 음성이 얼마나 빨리 동작하는지는 컴퓨터에 따라 다릅니다. Apple M5 노트북에서는 그래픽 칩에서 초당 약 7초 분량, 프로세서에서 스레드 4개로 초당 2~2.5초 분량의 음성을 생성합니다. 실시간의 약 1배보다 느려지면, 오디오를 아무리 많이 버퍼링해도 자연스러운 음성은 재생 속도를 따라가지 못하며, 그럴 때 빠른 음성이 도움이 됩니다. 느린 컴퓨터를 에뮬레이션해 측정한 표는 영어 [README.md](README.md#slower-computers)에 있습니다.

느린 컴퓨터에서 플레이어가 하는 일:

- 생성이 재생보다 조금 빠르면, 처음 몇 조각을 짧게 만들어 여유분을 쌓습니다.
- 재생보다 느리면, 다음 1분이 끝날 때까지 멈추지 않고 재생할 만큼 오디오가 쌓일 때까지(최대 10초) 기다리며 예상 시간과 함께 "Preparing audio"를 표시합니다.
- Chrome은 숨겨진 탭의 속도를 떨어뜨립니다. 숨겨진 탭에서 재생이 오디오를 기다리고 있거나 내보내는 중일 때는, 생성이 최고 속도를 유지하도록 플레이어가 들리지 않을 만큼 낮은 음(20 Hz, -60 dB)을 재생합니다.

## 기여하기

버그 신고, 수정, 작은 개선을 환영합니다. 변경 사항을 보내려면 [CONTRIBUTING.md](CONTRIBUTING.md)를, 보안 문제를 신고하려면 [SECURITY.md](SECURITY.md)를 참고하세요. 이 README의 번역도 환영하며, 원어민의 교정도 환영합니다. pull request로 보내 주세요. 기준이 되는 원문은 영어 README입니다.

## 라이선스

MIT. [LICENSE](LICENSE)를 보고, 포함된 서드파티 저작물은 [NOTICE](NOTICE)를 참고하세요.
