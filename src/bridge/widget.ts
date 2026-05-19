import { NativeModules, Platform } from 'react-native';
import type { WidgetData } from '@/src/store/widgetStore';

type WidgetBridge = {
  setData: (verse: string, reference: string, streak: number) => Promise<boolean>;
  reload: () => Promise<boolean>;
};

const Bridge: WidgetBridge | undefined = NativeModules.PrayerWidgetBridge;

export async function syncToWidget(data: WidgetData): Promise<boolean> {
  if (!Bridge) {
    if (__DEV__) console.warn(`[widget] native module missing on ${Platform.OS} - run prebuild`);
    return false;
  }
  await Bridge.setData(data.verse, data.reference, data.streak);
  await Bridge.reload();
  return true;
}
