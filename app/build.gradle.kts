import com.android.build.api.variant.FilterConfiguration
import org.autojs.build.GenerateAutoJs6LspDeclarationsTask
import org.gradle.api.provider.Property
import org.gradle.api.tasks.Exec
import java.util.Properties

plugins {
    id("io.github.supermonster003.autojs6-native-alignment")
    id("org.autojs.build.utils")
    id("org.autojs.build.versions")
    id("org.autojs.build.signs")
    id("org.autojs.build.jvm-convention")
    id("com.android.application")
}

val globalApplicationId = "io.github.supermonster003.autojs6.plugin.ace.editor"

var isSignsValid = false

// Ace distribution root inside the APK assets (Roadmap-Ace-1.44.0.md A1-3).
val aceBuildsAssetRoot = "editor/ace-builds-1.44.0"

val autoJs6LspDeclarationsDirectory = layout.projectDirectory.dir(
    "src/main/assets/$aceBuildsAssetRoot/autojs6/types",
)
val autoJs6TypeScriptDirectory = layout.projectDirectory.dir(
    "src/main/assets/$aceBuildsAssetRoot/autojs6/typescript",
)
val autoJs6EditorAssetsDirectory = layout.projectDirectory.dir(
    "src/main/assets/$aceBuildsAssetRoot/autojs6",
)
val autoJs6LanguageIndicesDirectory = autoJs6EditorAssetsDirectory.dir("indices")
val autoJs6PythonWorkerDirectory = autoJs6EditorAssetsDirectory.dir("python")
val autoJs6LuaRuntimeDirectory = layout.projectDirectory.dir("src/main/assets/luals")
val autoJs6LuaJniDirectory = layout.projectDirectory.dir("src/main/jniLibs")
val autoJs6JavaRuntimeDirectory = layout.projectDirectory.dir("src/main/assets/java/ecj")
val aceDistributionAssetsDirectory = layout.projectDirectory.dir(
    "src/main/assets/$aceBuildsAssetRoot/src-min-noconflict",
)
val autoJs6NodeExecutable = providers.gradleProperty("autojs6.nodeExecutable").orElse("node")
val autoJs6LanguageIndexGenerator = rootProject.layout.projectDirectory.file(
    "tools/ace-lsp/generate-language-indices.mjs",
)
val generateAutoJs6LanguageIndices = tasks.register<Exec>("generateAutoJs6LanguageIndices") {
    group = "build"
    description = "Regenerates deterministic Python, Lua, Java, and Kotlin static completion indices."
    inputs.file(autoJs6LanguageIndexGenerator)
    outputs.dir(autoJs6LanguageIndicesDirectory)
    workingDir(rootProject.layout.projectDirectory)
    executable(autoJs6NodeExecutable.get())
    args(
        autoJs6LanguageIndexGenerator.asFile.absolutePath,
        "--out-dir",
        autoJs6LanguageIndicesDirectory.asFile.absolutePath,
    )
}
val verifyAutoJs6LanguageIndices = tasks.register<Exec>("verifyAutoJs6LanguageIndices") {
    group = "verification"
    description = "Checks that committed multi-language static completion indices are current."
    inputs.file(autoJs6LanguageIndexGenerator)
    inputs.dir(autoJs6LanguageIndicesDirectory)
    workingDir(rootProject.layout.projectDirectory)
    executable(autoJs6NodeExecutable.get())
    args(
        autoJs6LanguageIndexGenerator.asFile.absolutePath,
        "--out-dir",
        autoJs6LanguageIndicesDirectory.asFile.absolutePath,
        "--check",
    )
}
val verifyAutoJs6AceAssets = tasks.register<Exec>("verifyAutoJs6AceAssets") {
    group = "verification"
    description = "Checks the bundled Ace distribution against tools/ace-lsp/ace-builds-lock.json."
    val lockScript = rootProject.layout.projectDirectory.file("tools/ace-lsp/ace-builds-lock.mjs")
    inputs.file(lockScript)
    inputs.file(rootProject.layout.projectDirectory.file("tools/ace-lsp/ace-builds-lock.json"))
    inputs.dir(aceDistributionAssetsDirectory)
    workingDir(rootProject.layout.projectDirectory)
    executable(autoJs6NodeExecutable.get())
    args(lockScript.asFile.absolutePath, "--check")
}
val verifyAutoJs6AceMobileOverlay = tasks.register<Exec>("verifyAutoJs6AceMobileOverlay") {
    group = "verification"
    description = "Replays the recorded touch scenarios against the mobile overlay and the Ace 1.4.12 Auto.js build."
    val verifier = rootProject.layout.projectDirectory.file("tools/ace-mobile/verify-overlay.mjs")
    inputs.file(verifier)
    inputs.dir(rootProject.layout.projectDirectory.dir("tools/ace-mobile"))
    inputs.dir(autoJs6EditorAssetsDirectory.dir("mobile"))
    workingDir(rootProject.layout.projectDirectory)
    executable(autoJs6NodeExecutable.get())
    args(verifier.asFile.absolutePath)
}
val verifyAutoJs6AceBridge = tasks.register<Exec>("verifyAutoJs6AceBridge") {
    group = "verification"
    description = "Runs the editor page with Ace 1.44.0, the mobile overlay and the bridge in a pinned jsdom (npm ci into build/)."
    val verifier = rootProject.layout.projectDirectory.file("tools/ace-lsp/verify-ace-bridge.mjs")
    inputs.file(verifier)
    inputs.dir(rootProject.layout.projectDirectory.dir("tools/ace-lsp/ace-bridge-test"))
    inputs.dir(autoJs6EditorAssetsDirectory)
    workingDir(rootProject.layout.projectDirectory)
    executable(autoJs6NodeExecutable.get())
    args(verifier.asFile.absolutePath)
}
val typecheckAutoJs6AceBridge = tasks.register<Exec>("typecheckAutoJs6AceBridge") {
    group = "verification"
    description = "Type checks the bridge and mobile overlay scripts against the ace.d.ts of ace-builds 1.44.0 (pinned TypeScript)."
    val checker = rootProject.layout.projectDirectory.file("tools/ace-lsp/typecheck-ace-bridge.mjs")
    inputs.file(checker)
    inputs.dir(rootProject.layout.projectDirectory.dir("tools/ace-lsp/ace-bridge-typecheck"))
    inputs.dir(autoJs6EditorAssetsDirectory)
    workingDir(rootProject.layout.projectDirectory)
    executable(autoJs6NodeExecutable.get())
    args(checker.asFile.absolutePath)
}
val verifyAutoJs6KotlinP2Plus = tasks.register<Exec>("verifyAutoJs6KotlinP2Plus") {
    group = "verification"
    description = "Verifies Kotlin P2+ type heuristics, safe calls, instance APIs, and Java/Android index reuse."
    dependsOn(verifyAutoJs6LanguageIndices)
    val verifier = rootProject.layout.projectDirectory.file(
        "tools/ace-lsp/verify-kotlin-p2plus.mjs",
    )
    val completer = autoJs6EditorAssetsDirectory.file("autojs6_completer.js")
    val localSymbols = autoJs6EditorAssetsDirectory.file("autojs6_local_symbols.js")
    val kotlinIndex = autoJs6LanguageIndicesDirectory.file("kotlin.js")
    val javaIndex = autoJs6LanguageIndicesDirectory.file("java.js")
    inputs.files(verifier, completer, localSymbols, kotlinIndex, javaIndex)
    workingDir(rootProject.layout.projectDirectory)
    executable(autoJs6NodeExecutable.get())
    args(
        verifier.asFile.absolutePath,
        "--completer",
        completer.asFile.absolutePath,
        "--local-symbols",
        localSymbols.asFile.absolutePath,
        "--kotlin-index",
        kotlinIndex.asFile.absolutePath,
        "--java-index",
        javaIndex.asFile.absolutePath,
    )
}
val autoJs6PythonWorkerBuilder = rootProject.layout.projectDirectory.file(
    "tools/ace-lsp/build-python-worker.mjs",
)
val generateAutoJs6PythonWorker = tasks.register<Exec>("generateAutoJs6PythonWorker") {
    group = "build"
    description = "Regenerates the pinned Pyright 1.1.413 Python 3.12 WebWorker bundle."
    inputs.files(
        autoJs6PythonWorkerBuilder,
        rootProject.fileTree("tools/ace-lsp/python-worker"),
    )
    outputs.dir(autoJs6PythonWorkerDirectory)
    workingDir(rootProject.layout.projectDirectory)
    executable(autoJs6NodeExecutable.get())
    args(
        autoJs6PythonWorkerBuilder.asFile.absolutePath,
        "--out-dir",
        autoJs6PythonWorkerDirectory.asFile.absolutePath,
    )
    providers.gradleProperty("autojs6.pyrightDir").orNull?.let { pyrightDir ->
        args("--pyright-dir", pyrightDir)
    }
}
val verifyAutoJs6PythonWorker = tasks.register<Exec>("verifyAutoJs6PythonWorker") {
    group = "verification"
    description = "Verifies the pinned Python Worker, semantic feature gate, size, latency, and release lifecycle."
    val verifier = rootProject.layout.projectDirectory.file(
        "tools/ace-lsp/verify-python-worker.mjs",
    )
    inputs.files(
        verifier,
        autoJs6PythonWorkerDirectory.file("autojs6-python-worker.js"),
        autoJs6PythonWorkerDirectory.file("manifest.json"),
        autoJs6PythonWorkerDirectory.file("THIRD_PARTY_LICENSES.txt"),
        autoJs6EditorAssetsDirectory.file("autojs6_python_provider.js"),
        rootProject.fileTree("tools/ace-lsp/python-worker/autojs6-stubs"),
    )
    workingDir(rootProject.layout.projectDirectory)
    executable(autoJs6NodeExecutable.get())
    args(
        verifier.asFile.absolutePath,
        "--asset-dir",
        autoJs6PythonWorkerDirectory.asFile.absolutePath,
    )
}
val verifyAutoJs6LuaLanguageServer = tasks.register<Exec>("verifyAutoJs6LuaLanguageServer") {
    group = "verification"
    description =
        "Verifies pinned LuaLS assets, Android ELF ABIs, protocol wiring, fallback, and restart lifecycle."
    val verifier = rootProject.layout.projectDirectory.file(
        "tools/ace-lsp/verify-luals-runtime.mjs",
    )
    val manifestGenerator = rootProject.layout.projectDirectory.file(
        "tools/ace-lsp/generate-luals-manifest.mjs",
    )
    val buildLock = rootProject.layout.projectDirectory.file(
        "tools/ace-lsp/luals-build-lock.json",
    )
    val luaProvider = autoJs6EditorAssetsDirectory.file("autojs6_lua_provider.js")
    val lspCore = autoJs6EditorAssetsDirectory.file("autojs6_lsp_core.js")
    val lspTransports = autoJs6EditorAssetsDirectory.file("autojs6_lsp_transports.js")
    val client = autoJs6EditorAssetsDirectory.file("autojs6_lsp_client.js")
    val bridge = autoJs6EditorAssetsDirectory.file("autojs6_ace_bridge.js")
    val editorHtml = layout.projectDirectory.file(
        "src/main/assets/$aceBuildsAssetRoot/autojs6_editor.html",
    )
    inputs.files(
        verifier,
        manifestGenerator,
        buildLock,
        luaProvider,
        lspCore,
        lspTransports,
        client,
        bridge,
        editorHtml,
    )
    inputs.dir(autoJs6LuaRuntimeDirectory)
    inputs.dir(autoJs6LuaJniDirectory)
    workingDir(rootProject.layout.projectDirectory)
    executable(autoJs6NodeExecutable.get())
    args(
        verifier.asFile.absolutePath,
        "--asset-root",
        autoJs6LuaRuntimeDirectory.asFile.absolutePath,
        "--jni-root",
        autoJs6LuaJniDirectory.asFile.absolutePath,
        "--lock",
        buildLock.asFile.absolutePath,
        "--manifest-generator",
        manifestGenerator.asFile.absolutePath,
        "--provider",
        luaProvider.asFile.absolutePath,
        "--lsp-core",
        lspCore.asFile.absolutePath,
        "--lsp-transports",
        lspTransports.asFile.absolutePath,
        "--client",
        client.asFile.absolutePath,
        "--bridge",
        bridge.asFile.absolutePath,
        "--html",
        editorHtml.asFile.absolutePath,
    )
}
val verifyAutoJs6JavaSemanticRuntime = tasks.register<Exec>("verifyAutoJs6JavaSemanticRuntime") {
    group = "verification"
    description =
        "Verifies the pinned ECJ classpath, 8 MiB budget, Android bridge wiring, throttling, and lifecycle."
    val verifier = rootProject.layout.projectDirectory.file(
        "tools/ace-lsp/verify-ecj-runtime.mjs",
    )
    val classpathBuilder = rootProject.layout.projectDirectory.file(
        "tools/ace-lsp/build-ecj-classpath.ps1",
    )
    inputs.files(
        verifier,
        classpathBuilder,
        autoJs6JavaRuntimeDirectory.file("android-36-stubs.jar"),
        autoJs6JavaRuntimeDirectory.file("manifest.json"),
        autoJs6JavaRuntimeDirectory.file("THIRD_PARTY_LICENSES.txt"),
        layout.projectDirectory.file("src/main/assets/java/autojs6/jvm-entry-api.jar"),
        layout.projectDirectory.file("src/main/assets/java/autojs6/manifest.json"),
        rootProject.layout.projectDirectory.file("tools/ace-lsp/build-jvm-entry-api-jar.mjs"),
        autoJs6EditorAssetsDirectory.file("autojs6_java_provider.js"),
        autoJs6EditorAssetsDirectory.file("autojs6_lsp_client.js"),
        layout.projectDirectory.file("src/main/assets/$aceBuildsAssetRoot/autojs6_editor.html"),
        layout.projectDirectory.file(
            "src/main/java/io/github/supermonster003/autojs6/plugin/ace/editor/core/AceBridge.kt",
        ),
        layout.projectDirectory.file(
            "src/main/java/io/github/supermonster003/autojs6/plugin/ace/editor/core/AceCodeEditor.kt",
        ),
        layout.projectDirectory.file(
            "src/main/java/io/github/supermonster003/autojs6/plugin/ace/editor/core/lsp/AceJavaSemanticRuntime.kt",
        ),
        layout.projectDirectory.file(
            "src/main/java/io/github/supermonster003/autojs6/plugin/ace/editor/core/lsp/AceJavaClasspathRuntime.kt",
        ),
        layout.projectDirectory.file("src/main/java/javax/lang/model/SourceVersion.java"),
        layout.projectDirectory.file("proguard-rules.pro"),
    )
    workingDir(rootProject.layout.projectDirectory)
    executable(autoJs6NodeExecutable.get())
    args(
        verifier.asFile.absolutePath,
        "--repo-root",
        rootProject.layout.projectDirectory.asFile.absolutePath,
    )
}
val generateAutoJs6LspDeclarations = tasks.register<GenerateAutoJs6LspDeclarationsTask>(
    "generateAutoJs6LspDeclarations",
) {
    group = "build"
    description = "Generates grouped AutoJs6 declarations and a manifest for the ACE LSP."
    declarationsDirectory.set(autoJs6LspDeclarationsDirectory)
    declarationFiles.from(
        fileTree(autoJs6LspDeclarationsDirectory) {
            include("**/*.d.ts")
            exclude("generated/**")
        },
    )
    packageMetadataFile.set(autoJs6LspDeclarationsDirectory.file("autojs6/package.json"))
    generatorScript.set(
        rootProject.layout.projectDirectory.file("tools/ace-lsp/generate-declarations.mjs"),
    )
    inputs.file(rootProject.layout.projectDirectory.file("tools/ace-lsp/generate-core-bridges.mjs"))
    typescriptRuntime.set(autoJs6TypeScriptDirectory.file("typescript.js"))
    typescriptLibraryFiles.from(
        fileTree(autoJs6TypeScriptDirectory) {
            include("lib*.d.ts")
        },
    )
    nodeExecutable.convention(autoJs6NodeExecutable)
    outputDirectory.set(layout.buildDirectory.dir("generated/aceLspAssets"))
}

