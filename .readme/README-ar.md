<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <picture>
      <source srcset="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap-night/ic_launcher.png?raw=true" media="(prefers-color-scheme: dark)" />
      <img src="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap/ic_launcher.png?raw=true" alt="autojs6-plugin-ace-editor-ic-launcher" border="0" width="128" />
    </picture>
  </p>

  <p>محرر أكواد Ace مضمن مع خدمات لغوية</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Ace-Editor?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=534BAE&label=License"/></a>
  </p>
</div>

******

### اللغات (Languages)

******

يدعم README.md الحالي اللغات التالية:

- [简体中文 [zh-Hans]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hans.md)
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-TW.md)
- [English [en]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-en.md)
- [Français [fr]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-fr.md)
- [Español [es]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-es.md)
- [日本語 [ja]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ja.md)
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ko.md)
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ru.md)
- العربية [ar] # الحالي

******

### مقدمة

******

يفصل مكون AutoJs6 Ace Editor الإضافي بيئة تشغيل Ace WebView وجسر JavaScript وتكييف أسلوب الإدخال وخدمات اللغات المضمنة وأصول المحرر عن ملف APK المضيف. يتم تثبيته كملف Android APK عادي ويعمل داخل عملية AutoJs6 من خلال Editor API محددة الأنواع.

******

### الميزات

******

- يوفر معرف المكون الإضافي `ace-editor` والمحرك `editor` والمتغير `ace`, مع الاكتشاف عبر `org.autojs.plugin.INFO` و`org.autojs.plugin.EDITOR`.
- يستخدم عقد Editor API 7 ويتطلب AutoJs6 بالإصدار 5352 أو أحدث و Android API 24 أو أحدث.
- يدعم تحرير النص والتراجع/الإعادة والبحث والاستبدال والبحث بالتعبيرات النمطية والكلمات الكاملة والتنقل بالمؤشر والتحديد وعمليات الأسطر ونقاط التوقف وتبديل التعليقات وتنسيق الأكواد (JavaScript و TypeScript و JSON و HTML و XML و SVG و CSS).
- تدعم قائمة تحرير > طي > توسيع الكل / طي الكل جميع كتل التعليمات البرمجية, بما فيها الطيات المتداخلة والمستندات للقراءة فقط, مع الحفاظ على النص والتحديد وسجل التراجع.
- الضغط المطول على رقم سطر (أو النقر بالزر الأيمن عند استخدام الفأرة) يفتح قائمة نقاط التوقف في AutoJs6 لإضافة نقطة توقف أو نقطة توقف شرطية أو نقطة تسجيل, أو لتحرير نقطة توقف موجودة أو تفعيلها/تعطيلها أو إزالتها; يتطلب AutoJs6 6.8.1, وفي الإصدارات الأقدم لا يفعل الضغط المطول على رقم السطر شيئا.
- مبني على Ace 1.44.0; توفر الطبقة المحمولة الخاصة بالمكون الإضافي إيماءات اللمس مثل النقر وتحديد الكلمات بالنقر المزدوج أو الضغط المطول وسحب المؤشر ومقابض التحديد والتمرير بالقصور الذاتي والتكبير بإصبعين والعدسة المكبرة عند السحب.
- تتيح إعدادات محرر الشفرة في المضيف تشغيل أو إيقاف أيقونات الهامش المتجهية وتمييز دليل المسافة البادئة الحالي وأشرطة تمرير المحرر وإخفائها التلقائي والمسافات البيضاء داخل التحديد والعدسة المكبرة عند السحب وتمييز مواضع الرمز والمعاينة المضمنة للإكمال; تكون العدسة المكبرة والمعاينة المضمنة متوقفتين افتراضيا, وتستخدم المضيفات التي لا تحتوي على هذه الإعدادات القيم الافتراضية.
- يتضمن خدمات لغات JavaScript/TypeScript وتصريحات الأنواع الخاصة بـ AutoJs6, مع الإكمال وhover وdiagnostics وsignature help. ويوفر syntax diagnostics فقط لملفات JSON.
- يضيف تحليلا دلاليا مضمنا لـ Python 3.12 عبر WebWorker من Pyright 1.1.413 ينشأ عند الحاجة: إكمال مدرك للأنواع وhover ومساعدة التوقيع والتشخيص والانتقال إلى التعريف; وتبقى WebView القديمة غير المتوافقة على P2 بصمت.
- يضيف دلالات Lua تعمل بالكامل دون اتصال عبر عملية مرافقة على الجهاز من LuaLS 3.18.2: الإكمال وhover ومساعدة التوقيع والتشخيص والانتقال إلى التعريف مفعلة افتراضيا على arm64-v8a وarmeabi-v7a وx86_64; وتحتفظ معماريات ABI غير المدعومة وأعطال التشغيل بـ P2 بصمت.
- يدعم الحفاظ على CRLF ومزامنة النص التزايدية والتحميل المجزأ للنصوص الكبيرة ووضعا خفيفا للأسطر الطويلة جدا وتكييف IME ومراقبة سلامة بيئة التشغيل وإشعارات الرجوع إلى محرر المضيف الأصلي.
- يوفر السمات وإعدادات العرض, بالإضافة إلى إدارة الخطوط مع التحقق من الكتالوج الموقع رقميا والتحقق من SHA-256/WOFF2 والتنزيل والتخزين المؤقت والتثبيت والإزالة.
- تمت ترجمة بيانات المكون الإضافي ومحتوى README وCHANGELOG إلى الإسبانية والفرنسية والروسية والعربية واليابانية والكورية والإنجليزية والصينية المبسطة والصينية التقليدية في هونغ كونغ والصينية التقليدية في تايوان.
- اختر APK المناسب لمعمارية جهازك أو استخدم universal. يتوفر التحليل الدلالي للغة Lua على arm64-v8a و armeabi-v7a و x86_64; يحتفظ x86 بالمحرر والإكمال الثابت.

