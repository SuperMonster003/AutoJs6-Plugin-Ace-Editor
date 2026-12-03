<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <picture>
      <source srcset="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap-night/ic_launcher.png?raw=true" media="(prefers-color-scheme: dark)" />
      <img src="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap/ic_launcher.png?raw=true" alt="autojs6-plugin-ace-editor-ic-launcher" border="0" width="128" />
    </picture>
  </p>

  <p>Éditeur de code Ace intégré avec services de langage</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Ace-Editor?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=534BAE&label=License"/></a>
  </p>
</div>

******

### Langues (Languages)

******

Le README.md actuel prend en charge les langues suivantes:

- [简体中文 [zh-Hans]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hans.md)
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-TW.md)
- [English [en]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-en.md)
- Français [fr] # actuel
- [Español [es]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-es.md)
- [日本語 [ja]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ja.md)
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ko.md)
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ru.md)
- [العربية [ar]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ar.md)

******

### Introduction

******

Le plugin AutoJs6 Ace Editor sépare du fichier APK hôte le runtime Ace WebView, le bridge JavaScript, l'adaptation aux méthodes de saisie, les services de langage intégrés et les ressources de l'éditeur. Il s'installe comme un APK Android standard et s'exécute dans le processus AutoJs6 via l'Editor API typée.

******

### Fonctions

******

- Fournit l'ID de plugin `ace-editor`, le moteur `editor` et la variante `ace`, avec découverte via `org.autojs.plugin.INFO` et `org.autojs.plugin.EDITOR`.
- Utilise le contrat 7 de Editor API et nécessite AutoJs6 build 5352 ou ultérieur et Android API 24 ou ultérieur.
- Prend en charge l'édition de texte, l'annulation et le rétablissement, la recherche et le remplacement, la recherche par expression régulière et par mot entier, la navigation du curseur et de la sélection, les opérations sur les lignes, les points d'arrêt, l'activation et la désactivation des commentaires et le formatage du code (JavaScript, TypeScript, JSON, HTML, XML, SVG et CSS).
- Le menu Edition > Pliage > Tout déplier / Tout replier agit sur tous les blocs de code, y compris les plis imbriqués et les documents en lecture seule, sans modifier le texte, la sélection ni l'historique d'annulation.
- Un appui long sur un numéro de ligne (clic droit avec une souris) ouvre le menu des points d'arrêt d'AutoJs6 pour ajouter un point d'arrêt, un point d'arrêt conditionnel ou un point de journalisation, ou pour modifier, activer/désactiver ou supprimer un point d'arrêt existant; nécessite AutoJs6 6.8.1, dans les versions antérieures un appui long sur un numéro de ligne ne fait rien.
- Basé sur Ace 1.44.0; les gestes tactiles comme le toucher, la sélection de mots par double toucher ou appui long, le déplacement du curseur et des poignées de sélection, le défilement inertiel, le zoom par pincement et la loupe de glissement sont fournis par la couche mobile propre au plugin.
- Les paramètres de l'éditeur de code de l'hôte permettent d'activer ou de désactiver les icônes vectorielles de la gouttière, la mise en évidence du guide d'indentation actif, les barres de défilement de l'éditeur et leur masquage automatique, les espaces dans la sélection, la loupe de glissement, la mise en évidence des occurrences du symbole et l'aperçu en ligne de la complétion; la loupe et l'aperçu en ligne sont désactivés par défaut, et les hôtes sans ces paramètres utilisent les valeurs par défaut.
- Inclut des services de langage JavaScript/TypeScript et des déclarations de types AutoJs6 avec complétion, informations au survol, diagnostics et aide à la signature, tandis que le service JSON fournit uniquement des diagnostics syntaxiques.
- Ajoute l'analyse sémantique Python 3.12 via un WebWorker Pyright 1.1.413 chargé à la demande : complétion typée, survol, aide à la signature, diagnostics et définition ; les anciens WebView incompatibles conservent silencieusement P2.
- Ajoute la sémantique Lua entièrement hors ligne via un processus compagnon LuaLS 3.18.2 sur l'appareil : complétion, survol, aide à la signature, diagnostics et définition sont activés par défaut sur arm64-v8a, armeabi-v7a et x86_64 ; les ABI non pris en charge et les pannes du runtime conservent silencieusement P2.
- Prend en charge la préservation des fins de ligne CRLF, la synchronisation incrémentielle du texte, le chargement par blocs des textes volumineux, un mode allégé pour les lignes très longues, l'adaptation IME, la surveillance de l'état du runtime et les notifications invitant à revenir à l'éditeur natif de l'hôte.
- Propose des thèmes et des paramètres d'affichage, ainsi qu'une gestion des polices avec vérification du catalogue signé, validation SHA-256/WOFF2, téléchargement, mise en cache, installation et suppression.
- Les métadonnées du plugin, le README et le CHANGELOG sont localisés en espagnol, français, russe, arabe, japonais, coréen, anglais, chinois simplifié, chinois traditionnel de Hong Kong et chinois traditionnel de Taïwan.
- Choisissez un APK adapté à votre ABI ou le paquet universal. La sémantique Lua fonctionne sur arm64-v8a, armeabi-v7a et x86_64; x86 conserve l'éditeur et la complétion statique.