tasks.register("generateAutoJs6EditorAssets") {
    group = "build"
    description = "Alias for generateAutoJs6LspDeclarations."
    dependsOn(generateAutoJs6LspDeclarations)
}

val verifyAutoJs6LspRuntime = tasks.register<Exec>("verifyAutoJs6LspRuntime") {
    group = "verification"
    description = "Verifies execution-profile diagnostics, declaration groups, and old-WebView fallback."
    dependsOn(generateAutoJs6LspDeclarations, verifyAutoJs6LanguageIndices, "verifyAutoJs6ApiCoverage", "verifyRuntimeApiCoverage")

    val verifier = rootProject.layout.projectDirectory.file("tools/ace-lsp/verify-runtime.mjs")
    val runtime = autoJs6TypeScriptDirectory.file("typescript.js")
    val service = autoJs6EditorAssetsDirectory.file("autojs6_ts_language_service.js")
    val semanticProvider = autoJs6EditorAssetsDirectory.file("autojs6_semantic_provider.js")
    val pythonProvider = autoJs6EditorAssetsDirectory.file("autojs6_python_provider.js")
    val luaProvider = autoJs6EditorAssetsDirectory.file("autojs6_lua_provider.js")
    val lspCore = autoJs6EditorAssetsDirectory.file("autojs6_lsp_core.js")
    val lspTransports = autoJs6EditorAssetsDirectory.file("autojs6_lsp_transports.js")
    val client = autoJs6EditorAssetsDirectory.file("autojs6_lsp_client.js")
    val completer = autoJs6EditorAssetsDirectory.file("autojs6_completer.js")
    val localSymbols = autoJs6EditorAssetsDirectory.file("autojs6_local_symbols.js")
    val settings = layout.projectDirectory.file(
        "src/main/java/io/github/supermonster003/autojs6/plugin/ace/editor/core/AceEditorLspPreferences.kt",
    )
    val languageSnippets = listOf("python", "lua", "java", "kotlin").map { language ->
        aceDistributionAssetsDirectory.file("snippets/$language.js")
    }
    val compatibility = autoJs6LspDeclarationsDirectory.file("lib.autojs6.extra.d.ts")
    fun generatedDeclaration(groupId: String) = generateAutoJs6LspDeclarations.flatMap { task ->
        task.outputDirectory.file(
            "$aceBuildsAssetRoot/autojs6/types/generated/lib.autojs6.$groupId.d.ts",
        )
    }
    val generatedCore = generatedDeclaration("core")
    val generatedAndroid = generatedDeclaration("android")
    val generatedLibraries = generatedDeclaration("libraries")
    val generatedResources = generatedDeclaration("resources")
    val generatedMainApp = generatedDeclaration("main-app")
    inputs.files(
        verifier,
        runtime,
        service,
        semanticProvider,
        pythonProvider,
        luaProvider,
        lspCore,
        lspTransports,
        client,
        completer,
        localSymbols,
        settings,
        autoJs6LanguageIndicesDirectory,
        languageSnippets,
        compatibility,
        generatedCore,
        generatedAndroid,
        generatedLibraries,
        generatedResources,
        generatedMainApp,
    )

    workingDir(rootProject.layout.projectDirectory)
    doFirst {
        executable(autoJs6NodeExecutable.get())
        args(
            verifier.asFile.absolutePath,
            "--runtime",
            runtime.asFile.absolutePath,
            "--service",
            service.asFile.absolutePath,
            "--semantic-provider",
            semanticProvider.asFile.absolutePath,
            "--python-provider",
            pythonProvider.asFile.absolutePath,
            "--lua-provider",
            luaProvider.asFile.absolutePath,
            "--lsp-core",
            lspCore.asFile.absolutePath,
            "--lsp-transports",
            lspTransports.asFile.absolutePath,
            "--client",
            client.asFile.absolutePath,
            "--completer",
            completer.asFile.absolutePath,
            "--local-symbols",
            localSymbols.asFile.absolutePath,
            "--language-indices",
            autoJs6LanguageIndicesDirectory.asFile.absolutePath,
            "--ace-assets",
            aceDistributionAssetsDirectory.asFile.absolutePath,
            "--core",
            generatedCore.get().asFile.absolutePath,
            "--android",
            generatedAndroid.get().asFile.absolutePath,
            "--libraries",
            generatedLibraries.get().asFile.absolutePath,
            "--resources",
            generatedResources.get().asFile.absolutePath,
            "--main-app",
            generatedMainApp.get().asFile.absolutePath,
            "--compatibility",
            compatibility.asFile.absolutePath,
            "--settings",
            settings.asFile.absolutePath,
        )
    }
}