******

### دعم لغات البرمجة

******

يوضح الجدول التالي قدرات اللغات المضمنة حاليا. يشمل الدعم الدلالي الإكمال المدرك للأنواع وتشخيص الأنواع وhover ومساعدة التوقيع:

| اللغة | تمييز الصياغة | إكمال الكلمات المفتاحية | المقتطفات | الإكمال المحلي | الدعم الدلالي |
|---|---:|---:|---:|---:|---:|
| JavaScript | نعم | نعم | نعم | نعم | نعم |
| JSX | نعم | لا | لا | نعم | نعم |
| TypeScript | نعم | نعم | نعم | نعم | نعم |
| TSX | نعم | نعم | نعم | نعم | نعم |
| JSON | نعم | لا | لا | لا | تشخيص الصياغة فقط |
| Python | نعم | نعم | نعم | نعم | نعم |
| Lua | نعم | نعم | نعم | نعم | نعم |
| Java | نعم | نعم | نعم | نعم | تشخيص ملف واحد |
| Kotlin | نعم | نعم | نعم | P2+ | لا |
| HTML | نعم | نعم | نعم | لا | لا |
| XML / SVG | نعم | لا | لا | لا | لا |
| CSS | نعم | نعم | نعم | لا | لا |

تستخدم Python افتراضيا Worker من Pyright 1.1.413 يعمل بالكامل دون اتصال مع stubs مكتبة Python 3.12 القياسية, وتعود بصمت إلى P2 عند عدم توافق WebView قديمة أو فشل runtime. تستخدم Lua افتراضيا عملية مرافقة تعمل دون اتصال من LuaLS 3.18.2 على arm64-v8a وarmeabi-v7a وx86_64, وتعود بصمت إلى P2 عندما يكون runtime الأصلي غير متاح أو يفشل. تجمع Java بين إكمال P2 المعزول للمكتبة القياسية والمستند الحالي وتشخيص ECJ لملف واحد. توفر Kotlin إكمال P2+ من دون Provider دلالي. يتطلب تشغيل صيغة `class` في نصوص Rhino, بما في ذلك وراثة أصناف Java, إصدار AutoJs6 6.8.0 أو أحدث. وينطبق المتطلب نفسه على دوال async ومولدات async و `for await`. تحصل HTML و XML (بما فيها SVG) و CSS على تمييز الصياغة والإكمال الخاص بأوضاع Ace نفسها (أسماء الوسوم والسمات في HTML, وأسماء الخصائص في CSS) ومقتطفات Ace لـ HTML و CSS; وتلون النصوص البرمجية داخل HTML كـ JavaScript لكن دون إكمال أو تشخيص JavaScript.