******

### Prise en charge des langages

******

Le tableau ci-dessous décrit les capacités linguistiques actuellement intégrées. La prise en charge sémantique comprend la complétion typée, les diagnostics de type, le hover et les aides de signature:

| Langage | Coloration syntaxique | Complétion des mots-clés | Extraits | Complétion locale | Prise en charge sémantique |
|---|---:|---:|---:|---:|---:|
| JavaScript | Oui | Oui | Oui | Oui | Oui |
| JSX | Oui | Non | Non | Oui | Oui |
| TypeScript | Oui | Oui | Oui | Oui | Oui |
| TSX | Oui | Oui | Oui | Oui | Oui |
| JSON | Oui | Non | Non | Non | Diagnostics syntaxiques uniquement |
| Python | Oui | Oui | Oui | Oui | Oui |
| Lua | Oui | Oui | Oui | Oui | Oui |
| Java | Oui | Oui | Oui | Oui | Diagnostics de fichier unique |
| Kotlin | Oui | Oui | Oui | P2+ | Non |
| HTML | Oui | Oui | Oui | Non | Non |
| XML / SVG | Oui | Non | Non | Non | Non |
| CSS | Oui | Oui | Oui | Non | Non |

Python utilise par défaut un Worker Pyright 1.1.413 entièrement hors ligne avec les stubs de la bibliothèque standard Python 3.12 et revient silencieusement à P2 si un ancien WebView est incompatible ou si le runtime échoue. Lua utilise par défaut un processus compagnon LuaLS 3.18.2 hors ligne sur arm64-v8a, armeabi-v7a et x86_64, et revient silencieusement à P2 si le runtime natif est indisponible ou échoue. Java associe la complétion P2 isolée de la bibliothèque standard et du document courant aux diagnostics ECJ de fichier unique. Kotlin fournit une complétion P2+ sans fournisseur sémantique. La syntaxe `class` des scripts Rhino, y compris l'héritage de classes Java, nécessite AutoJs6 6.8.0 ou ultérieur. Les fonctions async, les générateurs async et `for await` ont la même exigence. HTML, XML (y compris SVG) et CSS ont la coloration syntaxique et les complétions propres aux modes Ace (noms de balises et d'attributs en HTML, noms de propriétés en CSS) et les extraits Ace de HTML et de CSS; les scripts dans le HTML sont colorés comme du JavaScript, sans complétion ni diagnostics JavaScript.

Les paramètres de l'éditeur de code AutoJs6 affichent cette même matrice de neuf modes. Le commutateur LSP global contrôle tous les services sémantiques, avec des commutateurs par langage pour TypeScript/JavaScript, Python, Lua et Java; Kotlin reste visible mais indisponible. La liste des types de fichiers est évaluée en premier: retirer un suffixe reconnu désactive sa sémantique, tandis qu'ajouter un suffixe personnalisé autorise seulement le fichier dans le chemin LSP sans le reclasser ni créer de fournisseur sémantique.

******

### Compilation

******