tasks.register<Exec>("verifyRuntimeApiCoverage") {
    group = "verification"
    description = "Checks isolated Node and Bun module completion and rejects Rhino API leakage."
    dependsOn(generateAutoJs6LspDeclarations)
    workingDir(rootProject.projectDir)
    executable(autoJs6NodeExecutable.get())
    args("tools/ace-lsp/verify-runtime-api-coverage.mjs")
}

val verifyAutoJs6ApiCoverage = tasks.register<Exec>("verifyAutoJs6ApiCoverage") {
    group = "verification"
    description = "Verifies default API return chains, static aliases and conditional JSOX completion."
    dependsOn(generateAutoJs6LspDeclarations)
    workingDir(rootProject.layout.projectDirectory)
    executable(autoJs6NodeExecutable.get())
    args("tools/ace-lsp/verify-api-coverage.mjs")
    inputs.file(rootProject.layout.projectDirectory.file("tools/ace-lsp/verify-api-coverage.mjs"))
    inputs.dir(autoJs6EditorAssetsDirectory)
    inputs.dir(generateAutoJs6LspDeclarations.flatMap { it.outputDirectory })
}

// An APK carries the working copy's bytes. A Windows checkout with core.autocrlf=true once rewrote 227 text assets to
// CRLF for a 2.0.0 release build, and the bundled font catalog's SHA-256 is compared with the signed remote catalog.
// .gitattributes now checks these files out as LF; this task keeps a release build from packaging CRLF anyway.
val verifyAutoJs6TextAssetLineEndings = tasks.register("verifyAutoJs6TextAssetLineEndings") {
    group = "verification"
    description = "Checks that packaged text assets and raw resources use LF line endings."
    dependsOn(generateAutoJs6LspDeclarations)
    val sourceAssets = layout.projectDirectory.dir("src/main/assets").asFile
    // raw-<locale> holds the generated plugin-center instructions (.python/generate_markdown.py).
    val rawResources = layout.projectDirectory.dir("src/main/res").asFile
        .listFiles { file -> file.isDirectory && (file.name == "raw" || file.name.startsWith("raw-")) }
        .orEmpty().sortedBy(File::getName)
    val generatedAssets = generateAutoJs6LspDeclarations.flatMap { task -> task.outputDirectory }
    inputs.files(sourceAssets, rawResources, generatedAssets)
        .withPropertyName("packagedFiles")
        .withPathSensitivity(PathSensitivity.RELATIVE)
    val repositoryRoot = rootProject.layout.projectDirectory.asFile
    val report = layout.buildDirectory.file("reports/text-asset-line-endings.txt")
    outputs.file(report)
    doLast {
        // Returns whether a text file contains CRLF, or null for a file that Git's text=auto keeps as binary
        // (convert.c, gather_stats and convert_is_binary: a NUL, a lone CR, or more than one non-printable byte per
        // 128 printable ones; BS, HT, FF and ESC count as printable).
        fun ByteArray.textCrLf(): Boolean? {
            var crlf = 0
            var printable = 0
            var nonPrintable = 0
            var index = 0
            while (index < size) {
                val byte = this[index].toInt() and 0xFF
                when {
                    byte == 0x0D -> if (index + 1 < size && this[index + 1].toInt() == 0x0A) {
                        crlf++
                        index++
                    } else {
                        return null
                    }
                    byte == 0x0A -> Unit
                    byte == 0x00 -> return null
                    byte == 0x7F || byte < 0x20 && byte != 0x08 && byte != 0x09 && byte != 0x0C && byte != 0x1B ->
                        nonPrintable++
                    else -> printable++
                }
                index++
            }
            if (isNotEmpty() && last().toInt() == 0x1A) nonPrintable--
            return if ((printable shr 7) < nonPrintable) null else crlf > 0
        }
        // LuaLS keeps its exact upstream bytes, including one CRLF script; luals/manifest.json pins every file.
        val pinnedBytes = sourceAssets.resolve("luals")
        var textFileCount = 0
        val crlfFiles = (listOf(sourceAssets) + rawResources + generatedAssets.get().asFile)
            .filter(File::isDirectory)
            .flatMap { root -> root.walkTopDown().onEnter { it != pinnedBytes }.filter(File::isFile).toList() }
            .filter { file ->
                val crlf = file.readBytes().textCrLf() ?: return@filter false
                textFileCount++
                crlf
            }
            .map { it.relativeTo(repositoryRoot).invariantSeparatorsPath }
            .sorted()
        check(crlfFiles.isEmpty()) {
            "${crlfFiles.size} packaged text files contain CRLF. In an existing checkout, Git keeps CRLF files " +
                "it wrote before .gitattributes pinned LF: delete the listed files and run " +
                "\"git checkout -- <path>...\" from the repository root (this drops local edits).\n" +
                crlfFiles.joinToString("\n")
        }
        report.get().asFile.apply { parentFile.mkdirs() }.writeText("$textFileCount text files use LF line endings\n")
    }
}

