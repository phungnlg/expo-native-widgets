const { withDangerousMod, withEntitlementsPlist } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

const WIDGET_NAME = 'PrayerWidget';
const APP_GROUP = 'group.com.phungnlg.nativewidgets';

function withWidgetSources(config) {
  return withDangerousMod(config, [
    'ios',
    async (cfg) => {
      const src = path.join(cfg.modRequest.projectRoot, 'widget-sources/ios');
      const dest = path.join(cfg.modRequest.platformProjectRoot, WIDGET_NAME);
      if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
      for (const f of fs.readdirSync(src)) {
        fs.copyFileSync(path.join(src, f), path.join(dest, f));
      }
      // NOTE: Adding the WidgetKit extension target itself requires xcodeproj edits.
      // For a production build, use a tool like @bacons/xcode or eas build hooks.
      // Sources are placed so devs can add the target in Xcode once.
      return cfg;
    },
  ]);
}

function withAppGroup(config) {
  return withEntitlementsPlist(config, (cfg) => {
    cfg.modResults['com.apple.security.application-groups'] = [APP_GROUP];
    return cfg;
  });
}

module.exports = function (config) {
  config = withAppGroup(config);
  config = withWidgetSources(config);
  return config;
};
