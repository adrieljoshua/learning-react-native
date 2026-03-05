/**
 * modal.tsx — Stack Modal screen
 * Demonstrates: Modal presentation via expo-router Stack,
 *               useLocalSearchParams, useRouter, ThemedText/View
 */
import { Link, useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const TIPS = [
  {
    icon: "🗂️",
    title: "Stack.Screen",
    desc: 'presentation: "modal" renders this screen as a native sheet above the stack.',
  },
  {
    icon: "🔗",
    title: "Link with dismissTo",
    desc: "dismissTo pops the modal and navigates to the target route instead of pushing.",
  },
  {
    icon: "⬅️",
    title: "useRouter",
    desc: "router.back() programmatically dismisses the modal from any component.",
  },
  {
    icon: "📦",
    title: "Passes params",
    desc: "Use Link href with query params or router.push({ pathname, params }) to pass data into modals.",
  },
];

export default function ModalScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.handle} />

      <Text style={styles.title}>Stack Modal</Text>
      <Text style={styles.subtitle}>
        Opened via{" "}
        <Text style={styles.code}>{'<Stack.Screen presentation="modal">'}</Text>
      </Text>

      <View style={styles.divider} />

      {TIPS.map((t) => (
        <View key={t.title} style={styles.tipRow}>
          <Text style={styles.tipIcon}>{t.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.tipTitle}>{t.title}</Text>
            <Text style={styles.tipDesc}>{t.desc}</Text>
          </View>
        </View>
      ))}

      <View style={styles.divider} />

      {/* dismissTo navigates AND dismisses in one gesture */}
      <Link href="/" dismissTo style={styles.btnPrimary}>
        <Text style={styles.btnText}>← Go home (dismissTo)</Text>
      </Link>

      <TouchableOpacity style={styles.btnOutline} onPress={() => router.back()}>
        <Text style={styles.btnOutlineText}>router.back()</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingBottom: 48,
    backgroundColor: "#0f0f14",
    minHeight: "100%",
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#3a3a4a",
    alignSelf: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#e8e8f0",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#6b6b80",
    lineHeight: 22,
  },
  code: {
    fontFamily: "Courier",
    color: "#7fff6e",
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: "#2a2a3a",
    marginVertical: 20,
  },
  tipRow: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 16,
    alignItems: "flex-start",
  },
  tipIcon: { fontSize: 22, marginTop: 2 },
  tipTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#e8e8f0",
    marginBottom: 3,
  },
  tipDesc: { fontSize: 13, color: "#6b6b80", lineHeight: 20 },
  btnPrimary: {
    backgroundColor: "#2563eb",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 12,
    display: "flex",
    justifyContent: "center",
  },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 15 },
  btnOutline: {
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#7c3aed",
  },
  btnOutlineText: { color: "#7c3aed", fontWeight: "700", fontSize: 15 },
});