// Several JVM tests read the bridge scripts and the Ace distribution from src/main/assets at run time; declare them
// so that editing an asset reruns the tests instead of reporting them up to date.
tasks.withType<Test>().configureEach {
    inputs.dir(layout.projectDirectory.dir("src/main/assets/$aceBuildsAssetRoot"))
        .withPropertyName("aceEditorAssets")
        .withPathSensitivity(PathSensitivity.RELATIVE)
    inputs.file(rootProject.layout.projectDirectory.file("tools/ace-lsp/ace-builds-lock.json"))
        .withPropertyName("aceBuildsLock")
        .withPathSensitivity(PathSensitivity.RELATIVE)
}

tasks.named("check") {
    dependsOn(
        verifyAutoJs6AceAssets,
        verifyAutoJs6AceMobileOverlay,
        verifyAutoJs6AceBridge,
        typecheckAutoJs6AceBridge,
        verifyAutoJs6LspRuntime,
        verifyAutoJs6PythonWorker,
        verifyAutoJs6LuaLanguageServer,
        verifyAutoJs6JavaSemanticRuntime,
        verifyAutoJs6KotlinP2Plus,
        verifyAutoJs6TextAssetLineEndings,
    )
}

// Release packaging stops before it merges a CRLF text asset into an APK.
tasks.matching { it.name == "mergeReleaseAssets" }.configureEach { dependsOn(verifyAutoJs6TextAssetLineEndings) }

