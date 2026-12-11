# Goalify 🎯

## Features

- **Three goal timeframes:** organize goals into short-term, medium-term, and long-term sections.
- **Create and edit goals:** add a title, timeframe, category, optional deadline, and notes or key steps.
- **Five categories:** Personal, Work, Study, Health, and Finance.
- **Deadline indicators:** see whether a goal is overdue, due today, approaching its deadline, or has a later deadline.
- **Complete goals:** move finished goals into your history.
- **Completion history:** review completed goals grouped by month, with total and current-month statistics.
- **Undo and restore:** undo the most recent completion or restore a goal from history.
- **Filter goals:** show all goals or filter by category.
- **Personalize the app:** choose Spanish or English, System/Light/Dark theme, and a preset or custom primary color.
- **Onboarding:** choose your language and appearance the first time you open the app.
- **Local persistence:** goals, history, and settings are saved on the device.
- **Backup and restore:** export your data as JSON and import a previous JSON backup.

## App Sections

- **Goals:** manage active goals, organized by timeframe.
- **History:** view completed goals and completion statistics.
- **Settings:** change language and appearance, and export or import backups.

## Android App

The Android version is a native Android application built with Kotlin. It displays the app interface in an Android WebView and loads the HTML, CSS, JavaScript, and other web assets bundled inside the APK.

The Android app includes native file selection for importing JSON backups and Android's share sheet for sharing/exporting backup data.

### Technical Details

| Item | Value |
|---|---|
| App name | Goalify |
| Application ID | `com.goalify.app` |
| Version | `1.0.0` |
| Minimum Android version | Android 7.0 (API 24) |
| Compile SDK | 34 |
| Target SDK | 34 |
| Android language | Kotlin |
| Java/Kotlin target | Java 17 |
| Android Gradle Plugin | 8.5.2 |
| Kotlin plugin | 1.9.24 |
| Gradle version used by CI | 8.7 |
| Android UI | WebView |
| Web interface | HTML, CSS, JavaScript |

## Build the APK Locally

### Requirements

- JDK 17
- Android SDK with platform/build tools for API 34
- Gradle 8.7

From the project root, run:

```bash
gradle assembleDebug
```

The debug APK is generated at:

```text
app/build/outputs/apk/debug/app-debug.apk
```

## Build the APK with GitHub Actions

This repository includes a workflow at `.github/workflows/build-apk.yml`.

The workflow runs automatically when code is pushed to the `main` or `master` branch. It can also be started manually.

1. Upload the project to a GitHub repository.
2. Open the repository's **Actions** tab.
3. Select **Compile Goalify APK**.
4. To start a build manually, click **Run workflow**.
5. Wait for the workflow to complete.
6. Open the completed workflow run and download the **Goalify-APK** artifact.

The artifact contains the debug APK (`app-debug.apk`).

## Data and Privacy

Goalify stores active goals, completed goals, and settings locally in the app on your device. The project includes JSON export and import so you can create a backup and restore it later.

Keep exported backup files somewhere safe. The project does not include an account system or cloud synchronization service.

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── build-apk.yml
├── app/
│   ├── src/main/
│   │   ├── java/com/goalify/app/
│   │   │   └── MainActivity.kt
│   │   ├── assets/www/
│   │   │   ├── index.html
│   │   │   ├── styles.css
│   │   │   ├── app.js
│   │   │   ├── manifest.json
│   │   │   └── sw.js
│   │   └── AndroidManifest.xml
│   └── build.gradle.kts
├── build.gradle.kts
└── settings.gradle.kts
```
