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

# v2.48.0

###### 2026/11/01

* `Fonctionnalité` La complétion Node.js et Bun suit Node.js Runtime 2.1.0 et Bun Runtime 0.22.0: les membres et objets retournés de app, shell, des informations système, device, sensors, media, colors, files, zip, ui, floaty, web, terminal, compose, automator, auto, ocr, threads, timers, events et autres modules correspondent aux scripts AutoJs6
* `Fonctionnalité` Complétion des API des environnements linguistiques AutoJs6 dans les scripts Python, Lua, Java et Kotlin; le survol Python affiche les valeurs littérales de 54 constantes
* `Fonctionnalité` Complétion des membres des paramètres, champs et variables locales Java selon leur type déclaré ou le type de leur initialisation par new ou conversion de type
* `Fonctionnalité` Complétion de await() et sync(timeout) des objets Flow dans Node.js et Bun
* `Fonctionnalité` plugins.tools.call / callAsync complètent les noms de 15 outils des plugins officiels; les autres noms restent utilisables
* `Correctif` Absence de complétion des membres des résultats de ocr.detect et barcode / qrcode detect
* `Correctif` Certains types de paramètres et de retours différaient des modules de script AutoJs6 (engines.stopAllAndToast, util.deprecate, conditions de sélecteur Flow, paramètres acceptant null et options de tâche)
* `Amélioration` Déclarations intégrées mises à niveau vers @sm003/autojs6-dts 4.86.0
* `Amélioration` Les déclarations OCR décrivent extras, useCls, variant / profile de PP-OCRv3 et mergeLine; l'index statique inclut 55 fabriques de composants compose et util.versionCodes
* `Amélioration` Complétion de updateAvailable et latestVersionCode dans les résultats de speech.models.list pour Node.js et Bun (nécessite 3-Macaw Speech 1.4.0 ou ultérieur)

# v2.47.0

###### 2026/10/29