تعرض إعدادات محرر الشفرة في AutoJs6 مصفوفة الأوضاع التسعة نفسها. يتحكم مفتاح LSP العام في كل الخدمات الدلالية, مع مفاتيح مستقلة لـ TypeScript/JavaScript وPython وLua وJava; تبقى Kotlin ظاهرة لكنها غير متاحة. تفحص قائمة أنواع الملفات أولا: إزالة لاحقة معروفة تعطل دلالتها, بينما إضافة لاحقة مخصصة تسمح للملف بدخول مسار LSP فقط ولا تعيد تصنيفه كلغة أخرى ولا تنشئ Provider دلاليا.

******

### البناء

******

استخدم Gradle Wrapper المرفق مع JDK 17 أو أحدث وAndroid SDK 37:

```powershell
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug
```

بناء Release:

```powershell
.\gradlew.bat :app:assembleRelease
```

بعد تغيير أصول Ace أو الطبقة المحمولة أو نصوص الجسر البرمجية, شغل عمليات التحقق التالية:

```powershell
.\gradlew.bat :app:verifyAutoJs6AceAssets :app:verifyAutoJs6AceMobileOverlay :app:verifyAutoJs6AceBridge :app:typecheckAutoJs6AceBridge
```

تقارن ملفات Ace 1.44.0 المضمنة ببيان القفل (يجب ألا تعدل الملفات الرسمية), وتعيد تشغيل سيناريوهات اللمس المسجلة على الطبقة المحمولة, وتشغل اختبارات صفحة المحرر والجسر في jsdom بإصدار ثابت, وتتحقق من أنواع نصوص الجسر البرمجية وفق تصريحات Ace. كلها جزء من `check` وتتطلب Node.js.

تأتي معلمات البناء والإصدار من `version.properties`; الحد الأدنى الحالي لـ SDK هو 24 والـ SDK المستهدف هو 37.

بعد تحديث أو إضافة `autojs6/types/**/*.d.ts`, يمكن تشغيل المهمة التالية مباشرة:

```powershell
.\gradlew.bat :app:generateAutoJs6LspDeclarations
```

تتحقق المهمة من مراجع التصريحات وصياغة TypeScript 6, ثم تنشئ أصول مجموعات LSP الخمس `core` و`android` و`libraries` و`resources` و`main-app` وملف manifest الخاص بها. تعتمد `assemble` و`mergeAssets` عليها بالفعل, لذلك لا يتطلب البناء المعتاد أي خطوة إضافية; ويمكن للبرامج النصية الخارجية استدعاؤها مباشرة أيضا. تكتب الملفات الناتجة في `app/build/generated/aceLspAssets` فقط ولا تستبدل أو تحذف التصريحات المصدرية الكاملة ضمن `src/main/assets`. إذا لم يكن Node موجودا في `PATH`, فمرر `-Pautojs6.nodeExecutable=<node-path>`.

بعد تغيير مصادر الفهارس الثابتة للغات Python أو Lua أو Java أو Kotlin في `tools/ace-lsp/generate-language-indices.mjs`, أعد إنشاء الأصول الملتزم بها عبر هذه المهمة:

```powershell
.\gradlew.bat :app:generateAutoJs6LanguageIndices
```

يثبت المولد إصدار الأساس لكل لغة وينتج أصولا منفصلة وحتمية تحت `autojs6/indices`; لا يحمل المحرر إلا اللغة النشطة عند أول استخدام. تكشف `verifyAutoJs6LanguageIndices` الملفات القديمة وهي جزء من سلسلة التحقق العادية.

بعد تغيير مصدر Worker المثبت لـ Pyright, أعد صراحة إنشاء أصول Python الدلالية الملتزم بها عبر هذه المهمة:

