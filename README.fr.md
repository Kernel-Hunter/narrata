[English](README.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Português (Brasil)](README.pt-BR.md) | [Русский](README.ru.md) | [Deutsch](README.de.md) | **Français** | [العربية](README.ar.md)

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
  <a href="#extension-chrome">Extension Chrome</a> ·
  <a href="#voix-et-licences">Voix</a> ·
  <a href="#confidentialité">Confidentialité</a>
</p>

> Traduction condensée. La version complète et de référence est le [README.md](README.md) en anglais, qui contient aussi les sections « How it works », « Development » et « Credits », non traduites ici.

**Narrata** lit à voix haute des PDF, des EPUB, des pages web et vos propres textes, et surligne chaque mot au moment où il est prononcé. Il ne lit que l'anglais : les voix sont en anglais américain et britannique. La voix tourne sur votre ordinateur, dans le navigateur : rien de ce que vous lisez n'est envoyé ailleurs, il n'y a pas de compte, et après un téléchargement unique il fonctionne hors ligne. C'est une alternative gratuite et open source (MIT) à Speechify, avec une application web et une extension Chrome qui lit la page sur laquelle vous êtes.

![Narrata reading a PDF aloud, with the spoken word highlighted on the page](docs/demo.gif)

<p align="center"><sub>Un PDF lu à voix haute avec la voix naturelle. Le surlignage suit la voix mot par mot.</sub></p>

## Pour commencer