android {
    namespace = globalApplicationId
    compileSdk = versions.sdkVersionCompile

    defaultConfig {
        applicationId = globalApplicationId
        minSdk = versions.sdkVersionMin
        targetSdk = versions.sdkVersionTarget
        versionCode = versions.appVersionCode
        versionName = versions.appVersionName
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"

        buildConfigField("String", "VERSION_DATE", "\"${utils.getDateString("MMM d, yyyy", "GMT+08:00")}\"")
        buildConfigField("String", "PLUGIN_ID", "\"ace-editor\"")
        buildConfigField("String", "PLUGIN_ENGINE", "\"editor\"")
        buildConfigField("String", "PLUGIN_VARIANT", "\"ace\"")
    }

    lint {
        abortOnError = true
    }

    signingConfigs {
        val props = Properties().also { properties ->
            File("${project.rootDir}/sign.properties").takeIf { it.exists() }?.let { file ->
                file.inputStream().use { properties.load(it) }
                isSignsValid = properties.isNotEmpty()
            }
        }
        if (isSignsValid) {
            create("release") {
                storeFile = props["storeFile"]?.let { file(it as String) }
                keyPassword = props["keyPassword"] as String
                keyAlias = props["keyAlias"] as String
                storePassword = props["storePassword"] as String
            }
        }
    }

    buildTypes {
        val releaseSigningConfig = takeIf { isSignsValid }?.let {
            signingConfigs.getByName("release")
        }
        debug {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro",
            )
            releaseSigningConfig?.let { signingConfig = it }
        }
        release {
            isMinifyEnabled = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro",
            )
            releaseSigningConfig?.let { signingConfig = it }
        }
    }

    buildFeatures {
        aidl = true
        buildConfig = true
    }

    packaging {
        jniLibs {
            // LuaLS is launched directly from ApplicationInfo.nativeLibraryDir.
            // Legacy packaging keeps the selected ABI's ELF extracted and executable. Preserve
            // the pinned bytes too: the runtime validates this file against the build lock before
            // executing it, so AGP's normal debug-symbol stripping must not rewrite the ELF.
            useLegacyPackaging = true
            keepDebugSymbols += "**/libautojs6_luals.so"
            keepDebugSymbols += "**/libautojs6_luals_install_compat.so"
        }
        resources {
            pickFirsts += listOf(
                "META-INF/DEPENDENCIES",
                "META-INF/LICENSE",
                "META-INF/LICENSE.*",
                "META-INF/NOTICE",
                "META-INF/NOTICE.*",
                "META-INF/*.kotlin_module",
            )
        }
    }

    splits {
        abi {
            isEnable = true
            reset()
            include("arm64-v8a", "armeabi-v7a", "x86_64", "x86")
            isUniversalApk = true
        }
    }

    bundle {
        language.enableSplit = false
        density.enableSplit = false
        abi.enableSplit = false
    }
}

