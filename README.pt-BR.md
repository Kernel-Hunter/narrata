[English](README.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | **Português (Brasil)** | [Русский](README.ru.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [العربية](README.ar.md)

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
  <a href="#extensão-do-chrome">Extensão do Chrome</a> ·
  <a href="#vozes-e-licenças">Vozes</a> ·
  <a href="#privacidade">Privacidade</a>
</p>

> Tradução resumida. A versão completa e de referência é o [README.md](README.md) em inglês, que também traz as seções "How it works", "Development" e "Credits", não traduzidas aqui.

O **Narrata** lê em voz alta PDFs, EPUBs, páginas da web e os seus próprios textos, e destaca cada palavra conforme ela é falada. Ele lê apenas em inglês: as vozes são de inglês americano e britânico. A voz roda no seu computador, dentro do navegador: nada do que você lê é enviado para lugar nenhum, não precisa de conta e, depois de um download único, funciona offline. É uma alternativa gratuita e de código aberto (MIT) ao Speechify, com um aplicativo web e uma extensão do Chrome que lê a página em que você está.

![Narrata reading a PDF aloud, with the spoken word highlighted on the page](docs/demo.gif)

<p align="center"><sub>Um PDF lido em voz alta com a voz natural. O destaque acompanha a voz palavra por palavra.</sub></p>

## Primeiros passos

**Aplicativo web:** abra [kernel-hunter.github.io/narrata](https://kernel-hunter.github.io/narrata/). Escolha uma voz e depois teste o exemplo, abra um arquivo ou cole um texto. Não há nada para instalar, mas o navegador pode instalá-lo como aplicativo.

**Extensão do Chrome:** ainda não está na Chrome Web Store. [Baixe pelas versões publicadas e carregue](#extensão-do-chrome) em poucos passos.

<details>
<summary>Executar a partir do código-fonte</summary>

Requer Node.js 22 ou mais recente e pnpm.

```sh
pnpm install
pnpm dev
```

Depois abra http://localhost:5330. Os outros comandos estão em [Development](README.md#development), no README em inglês.

</details>

## Recursos

- **Destaque de palavras.** A palavra que está sendo lida fica destacada e a página a acompanha. Clique em qualquer palavra para começar dali.
- **PDFs, EPUBs e páginas da web.** PDFs (na página original ou como texto reorganizado), livros EPUB, páginas da web salvas, arquivos Markdown e de texto, ou texto que você colar.
- **Vozes que rodam no seu dispositivo.** 28 vozes naturais (inglês americano e britânico) e 3 vozes rápidas para computadores mais antigos.
- **Pronúncias.** Ensine como dizer um nome ou um termo escrevendo-o do jeito que soa ("Siobhan" como "shiv awn"). A lista vale para todos os documentos, vozes e exportações de áudio no aplicativo web.
- **Velocidade de 0,5x a 3x.** O tom continua natural.
- **Configurações de leitura.** Fonte, tamanho e espaçamento entre linhas de leitura, incluindo a fonte OpenDyslexic. Temas claro e escuro.
- **Lembra onde você parou.** Cada documento abre no ponto em que você parou.
- **Exportação de áudio.** Salva um documento como arquivo de áudio (.m4a, ou .wav quando o navegador não consegue codificar AAC).
- **Teclado e teclas de mídia.** Atalhos de teclado, teclas de mídia e controles na tela de bloqueio. Pode ser instalado como aplicativo.

## Comparação

A coluna do Speechify vem da [página de preços](https://speechify.com/pricing/) dele, consultada em 30 de outubro de 2026. A coluna do NaturalReader vem da [central de ajuda](https://help.naturalreaders.com/en/articles/8854700-plans-pricing-personal-version) dele, consultada em 30 de novembro de 2026; os preços variam entre as próprias páginas dele, então confira antes de decidir.

| | Narrata | Speechify | NaturalReader |
| --- | --- | --- | --- |
| Preço | Grátis | Plano gratuito; Premium $139 por ano ou $29 por mês | Plano gratuito com limites diários nas melhores vozes; planos pagos |
| Vozes | 28 naturais e 3 rápidas, só em inglês | Grátis: 10 vozes "robotic sounding". Premium: mais de 1000 vozes naturais, mais de 60 idiomas | Vozes gratuitas, com vozes premium nos planos pagos |
| Velocidade | Até 3x | Até 1,5x no grátis, 5x no Premium | Não verificado |
| Funciona offline | Sim, depois de um download único da voz | Não verificado | Não verificado |
| Seu texto sai do dispositivo | Não | Não verificado | Não verificado |
| Onde roda | Aplicativo web, extensão do Chrome (por enquanto, carregada sem empacotar) | iPhone, iPad, Android, Mac, Windows, web, extensões do Chrome e do Edge | Web, aplicativos móveis, extensão do Chrome |
| Resumos e chat com IA | Não | Premium | Não verificado |
| Código-fonte | Aberto, MIT | Fechado | Fechado |

O Speechify cobre muito mais idiomas e dispositivos. O Narrata lê apenas em inglês e roda em um computador, mas é gratuito e seus documentos ficam nesse computador.

## Vozes e licenças

Antes de baixar qualquer coisa, o Narrata pergunta qual voz você quer:

![The first-run voice choice: natural voice, 178 MB, or fast voice, 64 MB, with a speed test recommendation](docs/readme/voice-choice.png)

| | Voz natural | Voz rápida |
| --- | --- | --- |
| Modelo | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | [Piper](https://github.com/rhasspy/piper) (Kristin, John, Cori) |
| Download | 178 MB (326 MB para rodar na placa de vídeo) | 64 MB |
| Som | Próximo ao de um leitor humano | Claro, mas mais sintético |
| Requisitos | Um computador dos últimos anos | Funciona em quase qualquer computador |

Ele sugere uma delas com base em uma olhada rápida no seu computador: o número de núcleos, a memória informada pelo navegador, se o WebGPU está disponível e um teste de velocidade de WebAssembly de 0,2 segundo. O teste de velocidade é calibrado com medições da voz natural em um notebook Apple M5 e no mesmo notebook desacelerado pelo sistema operacional para cerca de 2, 4 e 7 vezes mais lento (`scripts/bench/device-check.mjs`). É uma estimativa, e você pode trocar de voz a qualquer momento pelo menu de vozes. Se você escolher a voz rápida, só ela é baixada; a voz natural só é baixada se você a usar depois.

Se a voz natural se mostrar lenta demais durante a leitura, o Narrata oferece, uma única vez, trocar para a voz rápida.

| Voz | Licença | Observações |
| --- | --- | --- |
| Kokoro-82M, 28 vozes em inglês | Apache-2.0 | Usa a [exportação ONNX com marcações de tempo por palavra](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX-timestamped), baixada em tempo de execução. |
| Piper Kristin e Cori | MIT | Treinadas do zero por Bryce Beattie com gravações de domínio público do [LibriVox](https://librivox.org/). |
| Piper John | MIT | Ajustada a partir da Kristin, também com gravações de domínio público do LibriVox. |

A maioria das outras vozes do Piper é ajustada a partir da voz "lessac", cujas gravações são licenciadas apenas para pesquisa não comercial, por isso não são oferecidas. O Piper normalmente precisa do eSpeak NG (GPL) para transformar texto em fonemas; o Narrata usa o próprio fonemizador (um port para TypeScript do misaki), então nenhum código ou dado do eSpeak está incluído. O Narrata em si é MIT; veja o [NOTICE](NOTICE) para tudo o que ele inclui.

## Privacidade

Tudo roda no seu navegador. O aplicativo baixa do Hugging Face a voz que você escolher na primeira vez (e a outra voz só se você a escolher depois). Enquanto está aberto, ele também verifica, no site de onde foi carregado, se há uma versão mais nova (um pequeno arquivo `version.json`) e oferece recarregar quando há. Fora isso, ele não faz requisições de rede por conta própria: sem análise de uso, sem servidor, sem conta. Seus documentos, posições de leitura, configurações e lista de pronúncias ficam no armazenamento do navegador (IndexedDB, local storage e Origin Private File System) e nunca são enviados. Limpar os dados do site no navegador, ou usar **Remove voice data** em More, About and storage, apaga tudo isso.

## Extensão do Chrome

A extensão lê as páginas da web onde elas estão, destaca na página a palavra que está sendo falada e sombreia a frase. Ela usa as mesmas vozes do aplicativo web, rodando dentro da extensão.

![Reading an article with the extension: the current word and sentence are highlighted on the page, with the floating player in the corner](docs/screenshots/ext-reading.png)

Ela ainda não está na Chrome Web Store. Para instalar:

1. Baixe `narrata-extension-<version>.zip` da [versão mais recente](https://github.com/Kernel-Hunter/narrata/releases/latest) e descompacte em uma pasta que você vá manter.
2. Abra `chrome://extensions`, ative **Developer mode**, clique em **Load unpacked** e escolha essa pasta.
3. Em um artigo, clique no botão do Narrata e escolha **Read this page**, ou pressione Alt+Shift+R. Na primeira vez, o player pergunta qual voz baixar.

Para compilar você mesmo, instale o [Node.js](https://nodejs.org/) 22 ou mais recente e o [pnpm](https://pnpm.io/installation), execute `pnpm install` e depois `pnpm build:ext` nesta pasta, e carregue a pasta `dist-ext`.

**Atualização.** O Chrome não atualiza extensões carregadas dessa forma. Quando sai uma versão nova, o popup do Narrata avisa. Para atualizar:

1. Baixe o novo zip na página da versão.
2. Descompacte e copie os arquivos por cima da sua pasta do Narrata.
3. Em `chrome://extensions`, clique no botão de recarregar do Narrata.

Mantenha a mesma pasta. O Chrome associa uma extensão não empacotada à sua pasta, então carregar outra, ou remover a extensão, recomeça do zero, sem suas configurações e sem a voz baixada.

O que ela faz:

- **Read this page** encontra o artigo (com o Readability, em uma cópia da página) e o lê. A página em si não é modificada: o destaque é desenhado com a CSS Custom Highlight API.
- **Read selection** (Alt+Shift+S, ou clique com o botão direito) lê apenas o texto selecionado. **Start reading from here** (botão direito) começa naquele parágrafo.
- Clique em uma palavra na página para ir até ela. A página rola acompanhando a voz; se você rolar por conta própria, ela para de acompanhar até você pressionar **Back to current**.
- O player flutuante tem reproduzir e pausar, frase anterior e seguinte, velocidade e voz. Alt+Shift+P reproduz ou pausa de qualquer lugar. Os atalhos podem ser alterados em `chrome://extensions/shortcuts`.
- O Chrome não deixa as extensões lerem as próprias páginas dele, a Web Store nem PDFs abertos no visualizador de PDF integrado. Para PDFs e EPUBs, use o aplicativo web.

| Permissão | Por quê |
| --- | --- |
| `activeTab` | Ler a página em que você está, somente depois que você clicar no botão, usar um atalho ou o menu do botão direito. |
| `scripting` | Adicionar o player e o destaque a essa página. |
| `offscreen` | Executar o modelo de voz e reproduzir o áudio em uma página oculta da extensão. |
| `storage` | Lembrar a velocidade, a voz e o modelo que você escolheu. |
| `contextMenus` | As entradas do menu do botão direito. |

Não há permissões de host. A política de segurança de conteúdo da extensão só permite conexões de rede com o Hugging Face, para baixar a voz, e com `api.github.com`, onde o popup verifica se há versão nova no máximo uma vez por dia. A requisição não envia nada sobre o que você lê.

## Compatibilidade com navegadores

O que foi verificado nesta versão (30 de outubro de 2026, macOS 27 em um notebook Apple M5) e como:

| Navegador | Resultado |
| --- | --- |
| Chrome for Testing 156 (Playwright) | Funciona. Na extensão, a voz natural rodou na placa de vídeo a 6,1x o tempo real. |
| Chromium 152 (um navegador embutido baseado em Electron) | Funciona. O service worker deixou a página com isolamento de origem cruzada (4 threads); o WebGPU foi detectado. |
| Safari 27 | Desconhecido. Não foi testado: automatizá-lo exige mudar uma configuração do Safari. |
| Firefox, Edge, Chrome no Windows, Linux ou Android | Desconhecido. Não foram testados nesta versão. O Edge usa o mesmo motor do Chrome. |

Se você testar algum dos navegadores não testados, uma issue contando se funcionou (e qual voz e dispositivo a caixa About mostra) ajuda.

O Narrata precisa de WebAssembly com SIMD. Usar várias threads do processador exige isolamento de origem cruzada, que o service worker do aplicativo fornece em qualquer hospedagem estática, então você não precisa configurar nada.

## Computadores mais lentos

A velocidade da voz natural depende do computador. Em um notebook Apple M5, ela gera cerca de 7 segundos de fala por segundo na placa de vídeo, e de 2 a 2,5 segundos por segundo no processador com 4 threads. Abaixo de aproximadamente 1x o tempo real, a voz natural não acompanha a reprodução, por mais áudio que seja colocado no buffer, e é aí que a voz rápida ajuda. A tabela com as medições em computadores lentos emulados está no [README.md](README.md#slower-computers) em inglês.

O que o player faz em um computador lento:

- Se a geração for um pouco mais rápida que a reprodução, os primeiros trechos são mantidos curtos para criar uma folga.
- Se for mais lenta, o player espera até ter áudio suficiente para tocar sem parar até o fim do minuto seguinte (no máximo 10 segundos) e mostra "Preparing audio" com uma estimativa.
- O Chrome desacelera as abas ocultas. Quando a reprodução está esperando áudio em uma aba oculta, ou durante a exportação, o player toca um tom muito abaixo do limite de audição (20 Hz a -60 dB) para que a geração mantenha a velocidade total.

## Como contribuir

Relatos de bugs, correções e pequenas melhorias são bem-vindos. Veja o [CONTRIBUTING.md](CONTRIBUTING.md) para enviar uma alteração e o [SECURITY.md](SECURITY.md) para relatar um problema de segurança. Traduções deste README são bem-vindas, assim como correções de falantes nativos; envie por pull request. O README em inglês é o texto de referência.

## Licença

MIT. Veja [LICENSE](LICENSE) e, para o trabalho de terceiros incluído, [NOTICE](NOTICE).