Utilisez le Gradle Wrapper inclus avec JDK 17 ou une version ultérieure et Android SDK 37:

```powershell
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug
```

Compilation Release:

```powershell
.\gradlew.bat :app:assembleRelease
```

Après avoir modifié les ressources Ace, la couche mobile ou les scripts du pont, exécutez ces vérifications:

```powershell
.\gradlew.bat :app:verifyAutoJs6AceAssets :app:verifyAutoJs6AceMobileOverlay :app:verifyAutoJs6AceBridge :app:typecheckAutoJs6AceBridge
```

Elles comparent les fichiers Ace 1.44.0 intégrés au manifeste de verrouillage (les fichiers officiels ne doivent pas être modifiés), rejouent des scénarios tactiles enregistrés sur la couche mobile, exécutent les tests de la page de l'éditeur et du pont dans un jsdom de version figée et vérifient les types des scripts du pont avec les déclarations d'Ace. Toutes font partie de `check` et nécessitent Node.js.

Les paramètres de compilation et la version proviennent de `version.properties`; le SDK minimal actuel est 24 et le SDK cible est 37.

Après la mise à jour ou l'ajout de `autojs6/types/**/*.d.ts`, vous pouvez exécuter directement cette tâche:

```powershell
.\gradlew.bat :app:generateAutoJs6LspDeclarations
```

La tâche valide les références des déclarations et la syntaxe TypeScript 6, puis génère les ressources LSP `core`, `android`, `libraries`, `resources` et `main-app` ainsi que leur manifest. `assemble` et `mergeAssets` en dépendent déjà, les compilations normales ne nécessitent donc aucune étape supplémentaire; les scripts externes peuvent également l'appeler directement. Les fichiers générés sont écrits uniquement dans `app/build/generated/aceLspAssets` et ne remplacent ni ne suppriment les déclarations source complètes sous `src/main/assets`. Si Node ne figure pas dans `PATH`, indiquez `-Pautojs6.nodeExecutable=<chemin-node>`.

Après une modification des sources d'index statiques Python, Lua, Java ou Kotlin dans `tools/ace-lsp/generate-language-indices.mjs`, régénérez les ressources versionnées avec cette tâche:

```powershell
.\gradlew.bat :app:generateAutoJs6LanguageIndices
```

Le générateur fixe la version de référence de chaque langage et produit des ressources déterministes séparées sous `autojs6/indices`; l'éditeur ne charge le langage actif qu'à sa première utilisation. `verifyAutoJs6LanguageIndices` détecte les fichiers obsolètes et fait partie de la chaîne de vérification normale.

Après modification de la source épinglée du Worker Pyright, régénérez explicitement les ressources sémantiques Python versionnées avec cette tâche:

```powershell
.\gradlew.bat :app:generateAutoJs6PythonWorker
```

Vérifiez la version du Worker, les empreintes typeshed et des licences, le budget de taille, la sémantique, le repli et le cycle de vie avec:

```powershell
.\gradlew.bat :app:verifyAutoJs6PythonWorker
```

L'assemblage APK normal empaquette le Worker versionné et vérifié sans le télécharger ni le régénérer. Les ressources sémantiques occupent 4.822 MiB, sous le seuil optionnel de 8 MiB ; les anciens WebView incapables d'analyser sa syntaxe ES2022 poursuivent avec P2 sans boîte de dialogue d'erreur.

Après modification de la source LuaLS épinglée ou du verrou de compilation, reconstruisez explicitement le runtime Android versionné avec:

```powershell
.\tools\ace-lsp\build-luals-android.ps1 `
  -NdkRoot <android-sdk>\ndk\29.0.14206865 `
  -OutputRoot build\luals-android\dist
```

Vérifiez la version LuaLS, les empreintes du runtime et des ELF, l'inventaire des licences, la sémantique, le repli selon l'ABI et le cycle de vie avec:

```powershell
.\gradlew.bat :app:verifyAutoJs6LuaLanguageServer
```

L'assemblage APK normal empaquette la distribution LuaLS versionnée et vérifiée sans la télécharger ni la reconstruire. Sa charge de 7.900 MiB reste sous le seuil de 8 MiB par langage et prend en charge arm64-v8a, armeabi-v7a et x86_64 ; les ABI non pris en charge poursuivent avec P2 sans boîte de dialogue d'erreur.