* `Fonctionnalité` les déclarations de speech ajoutent diarize, detectLanguage et tag avec leurs formes Async: la segmentation en locuteurs (qui parle quand, avec en option le nom des empreintes vocales enregistrées), l'identification de la langue et l'étiquetage audio (les 527 étiquettes d'AudioSet); les options acceptent un rappel onProgress, avec des types de résultat comme Speech.Diarization, Speech.LanguageDetection et Speech.Tagging (AutoJs6 6.8.0 ou ultérieur, nécessite 3-Macaw Speech 1.3.0)
* `Fonctionnalité` les déclarations de speech ajoutent speech.speaker pour la reconnaissance du locuteur: enroll, verify et identify avec leurs formes Async, list et remove, ainsi que les codes d'erreur SPEAKER_NOT_FOUND et AUDIO_TOO_SHORT (AutoJs6 6.8.0 ou ultérieur, nécessite 3-Macaw Speech 1.3.0)
* `Amélioration` Speech.Feature ajoute 'speaker', 'diarization', 'languageId' et 'audioTagging'; Speech.Kind ajoute les types de modèles 'speaker', 'segment', 'langid' et 'tagger', acceptés par models.list, setDefault et getDefault

# v2.46.0

###### 2026/10/29

* `Fonctionnalité` Déclarations des sélecteurs normalize et prefer: fonctions globales, méthodes chaînées et clés du sélecteur objet, avec les types Selector.NormalizeOptions et Selector.PreferKey (AutoJs6 6.8.0 ou ultérieur)
* `Fonctionnalité` Déclarations de auto: la méthode clearFlags, le préfixe ! de setFlags et les drapeaux noFastPath / noRefreshOnHit; explain accepte une boussole et un type de résultat, et son résultat déclare target / trail / result et d'autres champs; stats déclare fastPath et queries.refinds (AutoJs6 6.8.0 ou ultérieur)
* `Amélioration` Les types de résultat de pickup / detect (Detect.ResultTypeFuncWithoutParams / ResultTypeFuncWithParams) sont générés à partir du registre des méthodes de nœud d'AutoJs6: les 206 noms de méthodes appelables et leurs surcharges avec paramètres, ainsi que les types de résultat ## / $$ / .. et les formes de tableau

# v2.45.0

###### 2026/10/24

* `Fonctionnalité` Déclarations de sqlite avec le rappel onDowngrade: appelé lorsque la version demandée est inférieure à celle de la base de données existante (AutoJs6 6.8.0 ou ultérieur); sans lui, la rétrogradation ne fait rien et conserve les tables et les données

# v2.44.0

###### 2026/10/23

* `Fonctionnalité` Déclarations de memory pour les sessions de pont: Snapshot.bridgeSessions donne les sessions de pont terminées mais pas encore récupérées de chaque moteur de plugins (Node.js, Bun, QuickJS, Lua et Python), et RetainedRuntime.engine distingue rhino de node, avec les types Memory.BridgeSessions et Memory.RetainedEngine
* `Amélioration` les déclarations de speech complètent l'option punctuation: la ponctuation propre au modèle (SenseVoice) est conservée, les résultats des modèles en continu sont ponctués par un modèle de ponctuation installé (3-Macaw Speech 1.2.0 ou ultérieur, chinois et anglais) et false supprime toute la ponctuation

# v2.43.0

###### 2026/10/22

* `Fonctionnalité` Déclarations de settings.export et settings.categories: exporter les paramètres d'AutoJs6 par catégorie dans une archive de paramètres (sans les identifiants) et lister les catégories avec leur nombre d'entrées, avec les types Settings.CategoryId, Settings.ExportResult et Settings.Category

# v2.42.0

###### 2026/10/22

* `Fonctionnalité` Déclarations typées et complétion ai.agent pour Node.js, Bun et Workers, avec contrôle des tâches, événements, canaux des scripts enregistrés et résultats asynchrones

# v2.41.1

###### 2026/10/22

* `Amélioration` les déclarations de speech décrivent les fichiers audio autres que WAV: avec un plugin qui déclare la fonction audioDecode (3-Macaw Speech 1.2.0 ou ultérieur), recognize, recognizeAsync et detectVoice acceptent MP3, AAC, Ogg, FLAC et les autres formats que l'appareil décode, ainsi que la piste audio des fichiers vidéo; Speech.Feature ajoute 'audioDecode'

# v2.41.0

###### 2026/10/22

* `Fonctionnalité` Génération de texte IA, flux, catalogue de modèles et sessions persistantes pour Node.js, Bun et Workers, avec annulation et consentement par application dans 3-Stone AI

# v2.40.0

###### 2026/10/21

* `Fonctionnalité` Flow within/scope pour Node.js, Bun et les Workers, avec racines de recherche héritées, navigation par boussole, projections typées et surcharges press/swipe/gesture/gestures

# v2.39.0

###### 2026/10/21

* `Fonctionnalité` Déclarations du module memory pour lire les diagnostics mémoire du processus AutoJs6: instantanés de la mémoire, ramasse-miettes forcé, environnements d'exécution de scripts terminés mais non libérés, vidages du tas hprof et surveillance LeakCanary (TypeScript / Ace)

# v2.38.0

###### 2026/10/21

* `Fonctionnalité` Clics avancés, défilement, saisie, collecte de listes et attente des événements réels Flow pour Node.js, Bun et Workers, avec préparation des abonnements, validation des instantanés et annulation (TypeScript / Ace)

# v2.37.0

###### 2026/10/21

* `Fonctionnalité` Chaînes asynchrones flow et attentes de condition/stabilité pour Node.js, Bun et Workers, avec annulation des branches, reprise des étapes et instantanés de l'interface hôte

# v2.36.0

###### 2026/10/21

* `Correctif` Valeurs tts.control, speech.control et epub.control manquantes dans le type des capacités Bun
* `Amélioration` Complétion de code: Connexions aux comptes mail, messages, pièces jointes et surveillance des boîtes, avec annulation et nettoyage des Workers

# v2.35.0

###### 2026/10/21

* `Correctif` La complétion sémantique pouvait revenir aux suggestions de base lors du changement de directive Node.js/Bun/Rhino
* `Amélioration` Complétion - Node.js/Bun/Worker: Lecture EPUB, export des ressources, recherche et sessions du lecteur avec événements

# v2.34.0

###### 2026/10/20

* `Fonctionnalité` API speech de reconnaissance vocale et de gestion des modèles pour Node.js, Bun et Workers avec WAV/PCM, dictée et activation vocale, installation/importation, synthèse et annulation

# v2.33.0

###### 2026/10/20

* `Fonctionnalité` API de synthèse vocale pour Node.js, Bun et Workers avec requêtes des moteurs et voix, lecture, silence, fichiers audio et événements des tâches

# v2.32.0

###### 2026/10/20

* `Fonctionnalité` Callbacks Java, sous-classes générées et chargement JAR/DEX pour Node.js, Bun et Workers, avec retours Promise, appels de la superclasse et libération en fin de session

# v2.31.1

###### 2026/10/20

* `Correctif` Résultats de reconnaissance de speech sans la propriété language, raisons de fin de session sans overflow, et résultats de detectVoice listant à tort modelId et warnings
* `Amélioration` Les déclarations de speech et speech.models documentent chaque méthode, option, événement et résultat avec valeurs par défaut et plages; les codes d'erreur et noms de fonctionnalités se complètent comme littéraux

# v2.31.0

###### 2026/10/20

* `Fonctionnalité` Interopérabilité Java/Android pour Node.js, Bun et Workers, avec constructeurs et membres publics, tableaux, valeurs long exactes, surcharges explicites et handles Context

# v2.30.1

###### 2026/10/19

* `Correctif` Commentaires de types des fonctions globales de compatibilité telles que Tap, Swipe et KeyCode n'indiquant pas leur exécution via Shizuku après setDefaultOptions({ adb: true })

# v2.30.0

###### 2026/10/19

* `Fonctionnalité` Objets Android pour Node.js, Bun et les Workers, avec Paint, ColorStateList, couleurs du thème et URI FileProvider
* `Fonctionnalité` API persistantes de calendrier et IntentTask pour Node.js et Bun, avec tâches quotidiennes, hebdomadaires, mensuelles, annuelles, ponctuelles, différées et de diffusion

# v2.29.0

###### 2026/10/19

* `Fonctionnalité` Commandes de périphérique et dialogues pour Bun et les Workers Node.js, avec luminosité, volume et nettoyage indépendant des fenêtres

# v2.28.0

###### 2026/10/19

* `Fonctionnalité` Événements et notifications hôtes pour Bun et les Workers Node.js, avec nettoyage indépendant des abonnements et notifications

# v2.27.0

###### 2026/10/19

* `Fonctionnalité` Shell hôte avec flux, autorisation Shizuku et nettoyage des processus pour Bun, Node.js et les Workers

# v2.26.1

###### 2026/10/19

* `Correctif` Déclarations et complétions manquantes des processus shell/shizuku, dont les paramètres des événements et les constructeurs Shell avec tubes

# v2.26.0

###### 2026/10/19

* `Fonctionnalité` Mesures et abonnements aux capteurs pour Bun et les Workers Node.js, avec annulation et libération automatique des écouteurs

# v2.25.0

###### 2026/10/19

* `Fonctionnalité` API hôtes database/sqlite pour Bun et les Workers Node.js, avec requêtes paramétrées, transactions et persistance

# v2.24.0

###### 2026/10/19

* `Fonctionnalité` API Bun de fichiers et de stockage persistant, avec autorisations distinctes et stockage partagé avec Node.js

# v2.23.0

###### 2026/10/19

* `Fonctionnalité` API Bun pour accessibilité, applications et presse-papiers alignées sur Node.js, avec autorisations distinctes et applications empaquetées

# v2.22.0

###### 2026/10/18

* `Fonctionnalité` Adaptateur de partage ecran WebView, capture audio par service de premier plan et enregistrement camera natif en arriere-plan pour Node.js/Bun et Node Worker

# v2.21.0

###### 2026/10/18

* `Fonctionnalité` Flux audio et video WebView getUserMedia/MediaRecorder, attente des Promise de page, demandes explicites de permissions multimedia Android et cycle de vie des Worker

# v2.20.0

###### 2026/10/18

* `Fonctionnalité` Node.js/Bun: Capture vidéo WebView et enregistrement audio AAC/M4A au premier plan, avec options média, délais configurables et nettoyage des fichiers temporaires

# v2.19.0

###### 2026/10/18

* `Fonctionnalité` Node.js/Bun: Capture photo WebView en pleine résolution, sélection de fichiers et dossiers, lecture des octets et téléchargements blob/data vers les emplacements choisis

# v2.18.0

###### 2026/10/18

* `Fonctionnalité` Node.js/Bun: Téléchargements HTTP(S) WebView, sélection de fichiers système et rappels WebViewClient/WebChromeClient asynchrones avec règles natives de navigation et de ressources

# v2.17.0

###### 2026/10/18

* `Fonctionnalité` Node.js/Bun: Chargement WebView et résultats JavaScript, panneaux Drawer, navigation et menus Toolbar, pages ViewPager et événements natifs asynchrones

# v2.16.0

###### 2026/10/18

* `Fonctionnalité` Node.js/Bun prennent en charge les formulaires et interfaces XML courants, les propriétés View asynchrones, les affectations ordonnées, la reprise après erreur et les Workers

# v2.15.0

###### 2026/10/18

* `Fonctionnalité` Node.js/Bun prennent en charge les handles View propres à une exécution, les fabriques AndroidView asynchrones, les conteneurs XML Compose, la fermeture des Workers et les applications empaquetées

# v2.14.0

###### 2026/10/18

* `Fonctionnalité` Node.js/Bun UI et Compose prennent en charge les interfaces natives, composants de données, états réactifs et événements, avec autorisations distinctes et fermeture automatique

# v2.13.0

###### 2026/10/17

* `Fonctionnalité` Node.js/Bun images prend en charge les filtres avancés, la conversion des couleurs, les recherches multicolores, les cercles, les mesures de similarité et les URL
* `Fonctionnalité` Node.js/Bun images prend en charge SIFT/ORB avec coordonnées de scène, géométrie ObjectFrame et handles Mat/caractéristiques propres à chaque exécution
* `Fonctionnalité` Node.js/Bun images prend en charge la quantification PNG et la compression avec mesures de qualité/mémoire, résultats binaires et sortie par descripteur de fichier

# v2.12.0

###### 2026/10/17

* `Fonctionnalité` Le thread principal Node.js et les Workers prennent en charge la capture H.264 MP4 avec audio AAC du microphone, de lecture ou mixte, les captures simultanees et la suppression des enregistrements Worker non sauvegardes (API / TypeScript / Ace)

# v2.11.0

###### 2026/10/17

* `Fonctionnalité` Bun screenRecorder produit des MP4 H.264 avec audio AAC du microphone, des applications ou mixé et captures pendant la vidéo, avec autorisations audio distinctes et nettoyage après annulation (API / TypeScript / Ace)
* `Correctif` Les infobulles des propriétés facultatives affichent leur type au lieu des seuls modificateurs de déclaration

# v2.10.0

###### 2026/10/17

* `Fonctionnalité` Les Workers Node.js proposent pinyin, pinyin4j, les commandes de console et les coordonnées, avec état parent partagé et flux natifs conservés (API / TypeScript / Ace)
* `Fonctionnalité` Bun screenRecorder enregistre des vidéos écran H.264 MP4 sans son avec autorisation distincte, dimensions fixes, finalisation explicite et nettoyage après annulation (API / TypeScript / Ace)

# v2.9.0

###### 2026/10/17

* `Fonctionnalité` Les Workers Node.js utilisent OpenCC et les images via le runtime parent, avec CJS, ESM, Workers imbriqués et transfert binaire (API / TypeScript / Ace)
* `Fonctionnalité` Bun propose la capture écran avec autorisation distincte, consentement Android, nettoyage après expiration/annulation et nouvelle demande (API / TypeScript / Ace)

# v2.8.0

###### 2026/10/17

* `Fonctionnalité` Déclarations et complétion OpenCC et images pour Node.js et Bun, avec résultats asynchrones typés et API distinctes par environnement

# v2.7.0

###### 2026/10/17

* `Fonctionnalité` Déclarations et complétion de speech et speech.models pour Rhino: sessions, événements, modèles et résultats typés, séparés de Node.js et Bun

# v2.6.0

###### 2026/10/17

* `Fonctionnalité` Completion Node.js et Bun adaptee au moteur, avec declarations isolees sans globaux Rhino ni extensions de prototype JSOX
* `Correctif` Les longues signatures de complétion reviennent à la ligne pour afficher le type Promise sans masquer le code ni la liste

# v2.5.0

###### 2026/10/16

* `Fonctionnalité` Complétion et indications pour les sorties de dossier de plugins.tools : ToolOutput.kind, dossiers dans l'option d'appel outputs, et kind, files, conflicts et conflictCount dans les outputs d'un résultat d'appel

# v2.4.0

###### 2026/10/16

* `Fonctionnalité` Complétion des nouveaux membres de files.batchRename (plugin Batch Rename 1.1.0): preview / presets / importPresets et leurs formes Async, deleteHistory / clearHistory et les options de pinyin, de métadonnées des photos et de préréglage

# v2.3.0

###### 2026/10/16

* `Fonctionnalité` Complétion pour plugins.tools, qui appelle les outils que les plugins AutoJs6 décrivent eux-mêmes: list / providers / call / callAsync, options d'appel, informations sur les outils et objets de résultat

# v2.2.0

###### 2026/10/15

* `Fonctionnalité` Complétion de files.batchRename (plugin Batch Rename): plan / apply / undo / history et leurs formes Async, options, objets de plan et de résultat

# v2.1.0

###### 2026/10/15

* `Fonctionnalité` Complétion du module gallery (plugin 3-Maple Image): pick / view / edit / convert et leurs formes Async, options, objets de résultat et sessions de visionneuse

# v2.0.4

###### 2026/10/15

* `Correctif` La documentation de complétion masquant les suggestions lors de la première ouverture de la liste

# v2.0.3

###### 2026/10/15

* `Fonctionnalité` Complétion des extensions Array, Number et Math après activation explicite par jsox
* `Correctif` Completions manquantes pour les API de script, les membres imbriqués et les alias, et types incomplets des objets de retour courants avec les groupes de déclarations par défaut

# v2.0.2

###### 2026/10/14

* `Correctif` Lorsqu'un appui sur l'éditeur n'affichait pas le clavier (par exemple pendant le démarrage de la méthode de saisie), les appuis suivants ne l'affichaient pas non plus

# v2.0.1

###### 2026/10/14

* `Correctif` Sur les appareils plus lents, après une modification rapide d'un fichier Java, Lua ou Python, les diagnostics correspondaient parfois encore au texte précédent et ne se mettaient à jour qu'à la modification suivante

# v2.0.0

###### 2026/10/14

* `Note` Les nouvelles options de l'éditeur se règlent dans les paramètres de l'éditeur de code d'AutoJs6; les versions antérieures d'AutoJs6 sans ces paramètres utilisent les valeurs par défaut
* `Fonctionnalité` Les fichiers TSX utilisent leur propre coloration syntaxique, les balises et attributs JSX sont donc colorés correctement
* `Fonctionnalité` Icônes vectorielles de la gouttière, mise en évidence du guide d'indentation actif et affichage des espaces dans la sélection (activés par défaut)
* `Fonctionnalité` Barres de défilement de l'éditeur, pour signaler la position des erreurs et avertissements, masquées automatiquement après l'arrêt du défilement (activées par défaut)
* `Fonctionnalité` Mise en évidence des occurrences du symbole, pour signaler les autres occurrences du symbole sous le curseur et distinguer lectures et écritures (activée par défaut)
* `Fonctionnalité` Loupe de glissement, pour agrandir le texte sous le doigt pendant le déplacement du curseur ou des poignées de sélection (désactivée par défaut)
* `Fonctionnalité` Aperçu en ligne de la complétion, pour afficher en gris après le curseur la suite de la première suggestion, acceptée avec TAB (désactivé par défaut)
* `Correctif` La complétion, les diagnostics et les autres fonctions sémantiques étaient indisponibles lors de l'édition de fichiers Lua dans AutoJs6
* `Correctif` Les diagnostics ne signalaient qu'une défaillance du compilateur lors de l'édition de fichiers Java dans AutoJs6
* `Correctif` Dans les thèmes sombres, le fond du texte sélectionné superposé à la mise en évidence du même mot était trop clair, ce qui rendait le texte difficile à lire
* `Correctif` Le zoom à deux doigts annulait la sélection du texte et un double toucher juste après le zoom ne sélectionnait pas de mot
* `Amélioration` Un toucher un peu plus lent déplace aussi le curseur, et lever le doigt immobilisé après un glissement ne lance plus de défilement inertiel
* `Amélioration` Après la sélection d'un mot par double toucher, le curseur se place à l'extrémité la plus proche du doigt
* `Amélioration` Toucher le curseur ou appuyer longuement sur une zone vide affiche une barre d'outils avec Coller et Tout sélectionner
* `Amélioration` Toucher la gouttière ne déplace plus le curseur au début de cette ligne, et un point d'arrêt peut aussi être placé à côté de l'icône sur les lignes avec diagnostics
* `Amélioration` Les souris externes et le mode souris des stylets permettent de placer le curseur d'un clic, de sélectionner un mot par double-clic et de sélectionner du texte en glissant dans l'éditeur
* `Amélioration` La fenêtre de complétion, son encadré de documentation, les indications de paramètres et la documentation au survol ne masquent plus la ligne du curseur
* `Amélioration` Les indications de paramètres et la documentation au survol suivent la taille de police de l'éditeur
* `Amélioration` La fenêtre de complétion affiche un état de chargement lorsqu'un service de langage répond lentement, et "Aucune suggestion" lorsque la complétion est lancée manuellement sans résultat
* `Amélioration` La complétion des membres apparaît aussi lorsque Gboard et les méthodes de saisie similaires valident un mot en même temps que le point
* `Amélioration` Les suggestions de complétion Python et Lua suivent l'ordre fourni par le service de langage
* `Amélioration` Meilleure prise en charge du panneau d'édition de texte de Gboard et du déplacement du curseur en glissant sur la barre d'espace
* `Amélioration` Le bouton au point de troncature des lignes très longues peut désormais être touché pour activer ou désactiver le retour automatique à la ligne, et le mode allégé pour les lignes très longues tronque avec ce bouton les lignes de plus de 4096 caractères
* `Dépendance` Mise à niveau de l'éditeur Ace intégré de `1.4.12` vers `1.44.0`

# v1.32.0

###### 2026/10/13

* `Fonctionnalité` Le menu Edition > Pliage > Tout déplier / Tout replier agit sur tous les blocs de code, y compris les plis imbriqués et les documents en lecture seule, sans modifier le texte, la sélection ni l'historique d'annulation

# v1.31.0

###### 2026/10/12

* `Amélioration` Déclarations de types et complétion: device.getAndroidId accepte le booléen useSystemId pour lire la valeur système de l'utilisateur Android de l'application via Shizuku/Root sous Android 8.0+, lève une exception en cas d'échec d'autorisation ou de lecture et ignore ce paramètre sur les anciens systèmes

# v1.30.0

###### 2026/10/08

* `Amélioration` Déclarations TypeScript, complétion et vérification des arguments pour compose.memo

# v1.29.0

###### 2026/10/08

* `Amélioration` Déclarations TypeScript / TSX des propriétés, emplacements et événements des composants 3-Block Compose V2

# v1.28.0

###### 2026/10/07

* `Note` Nécessite l'hôte AutoJs6 6.8.0 / 5321 correspondant et une version de 3-Block Compose prenant en charge les dialogues; TSX nécessite TypeScript Engine 0.6.6. Les scripts non UI doivent déjà disposer de l'autorisation de superposition, que cet appel ne demande pas
* `Fonctionnalité` autojs6-dts 4.34.0: compose.dialog ouvre des sessions de dialogue ou de panneau inférieur indépendantes avec les options cancelable/thème typées, les racines TSX et le contenu AndroidView

# v1.27.0

###### 2026/10/07

* `Amélioration` L'index statique et les signatures intégrées prennent en charge les méthodes surchargées: 146 surcharges sont collectées depuis les déclarations embarquées (par exemple app.startActivity), lib.autojs6.d.ts émet toutes les surcharges et les signatures ECMAScript intégrées gagnent splice / replace / JSON.stringify / Array.from / Math.max et d'autres
* `Amélioration` Les indications de paramètres Python / Lua conservent toutes les signatures renvoyées par le serveur et peuvent être parcourues; les suggestions intelligentes ne retombent plus sur la complétion tant qu'une indication de paramètres asynchrone est en attente
* `Amélioration` La boîte de documentation au survol peut être défilée et sélectionnée sur écran tactile

# v1.26.0

###### 2026/10/07

* `Note` Cette intégration nécessite AutoJs6 6.8.0 / 5320 et un build 3-Block Compose avec extension AndroidView; TSX nécessite aussi TypeScript Engine 0.6.5. Le rendu V1 de base conserve le minimum 5316
* `Fonctionnalité` Les paramètres "Suggestions intelligentes" de l'hôte sont pris en compte: déclenchement de la complétion automatique, caractères minimum, délai de complétion, déclenchement des indications de paramètres et changement de surcharge avec les flèches s'appliquent immédiatement; la complétion en direct est désormais planifiée par le plugin selon ces paramètres (nécessite un hôte AutoJs6 6.8.0)
* `Fonctionnalité` autojs6-dts 4.33.0: Les conteneurs XML `<compose>` et compose.attach intègrent des sessions Compose indépendantes dans les pages UI ou les fenêtres flottantes existantes; compose.AndroidView affiche une View Android existante ou renvoyée par une fabrique synchrone
* `Amélioration` Les surcharges se changent avec Alt+Haut / Alt+Bas sur clavier physique (le déplacement de lignes par défaut d'Ace est conservé sans indication multi-surcharges), les touches Haut et Bas de la barre de touches de l'hôte (désactivable dans les paramètres) et les boutons haut / bas en haut à droite de la fenêtre d'indication
* `Amélioration` Les indications de paramètres réapparaissent après un appui dans la zone d'édition (pas après un défilement), et ESC masque à la fois les indications de paramètres et la documentation du symbole

# v1.25.0

###### 2026/10/07

* `Fonctionnalité` AutoJs6 declarations 4.32.0: complétion des conversions OKLab/OKLCH, de l'ajustement du contraste, des harmonies, des gammes de tons, des couleurs dérivées, des variantes de nuit, de la simulation des déficiences de la vision des couleurs, des couleurs dominantes d'une image et de l'algorithme de détection oklab de colors, ainsi que du contrôle de la couleur du thème avec colors.theme (AutoJs6 6.8.0 requis)
* `Fonctionnalité` AutoJs6 declarations 4.32.0: complétion des sessions terminal / $terminal, des options d'ouverture et d'exécution, de l'environnement, de l'état du plugin et des types d'erreur (plugin 3-Shell Terminal requis)

# v1.24.0

###### 2026/10/07

* `Fonctionnalité` Déclencheur unifié des suggestions intelligentes: l'appui long sur TAB dans la barre de touches de l'hôte et les raccourcis matériels Ctrl+Space / Alt+Space affichent selon le contexte du curseur la complétion de code, les indications de paramètres ou la documentation du symbole, et passent à la surcharge suivante lorsque les indications de paramètres sont visibles; Ctrl+Shift+Space affiche ou fait défiler les indications de paramètres, Ctrl+Q affiche la documentation du symbole (nécessite un hôte AutoJs6 6.8.0 avec le contrat d'éditeur 6; les hôtes plus anciens conservent l'ancien comportement de l'appui long sur TAB)
* `Amélioration` Les indications de paramètres prennent en charge les méthodes surchargées: numéro de surcharge affiché avec changement par appui, choix manuel conservé au sein du même appel, mise en évidence du paramètre rest pour les arguments excédentaires et priorité à la documentation du paramètre courant

# v1.23.0

###### 2026/10/05

* `Note` TSX nécessite le build local AutoJs6 6.8.0 / 5319 correspondant et TypeScript Engine avec les déclarations Compose; installer uniquement le moteur de rendu ne suffit pas
* `Fonctionnalité` autojs6-dts 4.31.0: TSX prend en charge `<compose.Column>`, `<compose:Text>`, les références aux fabriques de noeuds, les fragments, les emplacements et les rappels réactifs; un même arbre ne peut pas mélanger Compose et les anciens noeuds XML
* `Amélioration` Les icônes du centre de plugins utilisent les tailles, positions, images claires et sombres et fonds circulaires réglés dans Icon Studio, avec les sources et paramètres permettant de les reproduire
* `Amélioration` Les icônes des informations d'application Android utilisent les illustrations et les fonds clairs et sombres d'Icon Studio, en conservant les images transparentes du centre de plugins et les choix du lanceur

# v1.22.0

###### 2026/10/03

* `Fonctionnalité` AutoJs6 declarations 4.30.0: complétion des noeuds, états, modificateurs, thèmes, sessions et fenêtres flottantes 3-Block Compose, avec paramètres des événements et erreurs typées (hôte local compatible et plugin 3-Block Compose requis)

# v1.21.0

###### 2026/10/02

* `Amélioration` AutoJs6 declarations 4.29.0 : sélecteurs minDepth / maxDepth / minIndexInParent / maxIndexInParent (bornes incluses, hôte 6.8.0+ requis), plus les déclarations manquantes childCount / minChildCount / maxChildCount

# v1.20.0

###### 2026/10/02

* `Amélioration` AutoJs6 declarations 4.28.0: Profils Installer par source/préfixe de paquet, priorité des options explicites et trois réinitialisations nullables, sourceDeleteRequested et conservation des sources partagées du lot; hôte 5312+ et plugin compatible requis

# v1.19.0

###### 2026/10/02

* `Amélioration` AutoJs6 declarations 4.27.0: Options avancées Installer, observations de propriété et DexOpt, étape optimizing, négociation V3 et limites des règles locales de signature/blocage

# v1.18.1

###### 2026/10/02

* `Amélioration` AutoJs6 declarations 4.26.1: Préciser les valeurs persistantes de l'installateur: Dhizuku API 26-33, identité Root/system pour user 0, sélection automatique des autorisations, reçus locaux et écritures non confirmées

# v1.18.0

###### 2026/10/02

* `Amélioration` AutoJs6 declarations 4.26.0: installer P8: autorisation Dhizuku, installation notification, modes par défaut preferred/persistent et limites des capacités du plugin

# v1.17.0

###### 2026/10/01

* `Amélioration` AutoJs6 declarations 4.25.0: API de script installer / $installer, installation synchrone et asynchrone, événements de session, inspection des sources, désinstallation et autorisations, avec interaction par défaut et annulation

# v1.16.1

###### 2026/09/29

* `Amélioration` Déclarations AutoJs6 4.24.1: JSDoc pour la connexion à la demande de 3-Stove Agent, le centre de plugins comme unique interrupteur, l'attente initiale sur un thread de travail, status en lecture seule et aucune reprise de tâches; signatures inchangées

# v1.16.0

###### 2026/09/29

* `Amélioration` Déclarations AutoJs6 4.24.0: l'option plan de AgentRunOptions (mode plan), le type plan et le champ steps de AgentInputEvent, et AgentRun.respond acceptant un tableau de 1 à 8 chaînes pour répondre à une revue de plan

# v1.15.0

###### 2026/09/26

* `Amélioration` Déclarations AutoJs6 4.23.0: Outils MCP de serveurs locaux ou externes choisis, avec un niveau de risque par serveur et le groupe mcp désactivé par défaut

# v1.14.0

###### 2026/09/26

* `Amélioration` Intègre les déclarations AutoJs6 4.22.0 avec le groupe Agent script_dynamic désactivé par défaut et les indications de confirmation de chaque source

# v1.13.1

###### 2026/09/25

* `Correctif` Le service de langage Lua signale une taille incorrecte du fichier natif lorsqu'un APK 32 bits est installé sur un appareil 64 bits
* `Amélioration` Intégrer les déclarations AutoJs6 4.21.1 avec des indications sur les préréglages Agent, les autorisations des outils, les budgets et la mémoire dans les aides de l'éditeur

# v1.13.0

###### 2026/09/24

* `Amélioration` Déclarations AutoJs6 4.21.0 et complétion des API de tâches ai.agent, avec membres AgentRun, types des événements et options

# v1.12.1

###### 2026/09/23

* `Amélioration` Déclarations AutoJs6 intégrées en version 4.20.0 et complétion de ai.agent.result/context et des types du contexte d'exécution

# v1.12.0

###### 2026/09/21

* `Amélioration` Déclarations AutoJs6 intégrées mises à jour en `4.19.0` : ajout des globaux `epub` / `$epub` et de l'espace de noms `Internal.Epub` du plugin Readium EPUB Reader (ouverture de livres et couche pratique en formes synchrone et `Async`, membres de `Book` pour les métadonnées, la table des matières, l'ordre de lecture, l'extraction de texte, l'export de la couverture et des ressources et la recherche, événements et commandes de `ReaderSession`, préférences de lecture, localisateur, documents de résultat et codes d'erreur), de sorte que la complétion et la vérification de types de l'éditeur couvrent désormais l'API EPUB
* `Amélioration` Index de complétion de l'éditeur `autojs6_indices.js` et déclaration agrégée `lib.autojs6.d.ts` régénérés par le `tools/ace-completion` de l'hôte à partir des déclarations intégrées `4.19.0` : complétion et aide de signature pour le module `epub` ; les quatre scripts de vérification et le test du compléteur passent
* `Amélioration` Déclarations intégrées AutoJs6 `4.19.0` complétées par les surlignages et notes du plugin Readium EPUB Reader 1.1.0 (contrat EPUB version 2) : `epub.annotations` / `annotationsAsync`, `Book.annotations` / `annotationsAsync`, `Internal.Epub.Annotation` / `AnnotationStyle` et l'événement `highlight` de `ReaderSession` (`HighlightEvent`) ; les index de complétion `autojs6_indices.js` et la déclaration agrégée `lib.autojs6.d.ts` régénérés par le `tools/ace-completion` de l'hôte, les quatre scripts de vérification et le test du compléteur passent

# v1.11.0

###### 2026/09/20

* `Amélioration` Déclarations AutoJs6 intégrées mises à jour en `4.18.0` : ajout des globaux `mail` / `$mail` et de l'espace de noms `Internal.Mail` du plugin Angus Mail (méthodes du client et méthodes relayées en formes synchrone et `Async`, événements de surveillance, objets message / pièce jointe / adresse, options de compte et préréglages de fournisseur, critères de recherche, documents de résultat et codes d'erreur), de sorte que la complétion et la vérification de types de l'éditeur couvrent désormais l'API de messagerie
* `Amélioration` Index de complétion de l'éditeur `autojs6_indices.js` et déclaration agrégée `lib.autojs6.d.ts` régénérés par le `tools/ace-completion` de l'hôte à partir des déclarations intégrées `4.18.0` : complétion et aide de signature pour les modules `mail`, `ai`, `tts`, `flow`, `pangu`, `settings`, `yolo`, `powerManager` et `workManager`, index de déclarations `index.d.ts` et `BUNDLED_DECLARATIONS.md` ramenés à la forme produite par le script d'import ; les quatre scripts de vérification et le test du compléteur passent

# v1.10.0

###### 2026/09/19

* `Correctif` Avertissements de lecture SDK XML v4 avec AGP 9.1 et contrôles d'alignement natif des APK déclenchés par erreur lors de l'assemblage des tests unitaires JVM, avec les plugins de compilation partagés 1.8.3
* `Amélioration` Déclarations AutoJs6 intégrées mises à jour en `4.17.0` : les proxies Level / LogConfigurator / LogManager pointent désormais vers les classes intégrées `org.autojs.autojs.core.console.log`, et les déclarations de bibliothèques n'incluent plus les bibliothèques retirées de l'hôte (log4j, Flexmark, JavaMail, JUnit, github-api, Jackson, commons-io / lang3, kotlin-reflect, SpongyCastle, media3, Guava)

# v1.9.0

###### 2026/09/16

* `Fonctionnalité` Déclarations des API de clic par coordonnées et des piles de tâches Flow, avec complétion et index LSP synchronisés

# v1.8.0

###### 2026/09/16

* `Fonctionnalité` Déclarations de types et complétion LSP pour les étapes facultatives, les boucles bornées et les instantanés de stabilité Flow

# v1.7.2

###### 2026/09/16

* `Amélioration` Après compileSdk, targetSdk passe à 37 (Android 17) ; le comportement du plugin ne dépend pas de la nouvelle cible

# v1.7.1

###### 2026/09/15

* `Amélioration` compileSdk passe à 37 (Android 17) ; targetSdk reste à 36 jusqu'à la vérification du comportement dépendant de la cible

# v1.7.0

###### 2026/09/15

* `Amélioration` Synchroniser les déclarations AutoJs6 4.16.0 pour les arguments image et les options RANSAC de images.matchFeatures, la géométrie et les statistiques de correspondance d'ObjectFrame, ainsi que count et method d'ImageFeatures, et régénérer les déclarations des ressources, des dépendances et les groupes LSP

# v1.6.0

###### 2026/09/14

* `Amélioration` Synchroniser les déclarations AutoJs6 4.15.0 pour l'option scales de images.matchTemplate, les champs géométriques des correspondances de modèle et les méthodes auxiliaires de MatchingResult, et régénérer les déclarations des ressources, des dépendances et les groupes LSP

# v1.5.0

###### 2026/09/14

* `Amélioration` Synchroniser les déclarations AutoJs6 4.14.0 pour images.countPointsByColor, images.getMeanColor, images.readPixels et la famille colors.distance / invert / blend / contrast, et régénérer les déclarations des ressources, des dépendances et les groupes LSP

# v1.4.0

###### 2026/09/14

* `Amélioration` Synchroniser les déclarations AutoJs6 4.13.0 pour LaunchConfig.requiresSharedStorage et régénérer les déclarations des ressources, des dépendances et les groupes LSP

# v1.3.0

###### 2026/09/13

* `Fonctionnalité` Déclarations et complétion de `pangu` pour `spaceText`, `hasProperSpacing` et les imports de module typés; synchronisation des déclarations AutoJs6 4.12.0 et régénération des groupes LSP

# v1.2.0

###### 2026/09/13

* `Correctif` Compatibilité Android 7 corrigée pour les chemins Lua, les instantanés des dépendances TypeScript et l'arrêt des tests du serveur de langage
* `Correctif` Supprimer les fichiers temporaires des polices en échec et libérer leurs verrous avant de notifier les abonnés
* `Amélioration` Vérification de la signature complète, des APK attendus et de la reproductibilité de la documentation
* `Amélioration` Choisissez un APK adapté à votre ABI ou le paquet universal. La sémantique Lua fonctionne sur arm64-v8a, armeabi-v7a et x86_64; x86 conserve l'éditeur et la complétion statique.

# v1.1.28

###### 2026/09/13

* `Correctif` Les déclarations de `runtime.requestPermissions` acceptent les noms de permissions génériques et les exemples utilisent des tableaux, dont `access_local_network`; synchronisation des déclarations AutoJs6 4.11.1 et des groupes LSP

# v1.1.27

###### 2026/09/13

* `Amélioration` Déclaration numérique en lecture seule et complétion pour `device.pageSize`; synchroniser les déclarations AutoJs6 4.11.0 et régénérer les groupes LSP

# v1.1.26

###### 2026/09/12

* `Amélioration` Les déclarations et la complétion OCR prennent en charge la sélection automatique du moteur, la lecture du mode effectif, les réinitialisations par tap et les options de mode par appel; synchronisation des déclarations AutoJs6 4.10.0 et régénération des groupes LSP

# v1.1.25

###### 2026/09/11

* `Amélioration` Vérification à la compilation de l'alignement des pages de 16 KB des bibliothèques natives 64 bits, avec contrôle du contrat manifest et rapports JSON

# v1.1.24

###### 2026/09/10

* `Amélioration` Les déclarations et la complétion MediaInfo couvrent streamNumber, countGet, infoKind et les capacités de requête

# v1.1.23

###### 2026/09/08

* `Fonctionnalité` Intègre la mise à jour des déclarations de la console AutoJs6 `4.8.1` : `console.rawInput` / `console.input` restaurés, nouvelles méthodes `setTimeVisible` / `setTimeFormat` / `setColorful` / `setAvoidStatusBar` / `setInputVisible` avec les options `console.build` correspondantes, et nouveaux éléments JSX `<console>` / `<globalconsole>` avec leurs attributs ; les déclarations de l'application principale sont régénérées depuis AutoJs6 6.8.0 (5279)

# v1.1.22

###### 2026/09/07

* `Fonctionnalité` Intègre les déclarations d'automatisation d'accessibilité AutoJs6 `4.8.0` et les groupes LSP régénérés : la chaîne `Flow` et l'espace de noms `flow`, la boîte à outils (`smartClick`, `scrollUntil`, `typeInto`, `dismissPopups`, `collectList`, `launchAndWait`, `backUntil`, `toggle`, etc.), les attentes pilotées par les événements, `auto.explain` / `auto.dump` / `auto.stats`, le sélecteur textuel `select(syntax)` et `findIterator` ; les déclarations de l'application principale sont régénérées depuis AutoJs6 6.8.0 (5278)

# v1.1.21

###### 2026/09/01

* `Fonctionnalité` Intègre les déclarations Pinyin AutoJs6 `4.7.0` et les groupes LSP régénérés: `customDictionary` fournit des substitutions de lecture limitées à chaque appel, `compare` renvoie un ordre numérique, `compact` renvoie le produit cartésien de la matrice de candidats, et les types de l'API de plugin partagée sont synchronisés

# v1.1.20

###### 2026/09/01

* `Amélioration` Synchroniser le nom Previewer dans les déclarations intégrées de l'application principale et les groupes LSP générés

# v1.1.19

###### 2026/09/01

* `Correctif` La WebView Ace pouvait afficher brièvement une page entièrement blanche avant l'application du thème hôte et du document initial, provoquant un flash marqué avec les thèmes sombres; la première présentation attend désormais des signaux explicites de thème appliqué, document soumis et rendu stable au lieu d'un délai fixe
* `Amélioration` Déplace l'index de complétion AutoJs6 complet d'environ 1.3 MiB hors du chemin synchrone de première présentation, le charge pendant une période d'inactivité après la première image de code visible et remplace sans interruption l'index initial; les cinq environnements Android 9-15 ont restauré 400 éléments globaux et 80 modules
* `Amélioration` Uniformiser la mise en page du README et la gestion des versions de la plateforme Gradle
* `Amélioration` Simplifier la description du plugin et normaliser la ponctuation des ressources multilingues

# v1.1.18

###### 2026/08/31

* `Fonctionnalité` Integre les declarations de quantification PNG a ressources controlees d'AutoJs6 `4.6.0` et le groupe LSP main-app regenere: les budgets configurables `maxPixels` et `maxMemoryBytes` echouent avec des details types, les resultats exposent `peakWorkingMemoryBytes` et les API d'annulation couvrent les demandes explicites et l'arret du script
* `Fonctionnalité` Ajoute la prise en charge hors ligne P1 de Python, Lua, Java et Kotlin: les extensions routent vers des modes Ace dédiés avec coloration syntaxique, mots-clés, extraits et complétion des mots du document; Lua active aussi les diagnostics syntaxiques par worker et les quatre langages restent isolés des candidats AutoJs6/TypeScript
* `Fonctionnalité` Ajoute la complétion hors ligne P2 pour Python, Lua, Java et Kotlin: des index de bibliothèques standard versionnés et chargés à la demande se combinent à l'extraction des imports, fonctions, classes, méthodes, paramètres et variables du document courant, tout en préservant l'isolation entre langages et le comportement JavaScript/TypeScript existant
* `Fonctionnalité` Ajoute un Provider sémantique enfichable à huit capacités, un coeur JSON-RPC/LSP général et des transports WebWorker/stdio sur l'appareil; TypeScript migre sans régression, les pannes reviennent à P2 et les interrupteurs sémantiques des quatre nouveaux langages sont désactivés par défaut
* `Fonctionnalité` Intègre la sémantique Python 3.12 entièrement hors ligne avec un Worker Pyright 1.1.413 épinglé et un sous-ensemble typeshed de 271 fichiers : complétion typée, survol, aide à la signature, diagnostics et définition sont activés par défaut, tandis que les anciens WebView incompatibles et les pannes du runtime reviennent silencieusement à P2
* `Fonctionnalité` Intègre la sémantique Lua entièrement hors ligne avec un processus compagnon LuaLS 3.18.2 épinglé sur l'appareil : complétion, survol, aide à la signature, diagnostics et définition sont activés par défaut sur arm64-v8a, armeabi-v7a et x86_64 ; les ressources natives absentes ou endommagées, les ABI non pris en charge et les pannes du processus reviennent silencieusement à P2 avec reprise par temporisation bornée
* `Fonctionnalité` Intègre des diagnostics Java mono-fichier entièrement hors connexion avec ECJ 3.26.0 épinglé et des stubs Android API 36 élagués : les erreurs de syntaxe et symboles non résolus reçoivent par défaut des plages exactes ; la complétion reste en P2 car JDT Code Assist exige un environnement Eclipse Workspace/OSGi indisponible sur ART
* `Fonctionnalité` Ajoute la complétion Kotlin P2+ hors connexion avec les API d'instance Kotlin 2.2.21, des inférences prudentes dans le fichier courant, les safe-calls et des index Java/Android réutilisés ; la validation du compilateur embarqué a échoué sur la taille, ART, la mémoire et le SDK minimal, donc aucun compilateur ni runtime sémantique Kotlin n'est inclus
* `Fonctionnalité` Affiche la même matrice de neuf modes dans les paramètres de l'éditeur de code AutoJs6 avec des commutateurs sémantiques pour TypeScript/JavaScript, Python, Lua et Java; Kotlin reste visible mais indisponible en P2+, et la personnalisation des types de fichiers est expliquée comme une liste d'autorisation plutôt qu'une reclassification du langage

# v1.1.17

###### 2026/08/31

* `Fonctionnalité` Integre les declarations de quantification PNG aux couleurs correctes d'AutoJs6 `4.5.0` et le groupe LSP main-app regenere: `images.quantizeToFile` ecrit directement dans un fichier et renvoie la taille et les mesures de qualite, tandis que `preserveAlpha` controle la sortie transparente ou opaque

# v1.1.16

###### 2026/08/30

* `Fonctionnalité` Integre les declarations de resultat de quantification PNG d'AutoJs6 `4.4.0` et le groupe LSP main-app regenere: `images.quantize` renvoie les octets encodes, la taille, la qualite obtenue et l'erreur de quantification; une borne minimale explicite impossible a satisfaire expose `QualityTooLowException` typee

# v1.1.15

###### 2026/08/30

* `Fonctionnalité` Integre les declarations d'options de quantification PNG d'AutoJs6 `4.3.0` et les groupes LSP main-app/resources regeneres: `Images.PngQuantizationOptions` couvre la taille de palette, la vitesse, les bornes de qualite, le tramage et posterize, tout en conservant la compatibilite de `quality` numerique

# v1.1.14

###### 2026/08/29

* `Fonctionnalité` Ajout du renommage des symboles TypeScript dans tout le projet via F2 et l'action mobile `Renommer`: Ace dérive des modifications bornées entre fichiers depuis l'instantané exact, demande l'autorisation contract 5 à AutoJs6 et confie entièrement à l'hôte l'aperçu, les conflits, la publication atomique, l'annulation et toutes les écritures disque
* `Fonctionnalité` Ajout de correctifs rapides TypeScript pour l'import automatique et l'orthographe via Ctrl/Command+. et l'action mobile `Correction rapide`: Ace limite les correctifs aux modifications ordonnées du tampon actif, demande l'autorisation du contrat 4 à AutoJs6 6.8.0 (5276), puis applique le résultat approuvé comme une seule modification annulable
* `Fonctionnalité` L'intelligence TypeScript inter-fichiers couvre désormais la complétion, le hover, l'aide aux signatures et la navigation vers les définitions dans les sources du projet et les déclarations de dépendances gelées; F12, Ctrl/Command-click et l'action mobile `Aller à la définition` émettent des cibles de contrat 3 qu'AutoJs6 6.8.0 (5276) valide indépendamment avant ouverture et positionnement
* `Fonctionnalité` Ajout des diagnostics de projet TypeScript fournis par l'hôte : Ace valide et charge désormais le snapshot source complet et borné, résout les imports entre fichiers du projet et signale les modules absents comme la compilation avant exécution ; nécessite AutoJs6 6.8.0 (5276) ou ultérieur
* `Fonctionnalité` Les couches de types des projets TypeScript détectent désormais les signaux d'extensions natives et les hooks du cycle d'installation avant la poursuite de l'édition, et publient la même erreur stable de limite de dépendances ainsi que les mêmes conseils JavaScript pur/WASM que l'hôte et le compilateur
* `Fonctionnalité` Alignement de l'autorité des types de dépendances d'Ace sur la révision 3 de la politique du resolver et ajout d'une couverture de lodash 4.17.21 avec `@types/lodash` 4.17.25, afin de conserver des diagnostics identiques entre Rhino et Node lorsque les paquets d'exécution n'intègrent pas de déclarations
* `Fonctionnalité` Ajout d'une couche gelee de types de dependances partagee avec le compilateur TypeScript: Ace resout maintenant `types`/`typings`, `typesVersions` de TypeScript 6, declarations imbriquees et `@types` installes, avec completion dayjs, hover et diagnostics stricts identiques pour Rhino et Node
* `Fonctionnalité` Intègre les déclarations R8 AutoJs6 `4.2.0` et les groupes LSP générés: six surcharges de `ScriptRuntime.loadJarWithR8` ajoutent l'export vérifié de mapping/seeds/usage/retrace metadata, tandis que `retraceR8Stack` restaure la pile liée à la provenance via le protocole 1.1 avec une sélection de fournisseur sans repli

# v1.1.13

###### 2026/08/26

* `Fonctionnalité` Intègre les déclarations AI finales d'AutoJs6 `4.1.0`, exclusivement via plugin: un sélecteur omis utilise la cible par défaut du plugin officiel 3-Stone AI, chaque requête n'accepte que le routage `target` du plugin et le `timeout` canonique, et les types de connexion directe, d'identifiant secret et d'événement transitoire côté hôte sont supprimés

# v1.1.12

###### 2026/08/26

* `Fonctionnalité` Intègre les déclarations unifiées des cibles IA d'AutoJs6 : `ai.catalog`, routage exact par `target`, cibles locales et en ligne, métadonnées complètes des réponses et sessions, sortie de raisonnement et erreurs stables sans repli ; supprime toutes les anciennes API et tous les alias non publiés du catalogue IA

# v1.1.11

###### 2026/08/25

* `Fonctionnalité` Intégrer les trois surcharges explicites de `ScriptRuntime.loadJarWithR8` aux déclarations AutoJs6 et aux groupes LSP générés, couvrant les keep rules, le classpath ordonné et les liaisons ordinales des consumer rules

# v1.1.10

###### 2026/08/24

* `Fonctionnalité` Aligne les diagnostics TypeScript d'Ace sur les profils Rhino/Node révision 2 de TypeScript 6.0.3 du plugin compilateur (ES2018, strict, CommonJS/Node10 ou NodeNext), avec routage des projets Node et prise en charge par défaut des déclarations .mts/.cts, tout en conservant le repli statique

# v1.1.9

###### 2026/08/21

* `Fonctionnalité` Déclarer des profils backend explicites pour `ai.ask`/`ai.chat`/`ai.stream` et `ai.session` persistante, couvrant `cpu`/`gpu`/`npu`, la disponibilité par appareil dans `ai.catalog`, les raisons stables d'indisponibilité et l'absence de repli CPU

# v1.1.8

###### 2026/08/21

* `Fonctionnalité` Déclare le JSON structuré natif pour `ai.ask`/`ai.chat`/`ai.stream` et la session persistante `ai.session`, avec `structuredJson`, l'objet JSON `responseSchema` et un schema fixe par session

# v1.1.7

###### 2026/08/21

* `Fonctionnalité` Ajoute les déclarations de conversation locale persistante `ai.session`, avec options de session fixes, méthodes `ask`/`chat`/`stream` recevant un nouveau prompt par tour, état du cycle de vie et fermeture explicite

# v1.1.6

###### 2026/08/21

* `Fonctionnalité` Complète les déclarations du plugin d'IA local AutoJs6 avec l'historique des messages multirôle, les sélecteurs officiels et tiers, les paramètres de génération, les charges utiles précises d'utilisation et de streaming, ainsi que la découverte des modèles via `ai.catalog`

# v1.1.5

###### 2026/08/21

* `Fonctionnalité` Synchronisation des déclarations de types de détection d'objets du plugin YOLO autonome d'AutoJs6, notamment le composant Provider explicite, les options de session et de détection, les résultats et les codes d'erreur stables

# v1.1.4

###### 2026/08/20

* `Fonctionnalité` Synchronisation des déclarations de types `Ask`, `Chat` et `Stream` du plugin d'IA AutoJs6, notamment la sélection des plugins officiels et tiers, les paramètres de génération locale, les réponses de routage et les types d'événements de streaming

# v1.1.1

###### 2026/07/28

* `Correctif` Correction de la complétion des membres statiques des groupes de déclarations facultatifs, notamment `App.CHROME` et les grands ensembles de ressources `R.string.text_*`; les listes de candidats tronquées d'Ace sont désormais actualisées avec une temporisation anti-rebond lorsque le préfixe change
* `Correctif` Correction d'une détection erronée des documents volumineux ordinaires comme contenant de très longues lignes, qui les faisait basculer en mode texte brut et désactivait la coloration JavaScript, la complétion et les services sémantiques; les lignes individuelles réellement très longues conservent le mode de sécurité
* `Correctif` Correction de la bulle Ace d'aide aux signatures/paramètres qui utilisait toujours un fond clair; elle adopte désormais dynamiquement les couleurs d'arrière-plan et de premier plan du thème de l'éditeur, tandis qu'une fenêtre de candidats d'autocomplétion déjà ouverte est actualisée séparément lors d'un changement de thème
* `Correctif` Correction de l'ActionMode système de sélection de texte qui ne suivait pas les couleurs Ace, en le remplaçant par une barre d'outils de sélection propre à l'éditeur et sensible à la palette; les actions de sélection, les états pressés et le panneau de débordement suivent désormais les couleurs Ace actuelles sur toutes les versions d'Android

# v1.1.0

###### 2026/07/27

* `Fonctionnalité` Conservation de toutes les déclarations source et ajout de groupes de déclarations LSP AutoJs6 sélectionnables: `core` reste toujours activé, tandis que `android`, `libraries`, `resources` et `main-app` sont désactivés par défaut; sélectionner `libraries` active également `android`, et sélectionner `main-app` active également `android`, `libraries` et `resources`
* `Fonctionnalité` Ajout de la tâche Gradle `:app:generateAutoJs6LspDeclarations` pour valider les déclarations et générer les cinq groupes LSP ainsi que leur manifest; la fusion habituelle des ressources l'exécute automatiquement et les scripts externes peuvent l'appeler directement
* `Dépendance` Mise à niveau du service de langage TypeScript intégré et des déclarations de la bibliothèque standard de `4.2.4` vers `6.0.3`

# v1.0.0

###### 2026/07/21

* `Fonctionnalité` Ajout du plugin autonome d'édition Ace avec l'ID de plugin `ace-editor`, le moteur `editor` et la variante `ace`
* `Fonctionnalité` Ajout de la découverte via les composants `org.autojs.plugin.INFO` et `org.autojs.plugin.EDITOR` protégés par `org.autojs.permission.PLUGIN`, avec le contrat Editor API 1 et le build hôte minimal `5234`
* `Fonctionnalité` Ajout des fonctions d'édition Ace `1.4.12`, notamment l'annulation et le rétablissement, la recherche et le remplacement, la recherche par expression régulière et par mot entier, la navigation du curseur et de la sélection, les opérations sur les lignes, les points d'arrêt, l'activation et la désactivation des commentaires et le formatage du code
* `Fonctionnalité` Ajout des services de langage JavaScript/TypeScript intégrés et des déclarations de types AutoJs6 avec complétion, informations au survol, diagnostics et aide à la signature, tandis que le service JSON fournit uniquement des diagnostics syntaxiques
* `Fonctionnalité` Ajout de la synchronisation incrémentielle du texte, de la préservation des fins de ligne CRLF, du chargement par blocs des textes volumineux, d'un mode allégé pour les lignes très longues et de l'adaptation IME
* `Fonctionnalité` Ajout de thèmes et de paramètres d'affichage, ainsi que du téléchargement, de la mise en cache, de l'installation et de la suppression des polices avec vérification du catalogue signé et de l'intégrité des fichiers
* `Fonctionnalité` Ajout de la surveillance de l'état du runtime WebView, de la détection des battements de cœur et des notifications de repli vers l'éditeur natif de l'hôte
* `Fonctionnalité` Ajout des métadonnées du plugin et du contenu du README et du CHANGELOG localisés en espagnol, français, russe, arabe, japonais, coréen, anglais, chinois simplifié, chinois traditionnel de Hong Kong et chinois traditionnel de Taïwan
