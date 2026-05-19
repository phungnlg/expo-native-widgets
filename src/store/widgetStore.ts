import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface WidgetData {
  verse: string;
  reference: string;
  streak: number;
}

const KEY = 'widget/v1';
const DEFAULTS: WidgetData = {
  verse: 'Be still, and know that I am God.',
  reference: 'Psalm 46:10',
  streak: 0,
};

interface State {
  widget: WidgetData;
  hydrate: () => Promise<void>;
  set: (w: WidgetData) => Promise<void>;
}

export const useWidgetStore = create<State>((set) => ({
  widget: DEFAULTS,
  hydrate: async () => {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) set({ widget: JSON.parse(raw) });
  },
  set: async (w) => {
    set({ widget: w });
    await AsyncStorage.setItem(KEY, JSON.stringify(w));
  },
}));
