const { withAndroidManifest, withDangerousMod } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

function withWidgetReceiver(config) {
  return withAndroidManifest(config, (cfg) => {
    const app = cfg.modResults.manifest.application?.[0];
    if (!app) return cfg;
    app.receiver = app.receiver ?? [];
    const exists = app.receiver.some((r) => r.$['android:name']?.includes('PrayerWidgetProvider'));
    if (!exists) {
      app.receiver.push({
        $: { 'android:name': '.PrayerWidgetProvider', 'android:exported': 'false' },
        'intent-filter': [{ action: [{ $: { 'android:name': 'android.appwidget.action.APPWIDGET_UPDATE' } }] }],
        'meta-data': [{
          $: {
            'android:name': 'android.appwidget.provider',
            'android:resource': '@xml/widget_info',
          },
        }],
      });
    }
    return cfg;
  });
}

function withWidgetSources(config) {
  return withDangerousMod(config, [
    'android',
    async (cfg) => {
      const projRoot = cfg.modRequest.projectRoot;
      const platform = cfg.modRequest.platformProjectRoot;
      const pkgDir = path.join(platform, 'app/src/main/java/com/phungnlg/nativewidgets');
      const layoutDir = path.join(platform, 'app/src/main/res/layout');
      const xmlDir = path.join(platform, 'app/src/main/res/xml');
      [pkgDir, layoutDir, xmlDir].forEach((d) => fs.mkdirSync(d, { recursive: true }));
      const src = path.join(projRoot, 'widget-sources/android');
      fs.copyFileSync(path.join(src, 'PrayerWidgetProvider.kt'), path.join(pkgDir, 'PrayerWidgetProvider.kt'));
      fs.copyFileSync(path.join(src, 'PrayerWidgetBridge.kt'), path.join(pkgDir, 'PrayerWidgetBridge.kt'));
      fs.copyFileSync(path.join(src, 'widget_info.xml'), path.join(xmlDir, 'widget_info.xml'));
      fs.copyFileSync(path.join(src, 'prayer_widget.xml'), path.join(layoutDir, 'prayer_widget.xml'));
      return cfg;
    },
  ]);
}

module.exports = function (config) {
  config = withWidgetReceiver(config);
  config = withWidgetSources(config);
  return config;
};