**Application web :** ouvrez [kernel-hunter.github.io/narrata](https://kernel-hunter.github.io/narrata/). Choisissez une voix, puis essayez l'exemple, ouvrez un fichier ou collez du texte. Il n'y a rien à installer, même si le navigateur peut l'installer comme une application.

**Extension Chrome :** elle n'est pas encore sur le Chrome Web Store. [Téléchargez-la depuis les versions publiées et chargez-la](#extension-chrome) en quelques étapes.

<details>
<summary>Lancer depuis le code source</summary>

Nécessite Node.js 22 ou plus récent et pnpm.

```sh
pnpm install
pnpm dev
```

Ouvrez ensuite http://localhost:5330. Les autres commandes sont décrites dans [Development](README.md#development), dans le README en anglais.

</details>

## Fonctionnalités

- **Surlignage des mots.** Le mot en cours de lecture est surligné et la page le suit. Cliquez sur n'importe quel mot pour reprendre à partir de là.
- **PDF, EPUB et pages web.** PDF (sur la page d'origine, ou en texte remis en forme), livres EPUB, pages web enregistrées, fichiers Markdown et texte, ou texte que vous collez.
- **Des voix qui tournent sur votre appareil.** 28 voix naturelles (anglais américain et britannique) et 3 voix rapides pour les ordinateurs anciens.
- **Prononciations.** Apprenez-lui à dire un nom ou un terme en l'écrivant comme il se prononce (« Siobhan » écrit « shiv awn »). La liste s'applique à tous les documents, toutes les voix et tous les exports audio de l'application web.
- **Vitesse de 0,5x à 3x.** La hauteur de la voix reste naturelle.
- **Réglages de lecture.** Police, taille et interligne de lecture, y compris la police OpenDyslexic. Thèmes clair et sombre.
- **Se souvient de l'endroit où vous vous êtes arrêté.** Chaque document s'ouvre là où vous l'avez laissé.
- **Export audio.** Enregistre un document sous forme de fichier audio (.m4a, ou .wav quand le navigateur ne sait pas encoder l'AAC).
- **Clavier et touches multimédia.** Raccourcis clavier, touches multimédia et commandes sur l'écran de verrouillage. Peut s'installer comme une application.

## Comparaison

La colonne Speechify provient de sa [page de tarifs](https://speechify.com/pricing/), consultée le 30 octobre 2026. La colonne NaturalReader provient de son [centre d'aide](https://help.naturalreaders.com/en/articles/8854700-plans-pricing-personal-version), consulté le 30 novembre 2026 ; ses prix diffèrent d'une de ses pages à l'autre, vérifiez-les donc avant de décider.

| | Narrata | Speechify | NaturalReader |
| --- | --- | --- | --- |
| Prix | Gratuit | Offre gratuite ; Premium $139 par an ou $29 par mois | Offre gratuite avec des limites quotidiennes sur ses meilleures voix ; offres payantes |
| Voix | 28 naturelles et 3 rapides, anglais uniquement | Gratuit : 10 voix « robotic sounding ». Premium : plus de 1000 voix naturelles, plus de 60 langues | Voix gratuites, avec des voix premium dans les offres payantes |
| Vitesse | Jusqu'à 3x | Jusqu'à 1,5x en gratuit, 5x en Premium | Non vérifié |
| Fonctionne hors ligne | Oui, après un téléchargement unique de la voix | Non vérifié | Non vérifié |
| Votre texte quitte l'appareil | Non | Non vérifié | Non vérifié |
| Où il fonctionne | Application web, extension Chrome (à charger en mode non empaqueté pour l'instant) | iPhone, iPad, Android, Mac, Windows, web, extensions Chrome et Edge | Web, applications mobiles, extension Chrome |
| Résumés et chat IA | Non | Premium | Non vérifié |
| Code source | Ouvert, MIT | Fermé | Fermé |

Speechify couvre bien plus de langues et d'appareils. Narrata ne lit que l'anglais et fonctionne sur un ordinateur, mais il est gratuit et vos documents restent sur cet ordinateur.

## Voix et licences

Avant de télécharger quoi que ce soit, Narrata vous demande quelle voix vous voulez :

![The first-run voice choice: natural voice, 178 MB, or fast voice, 64 MB, with a speed test recommendation](docs/readme/voice-choice.png)

| | Voix naturelle | Voix rapide |
| --- | --- | --- |
| Modèle | [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | [Piper](https://github.com/rhasspy/piper) (Kristin, John, Cori) |
| Téléchargement | 178 Mo (326 Mo pour l'exécuter sur la puce graphique) | 64 Mo |
| Son | Proche d'un lecteur humain | Net, mais plus synthétique |
| Prérequis | Un ordinateur des dernières années | Fonctionne sur presque tous les ordinateurs |

Narrata en suggère une après un rapide examen de votre ordinateur : le nombre de cœurs, la mémoire que signale le navigateur, la disponibilité de WebGPU et un test de vitesse WebAssembly de 0,2 seconde. Ce test est calibré sur des mesures de la voix naturelle faites sur un portable Apple M5 et sur le même portable ralenti par le système d'exploitation à environ 2, 4 et 7 fois moins vite (`scripts/bench/device-check.mjs`). C'est une estimation, et vous pouvez changer de voix à tout moment depuis le menu des voix. Si vous choisissez la voix rapide, seule celle-ci est téléchargée ; la voix naturelle ne l'est que si vous l'utilisez plus tard.

Si la voix naturelle se révèle trop lente pendant la lecture, Narrata propose une seule fois de passer à la voix rapide.

| Voix | Licence | Remarques |
| --- | --- | --- |
| Kokoro-82M, 28 voix anglaises | Apache-2.0 | Utilisée via l'[export ONNX avec horodatage des mots](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX-timestamped), téléchargé à l'exécution. |
| Piper Kristin et Cori | MIT | Entraînées de zéro par Bryce Beattie sur des enregistrements de [LibriVox](https://librivox.org/) du domaine public. |
| Piper John | MIT | Affinée à partir de Kristin, aussi sur des enregistrements LibriVox du domaine public. |

La plupart des autres voix Piper sont affinées à partir de la voix « lessac », dont les enregistrements ne sont sous licence que pour la recherche non commerciale ; elles ne sont donc pas proposées. Piper a normalement besoin d'eSpeak NG (GPL) pour transformer le texte en phonèmes ; Narrata utilise son propre phonémiseur (un portage TypeScript de misaki), si bien qu'aucun code ni aucune donnée d'eSpeak n'est inclus. Narrata lui-même est sous licence MIT ; voir [NOTICE](NOTICE) pour tout ce qu'il inclut.

## Confidentialité

Tout fonctionne dans votre navigateur. L'application télécharge depuis Hugging Face la voix que vous choisissez la première fois (et l'autre voix seulement si vous la choisissez plus tard). Tant qu'elle est ouverte, elle vérifie aussi sur le site d'où elle a été chargée s'il existe une version plus récente (un petit fichier `version.json`) et propose de recharger quand c'est le cas. En dehors de cela, elle n'envoie aucune requête réseau de son propre chef : pas d'analyse d'audience, pas de serveur, pas de compte. Vos documents, positions de lecture, réglages et liste de prononciations restent dans le stockage du navigateur (IndexedDB, local storage et Origin Private File System) et ne sont jamais envoyés. Effacer les données du site dans votre navigateur, ou utiliser **Remove voice data** dans More, About and storage, les supprime.

## Extension Chrome

L'extension lit les pages web là où elles sont, surligne sur la page le mot prononcé et colore la phrase. Elle utilise les mêmes voix que l'application web, exécutées dans l'extension.

![Reading an article with the extension: the current word and sentence are highlighted on the page, with the floating player in the corner](docs/screenshots/ext-reading.png)

Elle n'est pas encore sur le Chrome Web Store. Pour l'installer :

1. Téléchargez `narrata-extension-<version>.zip` depuis la [dernière version publiée](https://github.com/Kernel-Hunter/narrata/releases/latest) et décompressez-le dans un dossier que vous garderez.
2. Ouvrez `chrome://extensions`, activez **Developer mode**, cliquez sur **Load unpacked** et choisissez ce dossier.
3. Sur un article, cliquez sur le bouton Narrata et choisissez **Read this page**, ou appuyez sur Alt+Shift+R. La première fois, le lecteur demande quelle voix télécharger.

Pour la compiler vous-même, installez [Node.js](https://nodejs.org/) 22 ou plus récent et [pnpm](https://pnpm.io/installation), lancez `pnpm install` puis `pnpm build:ext` dans ce dossier, et chargez le dossier `dist-ext`.

**Mise à jour.** Chrome ne met pas à jour les extensions chargées de cette façon. Quand une nouvelle version sort, la fenêtre contextuelle de Narrata l'indique. Pour mettre à jour :

1. Téléchargez le nouveau zip depuis la page de la version.
2. Décompressez-le et copiez ses fichiers par-dessus votre dossier Narrata.
3. Dans `chrome://extensions`, cliquez sur le bouton de rechargement de Narrata.

Gardez le même dossier. Chrome associe une extension non empaquetée à son dossier : en charger un autre, ou supprimer l'extension, repart de zéro, sans vos réglages ni la voix téléchargée.

Ce qu'elle fait :

- **Read this page** trouve l'article (avec Readability, sur une copie de la page) et le lit. La page elle-même n'est pas modifiée : le surlignage est dessiné avec la CSS Custom Highlight API.
- **Read selection** (Alt+Shift+S, ou clic droit) ne lit que le texte sélectionné. **Start reading from here** (clic droit) commence à ce paragraphe.
- Cliquez sur un mot de la page pour y aller. La page défile en suivant la voix ; si vous faites défiler vous-même, elle cesse de suivre jusqu'à ce que vous appuyiez sur **Back to current**.
- Le lecteur flottant propose lecture et pause, phrase précédente et suivante, vitesse et voix. Alt+Shift+P lance ou met en pause de n'importe où. Les raccourcis se modifient dans `chrome://extensions/shortcuts`.
- Chrome ne permet pas aux extensions de lire ses propres pages, le Web Store, ni les PDF ouverts dans son lecteur PDF intégré. Pour les PDF et les EPUB, utilisez l'application web.

| Autorisation | Pourquoi |
| --- | --- |
| `activeTab` | Lire la page sur laquelle vous êtes, uniquement après un clic sur le bouton, l'utilisation d'un raccourci ou du menu clic droit. |
| `scripting` | Ajouter le lecteur et le surlignage à cette page. |
| `offscreen` | Exécuter le modèle de voix et jouer l'audio dans une page cachée de l'extension. |
| `storage` | Mémoriser votre vitesse, votre voix et votre choix de modèle. |
| `contextMenus` | Les entrées du menu clic droit. |

Il n'y a aucune autorisation d'hôte. La politique de sécurité du contenu de l'extension n'autorise les connexions réseau que vers Hugging Face, pour le téléchargement de la voix, et vers `api.github.com`, où la fenêtre contextuelle cherche une version plus récente au plus une fois par jour. La requête n'envoie rien de ce que vous lisez.

## Compatibilité des navigateurs

Ce qui a été vérifié pour cette version (30 octobre 2026, macOS 27 sur un portable Apple M5), et comment :

| Navigateur | Résultat |
| --- | --- |
| Chrome for Testing 156 (Playwright) | Fonctionne. Dans l'extension, la voix naturelle a tourné sur la puce graphique à 6,1x le temps réel. |
| Chromium 152 (un navigateur intégré basé sur Electron) | Fonctionne. Le service worker a rendu la page isolée en cross-origin (4 threads) ; WebGPU a été détecté. |
| Safari 27 | Inconnu. Non testé : l'automatiser demande de modifier un réglage de Safari. |
| Firefox, Edge, Chrome sous Windows, Linux ou Android | Inconnu. Non testés pour cette version. Edge utilise le même moteur que Chrome. |

Si vous essayez l'un des navigateurs non testés, une issue indiquant si cela a fonctionné (et quelle voix et quel appareil affiche la boîte de dialogue About) est utile.

Narrata a besoin de WebAssembly avec SIMD. Utiliser plusieurs threads du processeur demande l'isolation cross-origin, que le service worker de l'application fournit sur n'importe quel hébergement statique : vous n'avez donc rien à configurer.

## Ordinateurs plus lents

La vitesse de la voix naturelle dépend de l'ordinateur. Sur un portable Apple M5, elle génère environ 7 secondes de parole par seconde sur la puce graphique, et de 2 à 2,5 secondes par seconde sur le processeur avec 4 threads. En dessous d'environ 1x le temps réel, la voix naturelle ne peut pas suivre la lecture, quelle que soit la quantité d'audio mise en tampon, et c'est là que la voix rapide aide. Le tableau des mesures sur des ordinateurs plus lents émulés se trouve dans le [README.md](README.md#slower-computers) en anglais.

Ce que fait le lecteur sur un ordinateur lent :

- Si la génération est un peu plus rapide que la lecture, les premiers segments restent courts pour constituer une avance.
- Si elle est plus lente, le lecteur attend d'avoir assez d'audio pour lire sans s'arrêter jusqu'à la fin de la minute suivante (10 secondes au plus) et affiche « Preparing audio » avec une estimation.
- Chrome ralentit les onglets cachés. Quand la lecture attend de l'audio dans un onglet caché, ou pendant un export, le lecteur joue un son très en dessous du seuil d'audition (20 Hz à -60 dB) pour que la génération garde toute sa vitesse.

## Contribuer

Les rapports de bugs, les corrections et les petites améliorations sont les bienvenus. Voir [CONTRIBUTING.md](CONTRIBUTING.md) pour proposer une modification et [SECURITY.md](SECURITY.md) pour signaler un problème de sécurité. Les traductions de ce README sont les bienvenues, tout comme les corrections de locuteurs natifs ; envoyez-les par pull request. Le README en anglais est la source de référence.

## Licence

MIT. Voir [LICENSE](LICENSE) et, pour les travaux tiers inclus, [NOTICE](NOTICE).
