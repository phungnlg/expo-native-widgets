import { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useWidgetStore } from '@/src/store/widgetStore';
import { syncToWidget } from '@/src/bridge/widget';

export default function Home() {
  const widget = useWidgetStore((s) => s.widget);
  const set = useWidgetStore((s) => s.set);
  const hydrate = useWidgetStore((s) => s.hydrate);
  const [verse, setVerse] = useState(widget.verse);
  const [ref, setRef] = useState(widget.reference);
  const [streak, setStreak] = useState(String(widget.streak));

  useEffect(() => { hydrate(); }, [hydrate]);
  useEffect(() => {
    setVerse(widget.verse); setRef(widget.reference); setStreak(String(widget.streak));
  }, [widget]);

  const save = async () => {
    const next = { verse: verse.trim(), reference: ref.trim(), streak: parseInt(streak, 10) || 0 };
    await set(next);
    try {
      await syncToWidget(next);
      Alert.alert('Synced', 'Widget reload requested.');
    } catch (e: any) {
      Alert.alert('Sync error', String(e?.message ?? e));
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Verse</Text>
      <TextInput style={[styles.input, styles.area]} multiline value={verse} onChangeText={setVerse} />
      <Text style={styles.label}>Reference</Text>
      <TextInput style={styles.input} value={ref} onChangeText={setRef} placeholder="e.g. John 3:16" />
      <Text style={styles.label}>Streak (days)</Text>
      <TextInput style={styles.input} value={streak} onChangeText={setStreak} keyboardType="number-pad" />

      <Pressable style={styles.cta} onPress={save}>
        <Text style={styles.ctaText}>Save & reload widgets</Text>
      </Pressable>

      <View style={styles.preview}>
        <Text style={styles.previewTitle}>Preview (systemSmall)</Text>
        <Text style={styles.previewVerse}>{verse || '—'}</Text>
        <Text style={styles.previewRef}>{ref}</Text>
        <Text style={styles.previewStreak}>🔥 {streak} day streak</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  label: { fontSize: 12, color: '#666', marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 15 },
  area: { minHeight: 80, textAlignVertical: 'top' },
  cta: { backgroundColor: '#1f6feb', padding: 14, borderRadius: 12, marginTop: 18 },
  ctaText: { color: '#fff', textAlign: 'center', fontWeight: '700' },
  preview: { marginTop: 24, padding: 16, borderRadius: 16, backgroundColor: '#f4f6f8' },
  previewTitle: { fontSize: 11, color: '#888', textTransform: 'uppercase', marginBottom: 8 },
  previewVerse: { fontSize: 16, fontWeight: '600' },
  previewRef: { fontSize: 12, color: '#666', marginTop: 4 },
  previewStreak: { fontSize: 13, marginTop: 8 },
});