```powershell
.\gradlew.bat :app:generateAutoJs6PythonWorker
```

تحقق من إصدار Worker الملتزم به وتجزئات typeshed والتراخيص وميزانية الحجم والسلوك الدلالي والرجوع ودورة الحياة باستخدام:

```powershell
.\gradlew.bat :app:verifyAutoJs6PythonWorker
```

يجمع بناء APK العادي Worker الملتزم به والمتحقق منه ولا ينزله أو يعيد إنشاءه. يبلغ حجم الأصول الدلالية 4.822 MiB, وهو أقل من حد التسليم الاختياري 8 MiB; وتستمر WebView القديمة التي لا تحلل صياغة ES2022 الخاصة به في استخدام P2 من دون مربع خطأ.

بعد تغيير مصدر LuaLS المثبت أو قفل البناء, أعد صراحة بناء runtime Android الملتزم به باستخدام:

```powershell
.\tools\ace-lsp\build-luals-android.ps1 `
  -NdkRoot <android-sdk>\ndk\29.0.14206865 `
  -OutputRoot build\luals-android\dist
```

تحقق من إصدار LuaLS الملتزم به وتجزئات runtime وELF وجرد التراخيص والسلوك الدلالي والرجوع حسب ABI ودورة الحياة باستخدام:

```powershell
.\gradlew.bat :app:verifyAutoJs6LuaLanguageServer
```

يجمع بناء APK العادي توزيعة LuaLS الملتزم بها والمتحقق منها ولا ينزلها أو يعيد بناءها. يبلغ حجمها 7.900 MiB, وهو أقل من حد 8 MiB لكل لغة, وتدعم arm64-v8a وarmeabi-v7a وx86_64; وتستمر معماريات ABI غير المدعومة في استخدام P2 من دون مربع خطأ.

******

### التثبيت

******

ثبت ملف APK الناتج بعد البناء:

```powershell
adb install -r .\app\build\outputs\apk\debug\autojs6-plugin-ace-editor-v2.51.0-universal.apk
```

ثم فعل `ace-editor` في مركز المكونات الإضافية في AutoJs6, واخرج من AutoJs6 بالكامل ثم أعد تشغيله. أعد تشغيل المضيف بعد تثبيت المكون الإضافي أو تحديثه أو الرجوع إلى إصدار سابق منه.

يجب أن تستخدم عمليات التثبيت في بيئة الإنتاج توقيعا يثق به AutoJs6. ترث شيفرة المكون الإضافي التي تعمل داخل العملية أذونات عملية المضيف, لذلك لا تثبت ملفات APK من مصادر مجهولة أو غير مدققة.

******

### سجل الإصدارات

******

# v2.51.0

###### 2026/12/05