******

### Installation

******

Installez l'APK généré après la compilation:

```powershell
adb install -r .\app\build\outputs\apk\debug\autojs6-plugin-ace-editor-v2.51.0-universal.apk
```

Activez ensuite `ace-editor` dans le centre de plugins AutoJs6, quittez complètement AutoJs6, puis redémarrez-le. Redémarrez l'hôte après chaque installation, mise à jour ou retour à une version antérieure du plugin.

Les installations de production doivent utiliser une signature approuvée par AutoJs6. Le code du plugin exécuté dans le même processus hérite des autorisations du processus hôte, n'installez donc pas d'APK provenant de sources inconnues ou non auditées.

******

### Historique des versions

******

# v2.51.0

###### 2026/11/17

* `Fonctionnalité` Un appui long sur un numéro de ligne de la gouttière ouvre le menu des points d'arrêt d'AutoJs6, pour ajouter un point d'arrêt, un point d'arrêt conditionnel ou un point de journalisation, ou pour modifier, activer/désactiver ou supprimer un point d'arrêt existant; avec une souris, clic droit sur le numéro de ligne (nécessite AutoJs6 6.8.1; dans les versions antérieures, un appui long sur un numéro de ligne ne fait rien)
* `Fonctionnalité` Les fichiers HTML, XML, SVG et CSS sont colorés selon leur langage (ils étaient affichés en texte brut), avec le pliage du code, l'activation et la désactivation des commentaires et l'indentation automatique à chaque nouvelle ligne; les scripts et les styles dans le HTML sont colorés comme du JavaScript et du CSS; pendant la saisie, le HTML propose les noms de balises et d'attributs et le CSS les noms de propriétés, et tous deux proposent des extraits de code (par exemple table en HTML, bg en CSS); ces fichiers n'ont ni complétion ni vérification d'erreurs JavaScript
* `Fonctionnalité` Déclarations et complétion des méthodes de 3-Paper PDF 1.1.0 de pdf (AutoJs6 6.8.1): saisir pdf. propose les méthodes de lecture et de remplissage des formulaires, de filigranes, de numéros de page, d'en-têtes, de pieds de page et de tampons, de couches de texte, de compression, d'informations du document et de signets, et de PDF consultables (forms, fillForm, watermark, stamp, addTextLayer, compress, setInfo, setOutline, makeSearchable) avec leurs formes Async, ainsi que les champs d'options et les types de résultats tels que PdfFormField; PdfDocument a aussi ces méthodes; avec le plugin 1.0.x, ces méthodes échouent avec UNSUPPORTED; le résultat de outline a la propriété en lecture seule truncated, à true quand les signets dépassent une réponse du plugin et que seules leurs premières entrées sont revenues; les résultats des écritures de fichiers ont, à côté de warnings (notes en anglais), warningCodes, un code fixe (Pdf.WarningCode) par note qui permet d'afficher son propre texte selon le code (null avec le plugin 1.0.x); les déclarations pdf de Node.js / Bun sont synchronisées
* `Fonctionnalité` Déclarations et complétion des fonctionnalités de 3-Tally Sheet 1.1.0 de xlsx (AutoJs6 6.8.1): saisir xlsx. propose le remplissage de modèles (fill) et le rendu des feuilles en images (renderImage) avec leurs formes Async, une feuille (Sheet) propose renderImage et les méthodes de graphiques (addChart, charts, updateChart, removeChart), Writer propose addChart, ainsi que les champs d'options et les types tels que FillOptions, ChartSpec et ChartInfo; le format de fichier Format reçoit ods; avec le plugin 1.0.x, ces appels échouent avec UNSUPPORTED; dateSystem de SheetFileInfo est désormais le nombre 1900 ou 1904; les déclarations xlsx de Node.js / Bun sont synchronisées
* `Fonctionnalité` Déclarations et complétion de xlsx: la propriété maxScale de XlsxError (la plus grande échelle (scale) qui tient quand le rendu d'une feuille en image échoue avec LIMIT_EXCEEDED au-delà des limites d'une seule image) et l'option format de fill (le format de sortie, prioritaire sur l'extension du chemin de sortie); les déclarations xlsx de Node.js / Bun sont synchronisées, leur XlsxError porte aussi cause, sheet et ref (AutoJs6 6.8.1, 3-Tally Sheet 1.1.0)
* `Fonctionnalité` Déclarations et complétion de speech: l'option timestamps de la reconnaissance et de listen avec les mots horodatés (words) des segments et des événements final, l'option autoYield de wake (céder le micro pendant qu'une autre application enregistre), pause et resume des sessions d'activation, la saisie de speech.resident. propose pause, resume et paused, l'autoYield de speech.resident.set, les motifs script et app des événements paused / resumed et le code d'erreur MICROPHONE_BUSY; les déclarations speech de Node.js / Bun sont synchronisées, sans la mise en pause ni la reprise (Rhino uniquement) (AutoJs6 6.8.1, 3-Macaw Speech 1.7.0)
* `Correctif` Dans les thèmes sombres, le fond de la ligne où le débogueur s'est arrêté était trop clair, ce qui rendait le texte difficile à lire
* `Correctif` Après la suppression de lignes à la fin du document, un point d'arrêt pouvait être ajouté ou retiré à tort sur la dernière ligne
* `Correctif` L'exemple de la déclaration de app.intentToShell n'ouvrait pas la page des paramètres d'AutoJs6 (noms de paquet et de classe obsolètes), et le type de app.fileProviderAuthority utilisait l'ancien nom de paquet
* `Correctif` Formater le code séparait des opérateurs comme ??= et |= (en ?? = et | =), ce qui empêchait le code de s'exécuter, et modifiait l'indentation des lignes à l'intérieur des littéraux de gabarit (chaînes entre accents graves); lorsque le résultat modifierait le code ou contiendrait une erreur de syntaxe, le code est désormais conservé tel quel et la raison est affichée (l'affichage nécessite AutoJs6 6.8.1)
* `Correctif` Formater le code supprimait l'indentation des fichiers Python, Lua et autres: Formater le code ne traite désormais que les fichiers JavaScript, TypeScript, JSON, HTML, XML, SVG et CSS et laisse les autres fichiers inchangés en indiquant qu'ils ne peuvent pas être formatés (l'affichage nécessite AutoJs6 6.8.1)
* `Correctif` Formater le code indentait de plus en plus chaque ligne suivante d'un HTML qui omet des balises de fin (par exemple des éléments de liste écrits `<li>` sans `</li>`, ce que HTML autorise): l'indentation suit désormais l'endroit où les règles de HTML terminent ces éléments, sans ajouter de balise de fin; lorsque les règles ne permettent pas de le déterminer (par exemple une balise de fin sans élément ouvert correspondant), l'indentation reste comme avant
* `Correctif` Les fichiers texte brut comme .txt (et les types de fichiers que l'éditeur ne connaît pas) étaient parfois colorés comme du JavaScript avec la complétion JavaScript (ou, en changeant vite de fichier, dans le langage du fichier ouvert juste avant), et un fichier avec une ligne très longue pouvait ne pas passer en texte brut

# v2.50.0

###### 2026/11/17

* `Fonctionnalité` Déclarations des catégories de plugins de settings.categories et settings.export (AutoJs6 6.8.1): la liste des catégories inclut les plugins officiels découverts, avec kind `'plugin'`, label, available et reason, export accepte les identifiants de catégorie formés de `plugin:` et d'un nom de paquet, et skipped gagne la raison `'unavailable'`, avec les types Settings.PluginCategoryId, Settings.PluginUnavailableReason
* `Fonctionnalité` Propriété facultative reason de l'AgentLinkStatus renvoyé par ai.agent.status (AutoJs6 6.8.1), qui indique pourquoi la connexion n'a pas pu être établie lorsque errorCode vaut `'PLUGIN_UNAVAILABLE'`; inclut le type AgentUnavailableReason
* `Fonctionnalité` Déclarations du module global camera / $camera (AutoJs6 6.8.1, nécessite le plugin 3-Prism Camera): méthodes du module, la CameraSession, options, métadonnées des images et CameraError; l'image d'un rappel de trame n'est valide que pendant le rappel, appelez clone pour la garder; isAvailable, capabilities, list et requestPermission déclarent la forme à rappel et la forme Promise du thread UI; les déclarations camera de Node.js / Bun sont synchronisées
* `Fonctionnalité` les déclarations de speech ajoutent la nouvelle API de 3-Macaw Speech 1.6.0 (AutoJs6 6.8.1): le préchargement du moteur avec prepare, prepareAsync et release, l'option keepLoaded de listen / wake, l'option background de wake (la session se met en pause pour les autres sessions du microphone) avec les événements paused / resumed, le mot d'activation résident speech.resident (get, set, enable, disable, enabled, on, off) et les codes d'erreur FEATURE_UNAVAILABLE, RESIDENT_UNAVAILABLE et LEASE_NOT_FOUND
* `Fonctionnalité` Déclarations du module global alarms / $alarms (AutoJs6 6.8.1, nécessite le plugin 3-Chime Alarm, Rhino uniquement): création, consultation, modification et suppression des alarmes, instantanés d'alarme avec méthodes, options et règles de répétition, événements typés selon leur nom (argument des écouteurs de on / once et currentEvent), scripts liés, alarms.ringtones, alarms.system, qui ne demande aucun plugin, et AlarmError avec son hint
* `Fonctionnalité` Les déclarations de alarms ajoutent les minuteurs (alarms.timers) et le chronomètre (alarms.stopwatch) de 3-Chime Alarm 1.1.0 (AutoJs6 6.8.1): saisir alarms.timers. ou alarms.stopwatch. propose les méthodes pour démarrer, mettre en pause, reprendre, ajouter ou retirer du temps, réinitialiser, annuler et enregistrer des tours, ainsi que les instantanés de minuteur avec méthodes, TimerOptions, le type Duration (millisecondes ou chaîne comme `'25m'`), StopwatchState et Lap, et les événements de kind `'timer'`
* `Fonctionnalité` Les déclarations de alarms ajoutent les jours fériés (alarms.holidays) et la décision avant la sonnerie (beforeRing) de 3-Chime Alarm 1.2.0 (AutoJs6 6.8.1): la saisie de alarms.holidays. propose les méthodes pour la liste des régions, savoir si un jour est férié ou ouvré, les jours fériés et jours ouvrés de récupération d'une année, et les informations et l'actualisation des données (refresh, et refreshAsync qui renvoie une Promise), ainsi que HolidayRegion, HolidayEntry et HolidayInfo; les objets événement beforeRing proposent les méthodes skip(reason?) et ring(overrides?) avec le type RingOverrides, et les options de liaison proposent leadSeconds
* `Fonctionnalité` Déclarations et complétion des modules globaux video / $video et audio / $audio (AutoJs6 6.8.1, Rhino uniquement): saisir video. ou audio. propose l'enregistrement de l'écran et du son propre à AutoJs6, les méthodes de traitement qui nécessitent le plugin 3-Slate Studio avec leurs formes Async, ainsi que les champs d'options, les handles d'enregistrement, la timeline multipiste, les sous-titres et MediaStudioError; les déclarations video / audio de Node.js / Bun sont synchronisées
* `Fonctionnalité` Déclarations et complétion du module global pdf / $pdf (AutoJs6 6.8.1, nécessite le plugin 3-Paper PDF): saisir pdf. propose les méthodes d'informations du document, d'extraction du texte, de signets, de recherche, de rendu, d'images, de fusion, de découpage, d'extraction, de suppression, de réordonnancement, de rotation, de création, de chiffrement et de déchiffrement avec leurs formes Async, ainsi que les champs d'options, l'objet PdfDocument, la session de visionneuse PdfViewSession et PdfError; les déclarations pdf de Node.js / Bun sont synchronisées
* `Fonctionnalité` Déclarations et complétion du module global xlsx / $xlsx (AutoJs6 6.8.1, nécessite le plugin 3-Tally Sheet): saisir xlsx. propose les méthodes d'informations, de lecture, d'écriture, d'ajout, de conversion, de fusion, de découpage, de dédoublonnage, de recalcul, de chiffrement, de déchiffrement, de détection du format, d'ouverture, de création, d'écriture en flux et d'affichage avec leurs formes Async, ainsi que les champs d'options (dont les styles, largeurs de colonnes, hauteurs de lignes, cellules fusionnées, volets figés et filtre automatique de l'écriture et de l'ajout), les objets Workbook, Sheet et Writer, la session de visionneuse SheetViewSession et XlsxError
* `Fonctionnalité` Déclarations xlsx de Node.js / Bun (AutoJs6 6.8.1, nécessite le plugin 3-Tally Sheet): lecture, écriture, conversion, fusion, découpage, dédoublonnage, chiffrement et affichage de feuilles de calcul, les objets Workbook et Writer; synchronisées depuis les plugins d'exécution Node.js / Bun
* `Fonctionnalité` Déclarations et complétion du module global debugging / $debugging (AutoJs6 6.8.1, Rhino uniquement): saisir debugging. propose isAttached, waitForAttach, breakpoint et on / once / off, les noms d'événement de on (attach, detach, pause, resume) et les arguments de leurs écouteurs (frontend pour attach, reason et threadName pour pause); synchronisé depuis AutoJs6-TypeScript-Declarations
* `Fonctionnalité` ScreenCapturer.Options renvoyé par images.getScreenCaptureOptions gagne isShared (lisible aussi comme propriété shared) et participants (AutoJs6 6.8.1), qui indiquent si plusieurs participants partagent la session de capture d'écran et combien de participants elle compte; stopScreenCapture précise qu'une session partagée n'est libérée qu'après le départ de son dernier participant; les déclarations getScreenCaptureOptions de Node.js / Bun sont synchronisées (la valeur de retour gagne shared et participants)
* `Fonctionnalité` RequestBuilderOptions du module http gagne l'option proxy et ClientBuilderOptions la propriété proxy (AutoJs6 6.8.1): le proxy de premier niveau ne s'applique qu'à la requête en cours, client.proxy est conservé dans le client partagé du script en cours, et null revient au proxy du système; avec les types Http.ProxyOption (`'host:port'`, `'http://...'`, `'socks5://...'`, `'direct'`, ProxyObject et java.net.Proxy) et Http.ProxyObject ({ host, port, type })
* `Amélioration` Déclarations intégrées mises à niveau vers @sm003/autojs6-dts 4.88.0
* `Amélioration` Les téléchargements interrompus des polices de l'éditeur sont relancés automatiquement, et les nouvelles tentatives comme les téléchargements relancés après une annulation reprennent là où le téléchargement s'est arrêté (reprise de téléchargement); quand une URL de téléchargement échoue, la suivante est utilisée sans retélécharger la partie déjà reçue

# v2.49.0

###### 2026/11/02

* `Fonctionnalité` Les scripts Rhino complètent imgui et $imgui: avec AutoJs6 Plugin ImGui 1.18.x, les fonctions, sessions de fenêtre et membres des objets retournés disposent de complétions et de descriptions
* `Amélioration` Déclarations intégrées mises à niveau vers @sm003/autojs6-dts 4.87.0

##### Pour plus d'historique des versions

* [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/assets/doc/CHANGELOG-fr.md)

******

### Structure des ressources

******

```text
.readme/lang_*.json
.changelog/lang_*.json
.python/generate_markdown.py
app/src/main/res/values-*/strings.xml
app/src/main/assets/doc/CHANGELOG*.md
```

`strings.xml` contient les métadonnées localisées du plugin et les textes de l'interface de l'éditeur. Les fichiers README et CHANGELOG sont générés depuis des sources JSON par `.python/generate_markdown.py`, et le dernier changelog localisé est également écrit dans le répertoire `assets/doc` de l'APK.

******

### Liens

******

- Projet AutoJs6: https://github.com/SuperMonster003/AutoJs6
- Site Web d'Ace: https://ace.c9.io
- Avis relatifs aux composants tiers: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/THIRD_PARTY_NOTICES.md
- Licence du projet: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/docs/16kb.md)
