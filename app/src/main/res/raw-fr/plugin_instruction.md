Ace Editor fournit à AutoJs6 un éditeur de code basé sur Ace, avec des services de langage comme la complétion et les diagnostics et des opérations adaptées au tactile. Le plugin n'a ni icône ni interface propre; une fois activé, ouvrez un script dans AutoJs6 pour l'utiliser.

### Prise en main

1. Vérifiez que ce plugin est activé dans le Centre des plugins d'AutoJs6.
2. Quittez complètement AutoJs6 et redémarrez-le; faites-le après chaque installation, mise à jour ou retour en arrière du plugin.
3. Ouvrez un script dans AutoJs6: l'éditeur est Ace. Si JsDroidEditor a été choisi auparavant, réglez "Moteur d'éditeur" sur "Ace" dans "Paramètres de l'éditeur de code".

### Fonctionnalités principales

- **Édition**: annuler et rétablir, rechercher et remplacer (expressions régulières et mots entiers), opérations sur les lignes, commentaires, formatage du code (JavaScript, TypeScript, JSON, HTML, XML, SVG et CSS) et repli du code.
- **Gestes tactiles**: toucher, toucher deux fois ou appui long pour sélectionner un mot, déplacement du curseur et des poignées de sélection, défilement inertiel et zoom à deux doigts; la loupe de glissement est désactivée par défaut et s'active dans les paramètres.
- **Aide au code**: les services de langage JavaScript / TypeScript intégrés et les déclarations de types d'AutoJs6 fournissent complétion, infobulles, diagnostics et aide à la signature; les fichiers JSON ont des diagnostics de syntaxe.
- **Autres langages**: Python et Lua offrent complétion, diagnostics et accès à la définition hors ligne; Java et Kotlin offrent la complétion, et Java aussi des diagnostics par fichier; HTML, XML, SVG et CSS ont la coloration syntaxique.
- **Points d'arrêt**: un appui long sur un numéro de ligne (clic droit avec une souris) ouvre le menu des points d'arrêt d'AutoJs6, ce qui nécessite AutoJs6 6.8.1 ou version ultérieure.
- **Apparence et polices**: le thème, la taille du texte et la police de l'éditeur se règlent dans "Paramètres de l'éditeur de code" d'AutoJs6, et les polices peuvent être téléchargées et supprimées.
- **Gros fichiers**: les grands textes se chargent par blocs et les lignes très longues utilisent un mode allégé; si Ace ne peut pas fonctionner, AutoJs6 passe à JsDroidEditor et le signale.

### Prérequis

- Android 7.0 ou version ultérieure, AutoJs6 6.8.0 ou version ultérieure.
- L'analyse sémantique de Python nécessite une WebView récente; celle de Lua prend en charge les appareils arm64-v8a, armeabi-v7a et x86_64. Sinon, ces deux langages n'ont qu'une complétion de base.
- Le plugin s'exécute dans le processus d'AutoJs6 et hérite de ses autorisations; n'installez des plugins que depuis des sources fiables comme le Centre des plugins.

### Questions fréquentes

**Raisons pour lesquelles l'éditeur reste JsDroidEditor**

Après l'installation, la mise à jour ou l'activation du plugin, quittez complètement AutoJs6 et redémarrez-le. Si JsDroidEditor a été choisi dans "Moteur d'éditeur", AutoJs6 conserve ce choix; remettez-le sur "Ace" manuellement.

**Cas où Ace échoue et l'éditeur passe à JsDroidEditor**

Quand Ace échoue ou que le plugin n'est pas disponible, AutoJs6 utilise JsDroidEditor pour ne pas interrompre l'édition. Choisissez "Copier les diagnostics Ace" sous "Plus" dans le menu de l'éditeur et joignez-les à votre signalement.

**Raisons pour lesquelles Python ou Lua n'a pas d'informations de type**

Avec une WebView ancienne, une architecture d'appareil non prise en charge ou un service de langage en échec, ces deux langages n'ont que la complétion par mots-clés, extraits et symboles locaux, sans message d'erreur. Vérifiez aussi dans "Paramètres de l'éditeur de code" que le service de langage concerné est activé.

**Raisons de l'absence d'icône sur l'écran d'accueil**

Le plugin n'a pas d'interface propre et ne s'exécute que dans l'éditeur d'AutoJs6.

Les autres informations se trouvent sur la [page du projet](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor).