* `ميزة` الضغط المطول على رقم سطر في هامش أرقام الأسطر يفتح قائمة نقاط التوقف في AutoJs6, لإضافة نقطة توقف أو نقطة توقف شرطية أو نقطة تسجيل, أو لتحرير نقطة توقف موجودة أو تفعيلها/تعطيلها أو إزالتها; وعند استخدام الفأرة انقر بالزر الأيمن على رقم السطر (يتطلب AutoJs6 6.8.1; في الإصدارات الأقدم لا يفعل الضغط المطول على رقم السطر شيئا)
* `ميزة` أصبحت ملفات HTML و XML و SVG و CSS تعرض مع تمييز صياغة لغاتها (كانت تعرض كنص عادي), مع طي الشفرة وتبديل التعليقات والمسافة البادئة التلقائية عند السطر الجديد, وتلون النصوص البرمجية والأنماط داخل HTML كـ JavaScript و CSS; أثناء الكتابة يقترح HTML أسماء الوسوم والسمات ويقترح CSS أسماء الخصائص, ويوفر HTML و CSS أيضا مقتطفات الشفرة (مثل table في HTML و bg في CSS); لا تحصل هذه الملفات على إكمال JavaScript أو فحص أخطائه
* `ميزة` تعريفات طرق ⁨3-Paper PDF 1.1.0⁩ في pdf وإكمالها التلقائي (AutoJs6 6.8.1): عند كتابة pdf. تقترح طرق قراءة النماذج وتعبئتها والعلامات المائية وأرقام الصفحات والترويسات والتذييلات والأختام والطبقات النصية والضغط ومعلومات المستند والفهرس وPDF القابل للبحث (forms, fillForm, watermark, stamp, addTextLayer, compress, setInfo, setOutline, makeSearchable) مع صيغها Async, وحقول الخيارات وأنواع النتائج مثل PdfFormField; وتتوفر هذه الطرق أيضا في PdfDocument; مع الإضافة 1.0.x تفشل هذه الطرق بالخطأ UNSUPPORTED; ولنتيجة outline الخاصية truncated للقراءة فقط, وتكون true عندما لا يتسع الفهرس في رد واحد من الإضافة فلا تعود إلا أوائل مدخلاته; ولنتائج كتابة الملفات بجانب warnings (تنبيهات بالإنجليزية) المصفوفة warningCodes, وفيها رمز ثابت (Pdf.WarningCode) لكل تنبيه لعرض نص خاص حسب الرمز (تكون null مع الإضافة 1.0.x); ومزامنة تعريفات pdf في Node.js / Bun
* `ميزة` تعريفات ميزات ⁨3-Tally Sheet 1.1.0⁩ في xlsx وإكمالها التلقائي (AutoJs6 6.8.1): عند كتابة xlsx. تقترح تعبئة القوالب (fill) ورسم الجداول كصور (renderImage) مع صيغها Async, وتقترح الورقة (Sheet) الطريقة renderImage وطرق المخططات (addChart, charts, updateChart, removeChart), ويقترح Writer الطريقة addChart, مع حقول الخيارات والأنواع مثل FillOptions و ChartSpec و ChartInfo; وأضيفت القيمة ods إلى تنسيق الملف Format; مع الإضافة 1.0.x تفشل هذه الاستدعاءات بالخطأ UNSUPPORTED; وأصبح dateSystem في SheetFileInfo الرقم 1900 أو 1904; ومزامنة تعريفات xlsx في Node.js / Bun
* `ميزة` تعريفات xlsx والإكمال التلقائي لها: الخاصية maxScale في XlsxError (أكبر قيمة scale تتسع لها الصورة عندما يفشل رسم الورقة كصورة بالرمز LIMIT_EXCEEDED لتجاوز حدود الصورة الواحدة) والخيار format في fill (صيغة الإخراج, وله الأولوية على امتداد مسار الإخراج); ومزامنة تعريفات xlsx لـ Node.js / Bun التي يحمل فيها XlsxError أيضا cause و sheet و ref (AutoJs6 6.8.1, 3-Tally Sheet 1.1.0)
* `ميزة` تعريفات speech والإكمال التلقائي لها: الخيار timestamps للتعرف و listen مع الكلمات ذات التوقيت words في المقاطع وأحداث final, والخيار autoYield لـ wake (التخلي عن الميكروفون أثناء تسجيل تطبيق آخر), و pause و resume لجلسات التنبيه, واقتراح pause و resume و paused عند كتابة speech.resident., و autoYield في speech.resident.set, والسببان script و app للحدثين paused / resumed, ورمز الخطأ MICROPHONE_BUSY; ومزامنة تعريفات speech لـ Node.js / Bun دون الإيقاف المؤقت والاستئناف (في Rhino فقط) (AutoJs6 6.8.1, 3-Macaw Speech 1.7.0)
* `إصلاح` مشكلة سطوع خلفية السطر الذي توقف عنده المصحح بشكل مفرط في السمات الداكنة مما يصعب قراءة النص
* `إصلاح` مشكلة إضافة نقطة توقف في السطر الأخير أو إزالتها عن طريق الخطأ بعد حذف أسطر في نهاية المستند
* `إصلاح` مشكلة عدم فتح مثال تعريف app.intentToShell لصفحة إعدادات AutoJs6 (اسما الحزمة والفئة قديمان), واستخدام نوع app.fileProviderAuthority لاسم الحزمة القديم
* `إصلاح` مشكلة فصل أمر تنسيق الشيفرة للعوامل مثل ??= و |= (إلى ?? = و | =) مما يمنع تشغيل الشيفرة, وتغيير المسافة البادئة للأسطر داخل القوالب الحرفية (السلاسل بين علامات الاقتباس المائلة); عندما تغير النتيجة الشيفرة أو تحتوي على خطأ في بناء الجملة, تبقى الشيفرة الآن كما هي ويظهر السبب (يتطلب الإظهار AutoJs6 6.8.1)
* `إصلاح` مشكلة إزالة أمر تنسيق الشيفرة للمسافة البادئة في ملفات Python و Lua وغيرها: يعالج تنسيق الشيفرة الآن ملفات JavaScript و TypeScript و JSON و HTML و XML و SVG و CSS فقط ويترك الملفات الأخرى دون تغيير مع إظهار أنها غير قابلة للتنسيق (يتطلب الإظهار AutoJs6 6.8.1)
* `إصلاح` مشكلة زيادة أمر تنسيق الشيفرة للمسافة البادئة في كل سطر تال عند تنسيق HTML يحذف وسوم الإغلاق (مثل عناصر القائمة المكتوبة `<li>` دون `</li>`, وهو ما تسمح به HTML): تتبع المسافة البادئة الآن موضع انتهاء هذه العناصر وفق قواعد HTML دون إضافة وسوم إغلاق; وعندما لا تسمح القواعد بتحديد ذلك (مثل وسم إغلاق لا يقابل عنصرا مفتوحا) تبقى المسافة البادئة كما كانت
* `إصلاح` مشكلة تمييز ملفات النص العادي مثل .txt (وأنواع الملفات التي لا يعرفها المحرر) أحيانا كـ JavaScript مع إكمال JavaScript (أو بلغة الملف المفتوح قبله مباشرة عند التبديل السريع بين الملفات), وعدم تحول الملف الذي يحتوي على سطر طويل جدا إلى عرض النص العادي أحيانا