androidComponents {
    onVariants { variant ->
        variant.sources.assets?.addGeneratedSourceDirectory(
            generateAutoJs6LspDeclarations,
            GenerateAutoJs6LspDeclarationsTask::outputDirectory,
        )
        variant.outputs.forEach { output ->
            val architecture = output.filters.find {
                it.filterType == FilterConfiguration.FilterType.ABI
            }?.identifier ?: "universal"
            val outputFileNameProperty = output.javaClass.methods.firstOrNull {
                it.name == "getOutputFileName" && it.parameterTypes.isEmpty()
            }?.invoke(output) as? Property<*>

            @Suppress("UNCHECKED_CAST")
            (outputFileNameProperty as? Property<String>)?.set(
                output.versionName.map { versionName ->
                    "${rootProject.name}-v$versionName-$architecture.apk".lowercase()
                },
            )
        }
    }
}

dependencies {
    implementation(files("$rootDir/libs/common-plugin-api.aar"))
    // Editor API supplied by the host at run time (compileOnly): the release AAR of AutoJs6
    // `:plugin-api:editor-api:assembleRelease` at d1a141ab0 (editor contract 7 with the optional gutter long press
    // callback of 3-Probe Debugger P8.6), 78407 bytes, SHA-256 85c8c38d375e3452b01266f1a9fef659e2c0f3e7b32ef918cb5c7ffa3f5d3bd3.
    // zh-CN: 编辑器 API 由宿主在运行时提供 (compileOnly): AutoJs6 `d1a141ab0` 的 `:plugin-api:editor-api:assembleRelease` 产出的
    // release AAR (编辑器契约 7, 含 3-Probe Debugger P8.6 的可选行号长按回调), 78407 字节, SHA-256 见上.
    compileOnly(files("$rootDir/libs/editor-api.aar"))
    testImplementation(files("$rootDir/libs/editor-api.aar"))
    // Shared download kit of the official plugins (AutoJs6 plugin-center roadmap phase 2, D22 / D26 / T31): the release AAR
    // of AutoJs6 `:plugin-api:download-kit:assembleRelease` at b38fb2c46 (the last commit of plugin-api/download-kit),
    // 172207 bytes, SHA-256 31d4cdd169c6d05f08066716e95307576ca4976525257dbe023802cbc5e81364. It carries no transitive
    // dependencies: kotlinx-coroutines-core is declared below, org.json comes from the platform (a real one for JVM tests).
    // zh-CN: 官方插件共用下载库 (AutoJs6 plugin-center 路线图第二期, D22 / D26 / T31): AutoJs6 `b38fb2c46` (plugin-api/download-kit 的最近提交) 的
    // `:plugin-api:download-kit:assembleRelease` 产出的 release AAR, 172207 字节, SHA-256 见上. 不带传递依赖: 下方声明 kotlinx-coroutines-core,
    // org.json 由平台提供 (JVM 测试用真实实现).
    implementation(files("$rootDir/libs/download-kit.aar"))
    implementation(libs.kotlinx.coroutines.core)

    implementation("org.jetbrains.kotlin:kotlin-stdlib:2.2.21")
    implementation("org.jetbrains.kotlin:kotlin-parcelize-runtime:2.2.21")
    implementation(libs.annotation)
    implementation(libs.core.ktx)
    implementation(libs.ecj)
    implementation(libs.gson)
    implementation(libs.okhttp)
    implementation(libs.webkit)

    testImplementation(libs.junit)
    testImplementation(libs.org.json)
    androidTestImplementation(libs.test.espresso.core)
    androidTestImplementation(libs.test.ext.junit)
    androidTestImplementation(libs.test.runner)
    androidTestImplementation(files("$rootDir/libs/editor-api.aar"))
}

