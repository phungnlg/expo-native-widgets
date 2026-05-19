# expo-native-widgets

Home Screen + Lock Screen widgets for iOS and home screen widgets for Android, driven from an Expo app. Pattern: shared data store + native widget extension, configured by an Expo config plugin so the widgets survive `npx expo prebuild`.

## What ships

- **iOS WidgetKit extension** with three families: `accessoryRectangular` (Lock Screen), `systemSmall`, `systemMedium`. Reads a Verse of the Day + streak count from an App Group `UserDefaults`.
- **Android Glance / RemoteViews AppWidgetProvider** with a small (2x2) widget. Reads from `SharedPreferences` written by the RN host.
- **Expo Router app** with one tab to edit the content the widget shows: verse text, reference, streak count.
- **Bridge module (TypeScript wrapper)** that calls a tiny native module on each platform to write to the shared data store and request widget reloads.

## Config plugins

`plugins/with-ios-widget.js` injects the Widget Extension target, App Group entitlement, and Swift source files at `ios/PrayerWidget/`. `plugins/with-android-widget.js` injects `AndroidManifest.xml` receiver + `res/xml/widget_info.xml` + Kotlin provider at `android/app/src/main/java/.../Widget.kt`.

## Native sources tracked in `widget-sources/`

- `widget-sources/ios/PrayerWidget.swift` - SwiftUI widget views + TimelineProvider
- `widget-sources/ios/PrayerWidgetBundle.swift` - WidgetBundle entry
- `widget-sources/android/PrayerWidgetProvider.kt` - Glance AppWidgetProvider
- `widget-sources/android/widget_info.xml` - widget metadata

The config plugins copy these into the right native folders during prebuild.

## Keywords

React Native, Expo, TypeScript, iOS, Android, Cross-platform, Expo Router, Native Widget, Home Screen Widget, Lock Screen Widget, WidgetKit, SwiftUI Widget, TimelineProvider, App Group, UserDefaults, Glance, AppWidgetProvider, RemoteViews, SharedPreferences, Config Plugin, Expo Config Plugin, Prebuild, Native Module, Christian, Prayer, Verse of the Day, Streak, Daily Anchor, Zustand, AsyncStorage, Mobile