# v2.50.0

###### 2026/11/17

* `ميزة` تعريفات فئات الإضافات في settings.categories و settings.export (AutoJs6 6.8.1): تتضمن قائمة الفئات الإضافات الرسمية المكتشفة, مع kind بالقيمة `'plugin'` و label و available و reason, وتقبل export معرفات فئات مكونة من `plugin:` واسم الحزمة, وتضاف إلى skipped القيمة `'unavailable'`, مع الأنواع Settings.PluginCategoryId, Settings.PluginUnavailableReason
* `ميزة` الخاصية الاختيارية reason في AgentLinkStatus الذي تعيده ai.agent.status (AutoJs6 6.8.1), وتوضح سبب تعذر إنشاء الاتصال عندما تكون قيمة errorCode هي `'PLUGIN_UNAVAILABLE'`; تتضمن النوع AgentUnavailableReason
* `ميزة` تعريفات الوحدة العامة camera / $camera (AutoJs6 6.8.1, تتطلب الإضافة 3-Prism Camera): دوال الوحدة, والجلسة CameraSession, والخيارات, وبيانات الإطارات الوصفية و CameraError; صورة استدعاء الإطار صالحة فقط أثناء تنفيذ الاستدعاء, ولحفظها استدع clone; تعلن isAvailable و capabilities و list و requestPermission صيغة الاستدعاء وصيغة Promise لخيط الواجهة; ومزامنة تعريفات camera في Node.js / Bun
* `ميزة` تضيف تعريفات speech الواجهة الجديدة في ⁨3-Macaw Speech⁩ 1.6.0 (AutoJs6 6.8.1): التحميل المسبق للمحرك عبر prepare و prepareAsync و release, والخيار keepLoaded لـ listen / wake, والخيار background لـ wake (تتوقف الجلسة مؤقتا لصالح جلسات الميكروفون الأخرى) مع الحدثين paused / resumed, وكلمة التنبيه المقيمة speech.resident (get و set و enable و disable و enabled و on و off), ورموز الخطأ FEATURE_UNAVAILABLE و RESIDENT_UNAVAILABLE و LEASE_NOT_FOUND
* `ميزة` تعريفات الوحدة العامة alarms / $alarms (AutoJs6 6.8.1, تتطلب الإضافة 3-Chime Alarm, لـ Rhino فقط): إنشاء المنبهات والاستعلام عنها وتعديلها وحذفها, ولقطات المنبه مع دوالها, والخيارات وقواعد التكرار, وأحداث يتحدد نوعها باسم الحدث (وسيط مستمعي on / once و currentEvent), والسكربتات المربوطة, و alarms.ringtones, و alarms.system التي لا تحتاج إلى إضافة, و AlarmError مع hint
* `ميزة` أُضيفت إلى تعريفات alarms المؤقتات (alarms.timers) وساعة الإيقاف (alarms.stopwatch) في 3-Chime Alarm 1.1.0 (AutoJs6 6.8.1): عند كتابة alarms.timers. أو alarms.stopwatch. تُقترح دوال البدء والإيقاف المؤقت والاستئناف وإضافة الوقت أو إنقاصه وإعادة الضبط والإلغاء وتسجيل اللفات, إلى جانب لقطات المؤقت مع دوالها و TimerOptions والنوع Duration (بالمللي ثانية أو نص مثل `'25m'`) و StopwatchState و Lap والأحداث ذات kind `'timer'`
* `ميزة` أُضيفت إلى تعريفات alarms العطلات (alarms.holidays) والقرار قبل الرنين (beforeRing) في 3-Chime Alarm 1.2.0 (AutoJs6 6.8.1): عند كتابة alarms.holidays. تُقترح دوال قائمة المناطق, ومعرفة ما إذا كان اليوم عطلة أو يوم عمل, وعطلات السنة وأيام العمل التعويضية فيها, ومعلومات البيانات وتحديثها (refresh و refreshAsync التي تعيد Promise), إلى جانب HolidayRegion و HolidayEntry و HolidayInfo; وتقترح كائنات الحدث beforeRing الدالتين skip(reason?) و ring(overrides?) مع النوع RingOverrides, وتقترح خيارات الربط leadSeconds
* `ميزة` تعريفات الوحدتين العامتين video / $video و audio / $audio وإكمالهما التلقائي (AutoJs6 6.8.1, لـ Rhino فقط): عند كتابة video. أو audio. تقترح تسجيل الشاشة والصوت الخاص بـ AutoJs6, وطرق المعالجة التي تتطلب الإضافة 3-Slate Studio مع صيغها Async, وحقول الخيارات ومقابض التسجيل والمخطط الزمني متعدد المسارات والترجمات و MediaStudioError; ومزامنة تعريفات video / audio في Node.js / Bun
* `ميزة` تعريفات الوحدة العامة pdf / $pdf وإكمالها التلقائي (AutoJs6 6.8.1, تتطلب الإضافة ⁨3-Paper PDF⁩): عند كتابة pdf. تقترح طرق معلومات المستند واستخراج النص والفهرس والبحث والتصيير والصور والدمج والتقسيم والاستخراج والحذف وإعادة الترتيب والتدوير والإنشاء والتشفير وفك التشفير مع صيغها Async, وحقول الخيارات والكائن PdfDocument وجلسة العارض PdfViewSession و PdfError; ومزامنة تعريفات pdf في Node.js / Bun
* `ميزة` تعريفات الوحدة العامة xlsx / $xlsx وإكمالها التلقائي (AutoJs6 6.8.1, تتطلب الإضافة ⁨3-Tally Sheet⁩): عند كتابة xlsx. تقترح طرق المعلومات والقراءة والكتابة والإلحاق والتحويل والدمج والتقسيم وإزالة التكرار وإعادة الحساب والتشفير وفك التشفير واكتشاف الصيغة والفتح والإنشاء والكتابة المتدفقة والعرض مع صيغها Async, وحقول الخيارات (ومنها الأنماط وعرض الأعمدة وارتفاع الصفوف ودمج الخلايا وتجميد الأجزاء والتصفية التلقائية للكتابة والإلحاق), والكائنات Workbook و Sheet و Writer وجلسة العارض SheetViewSession و XlsxError
* `ميزة` تعريفات xlsx في Node.js / Bun (AutoJs6 6.8.1, تتطلب الإضافة ⁨3-Tally Sheet⁩): قراءة جداول البيانات وكتابتها وتحويلها ودمجها وتقسيمها وإزالة التكرار منها وتشفيرها وعرضها, والكائنان Workbook و Writer; مزامنة من إضافات وقت التشغيل Node.js / Bun
* `ميزة` تعريفات الوحدة العامة debugging / $debugging وإكمالها التلقائي (AutoJs6 6.8.1, لـ Rhino فقط): عند كتابة debugging. تقترح isAttached وwaitForAttach وbreakpoint وon / once / off, وأسماء أحداث on (attach وdetach وpause وresume) ووسائط مستمعيها (frontend في attach, وreason وthreadName في pause); مزامنة من AutoJs6-TypeScript-Declarations
* `ميزة` أضيف إلى ScreenCapturer.Options الذي تعيده images.getScreenCaptureOptions كل من isShared (ويمكن قراءتها أيضا كخاصية shared) و participants (AutoJs6 6.8.1), وتبينان ما إذا كان عدة مشاركين يتشاركون جلسة التقاط الشاشة وعدد المشاركين فيها; ويوضح وصف stopScreenCapture أن الجلسة المشتركة لا تحرر إلا بعد مغادرة آخر مشارك; ومزامنة تعريفات getScreenCaptureOptions في Node.js / Bun (مع إضافة shared و participants إلى القيمة المعادة)
* `ميزة` أضيف الخيار proxy إلى RequestBuilderOptions في الوحدة http والخاصية proxy إلى ClientBuilderOptions (AutoJs6 6.8.1): يسري proxy في المستوى الأعلى على الطلب الحالي فقط, ويُحفظ client.proxy في العميل المشترك للسكربت الحالي, وتعيد القيمة null اتباع وكيل النظام; مع النوعين Http.ProxyOption (`'host:port'`, `'http://...'`, `'socks5://...'`, `'direct'`, و ProxyObject و java.net.Proxy) و Http.ProxyObject ({ host, port, type })
* `تحسين` ترقية التصريحات المضمنة إلى @sm003/autojs6-dts 4.88.0
* `تحسين` إعادة محاولة تنزيل خطوط المحرر تلقائيا عند انقطاعه, وتستأنف المحاولات والتنزيلات التي تبدأ من جديد بعد الإلغاء من حيث توقف التنزيل (استئناف التنزيل); وإذا فشل أحد روابط التنزيل يُستخدم الرابط التالي دون إعادة تنزيل الجزء الذي تم استلامه