tasks {
    withType(JavaCompile::class.java) {
        options.encoding = "UTF-8"
    }

    withType(Test::class.java).configureEach {
        // AceLuaLanguageServerRuntimeTest compares the checked-out LuaLS assets with their
        // manifest byte for byte, so asset or line-ending changes must rerun the unit tests.
        inputs.dir(autoJs6LuaRuntimeDirectory)
            .withPropertyName("autoJs6LuaRuntimeAssets")
            .withPathSensitivity(PathSensitivity.RELATIVE)
    }

    register<Copy>("appendDigestToReleasedFiles") {
        group = "distribution"
        dependsOn("assembleRelease", "verifySignedReleaseArtifacts")
        val source = layout.buildDirectory.dir("outputs/apk/release")
        val destination = rootProject.layout.projectDirectory.dir("releases")
        from(source) {
            include("*.apk")
            eachFile { name = "${name.removeSuffix(".apk")}-${utils.digestCRC32(file)}.apk" }
        }
        into(destination)
        includeEmptyDirs = false
        duplicatesStrategy = DuplicatesStrategy.FAIL
    }
}


// Fail before collection when credentials, keystore or the actual APK set are incomplete.
val verifySignedReleaseArtifacts = tasks.register("verifySignedReleaseArtifacts") {
    group = "verification"
    dependsOn("assembleRelease")
    doLast {
        val signing = android.buildTypes.getByName("release").signingConfig
        check(signing != null && signing.storeFile?.isFile == true &&
            !signing.storePassword.isNullOrBlank() && !signing.keyAlias.isNullOrBlank() &&
            !signing.keyPassword.isNullOrBlank()) { "Release signing configuration is missing or incomplete" }
        val directory = layout.buildDirectory.dir("outputs/apk/release").get().asFile
        val apks = directory.listFiles { file -> file.isFile && file.extension == "apk" }.orEmpty()
        check(apks.map { it.name }.toSet() == setOf("arm64-v8a", "armeabi-v7a", "x86_64", "x86", "universal").map { "${rootProject.name}-v${versions.appVersionName}-$it.apk" }.toSet()) {
            "Unexpected release APK set: ${apks.map { it.name }.sorted()}"
        }
        val buildTools = androidComponents.sdkComponents.sdkDirectory.get().asFile
            .resolve("build-tools/${android.buildToolsVersion}")
        val signerJar = buildTools.resolve("lib/apksigner.jar")
        check(signerJar.isFile) { "Android SDK apksigner is unavailable" }
        apks.forEach { apk ->
        val result = providers.exec {
            commandLine("java", "-jar", signerJar.absolutePath, "verify", apk.absolutePath)
            isIgnoreExitValue = true
        }.result.get()
        check(result.exitValue == 0) { "Release APK signature verification failed" }
        }
    }
}
tasks.named("appendDigestToReleasedFiles") { dependsOn(verifySignedReleaseArtifacts) }
tasks.matching { it.name == "prepareReleaseArtifacts" }.configureEach {
    dependsOn(verifySignedReleaseArtifacts)
}