# v2.49.0

###### 2026/11/02

* `ميزة` إكمال imgui و $imgui في سكربتات Rhino: مع AutoJs6 Plugin ImGui 1.18.x يتوفر الإكمال والوصف للدوال وجلسات النوافذ وأعضاء الكائنات المعادة
* `تحسين` ترقية التصريحات المضمنة إلى @sm003/autojs6-dts 4.87.0

##### لمزيد من سجل الإصدارات

* [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/assets/doc/CHANGELOG-ar.md)

******

### بنية الموارد

******

```text
.readme/lang_*.json
.changelog/lang_*.json
.python/generate_markdown.py
app/src/main/res/values-*/strings.xml
app/src/main/assets/doc/CHANGELOG*.md
```

يحتوي `strings.xml` على بيانات المكون الإضافي ونصوص واجهة المحرر المترجمة. يتم إنشاء README وCHANGELOG من مصادر JSON بواسطة `.python/generate_markdown.py`, كما تتم كتابة أحدث سجل تغييرات مترجم إلى دليل `assets/doc` في ملف APK.

******

### الروابط

******

- مشروع AutoJs6: https://github.com/SuperMonster003/AutoJs6
- موقع Ace: https://ace.c9.io
- إشعارات الجهات الخارجية: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/THIRD_PARTY_NOTICES.md
- ترخيص المشروع: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/docs/16kb.md)
