/**
 * TAB 1 — Core UI Components
 * Demonstrates: View, Text, Image, ScrollView, TouchableOpacity,
 *               StyleSheet, Alert, Modal, ActivityIndicator, useColorScheme
 */
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

// ─── Section wrapper ──────────────────────────────────────────────────────────
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

// ─── Badge chip ───────────────────────────────────────────────────────────────
function Chip({ label, color = "#2563eb" }: { label: string; color?: string }) {
  return (
    <View
      style={[
        styles.chip,
        { backgroundColor: color + "22", borderColor: color },
      ]}
    >
      <Text style={[styles.chipText, { color }]}>{label}</Text>
    </View>
  );
}

// ─── Main screen ─────────────────────────────────────────────────────────────
export default function CoreUIScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  const bg = isDark ? "#0f0f14" : "#f5f5f7";
  const card = isDark ? "#1c1c28" : "#ffffff";
  const text = isDark ? "#e8e8f0" : "#1a1a2e";
  const muted = isDark ? "#6b6b80" : "#8e8e9a";

  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const simulateLoad = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
      <ScrollView
        contentContainerStyle={[styles.container, { backgroundColor: bg }]}
      >
        {/* ── View & Text ─────────────────────────────── */}
        <Section title="View + Text">
          <View style={[styles.card, { backgroundColor: card }]}>
            {/* Text variants */}
            <Text style={[styles.textDisplay, { color: text }]}>
              Display Text
            </Text>
            <Text style={[styles.textTitle, { color: text }]}>
              Title / Heading
            </Text>
            <Text style={[styles.textBody, { color: text }]}>
              Body text — React Native renders text using the{" "}
              <Text style={styles.textBold}>{"<Text>"}</Text> component. Nesting
              Text allows{" "}
              <Text style={[styles.textItalic, { color: muted }]}>
                mixed styles
              </Text>{" "}
              inline.
            </Text>
            <Text style={[styles.textCaption, { color: muted }]}>
              Caption / muted text
            </Text>
            {/* Flex row of chips */}
            <View style={styles.chipRow}>
              <Chip label="View" color="#2563eb" />
              <Chip label="Text" color="#7c3aed" />
              <Chip label="StyleSheet" color="#059669" />
            </View>
          </View>

          {/* Code annotation */}
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>
              {
                "<View style={styles.box}>\n  <Text style={styles.title}>Hello</Text>\n</View>"
              }
            </Text>
          </View>
        </Section>

        {/* ── Image ───────────────────────────────────── */}
        <Section title="Image">
          <View style={[styles.card, { backgroundColor: card }]}>
            <View style={styles.imageRow}>
              {/* Remote URI */}
              <View style={styles.imageCell}>
                <Image
                  source={{ uri: "https://picsum.photos/seed/rn1/120/120" }}
                  style={styles.imageSquare}
                  resizeMode="cover"
                />
                <Text
                  style={[styles.textCaption, { color: muted, marginTop: 6 }]}
                >
                  resizeMode="cover"
                </Text>
              </View>
              {/* Contain */}
              <View style={styles.imageCell}>
                <Image
                  source={{ uri: "https://picsum.photos/seed/rn2/120/80" }}
                  style={styles.imageSquare}
                  resizeMode="contain"
                />
                <Text
                  style={[styles.textCaption, { color: muted, marginTop: 6 }]}
                >
                  resizeMode="contain"
                </Text>
              </View>
              {/* Circle avatar */}
              <View style={styles.imageCell}>
                <Image
                  source={{ uri: "https://i.pravatar.cc/100?img=12" }}
                  style={styles.imageAvatar}
                />
                <Text
                  style={[styles.textCaption, { color: muted, marginTop: 6 }]}
                >
                  borderRadius
                </Text>
              </View>
            </View>
          </View>
        </Section>

        {/* ── TouchableOpacity & Pressable ────────────── */}
        <Section title="TouchableOpacity + Pressable">
          <View style={[styles.card, { backgroundColor: card }]}>
            <TouchableOpacity
              style={styles.btnPrimary}
              activeOpacity={0.75}
              onPress={() =>
                Alert.alert(
                  "TouchableOpacity",
                  "onPress fired! activeOpacity dims on press.",
                )
              }
            >
              <Text style={styles.btnPrimaryText}>TouchableOpacity</Text>
            </TouchableOpacity>

            <Pressable
              style={({ pressed }) => [
                styles.btnOutline,
                pressed && styles.btnOutlinePressed,
              ]}
              onPress={() =>
                Alert.alert(
                  "Pressable",
                  "Pressable gives you a pressed state for custom styles.",
                )
              }
            >
              {({ pressed }) => (
                <Text
                  style={[styles.btnOutlineText, pressed && { opacity: 0.6 }]}
                >
                  Pressable {pressed ? "(pressing…)" : ""}
                </Text>
              )}
            </Pressable>

            <TouchableOpacity
              style={styles.btnDanger}
              onPress={() =>
                Alert.alert(
                  "Alert Dialog",
                  "Alert.alert() shows a native OS dialog.",
                  [
                    { text: "Cancel", style: "cancel" },
                    { text: "OK", onPress: () => console.log("confirmed") },
                  ],
                )
              }
            >
              <Text style={styles.btnDangerText}>Trigger Alert</Text>
            </TouchableOpacity>
          </View>
        </Section>

        {/* ── ActivityIndicator ───────────────────────── */}
        <Section title="ActivityIndicator">
          <View style={[styles.card, { backgroundColor: card }]}>
            <View style={styles.indicatorRow}>
              <View style={styles.indicatorCell}>
                <ActivityIndicator size="small" color="#2563eb" />
                <Text
                  style={[styles.textCaption, { color: muted, marginTop: 6 }]}
                >
                  small
                </Text>
              </View>
              <View style={styles.indicatorCell}>
                <ActivityIndicator size="large" color="#7c3aed" />
                <Text
                  style={[styles.textCaption, { color: muted, marginTop: 6 }]}
                >
                  large
                </Text>
              </View>
              <View style={styles.indicatorCell}>
                {loading ? (
                  <ActivityIndicator size="large" color="#059669" />
                ) : (
                  <TouchableOpacity
                    style={styles.btnSmall}
                    onPress={simulateLoad}
                  >
                    <Text style={styles.btnSmallText}>Simulate</Text>
                  </TouchableOpacity>
                )}
                <Text
                  style={[styles.textCaption, { color: muted, marginTop: 6 }]}
                >
                  {loading ? "loading…" : "tap to load"}
                </Text>
              </View>
            </View>
          </View>
        </Section>

        {/* ── Modal ───────────────────────────────────── */}
        <Section title="Modal">
          <View style={[styles.card, { backgroundColor: card }]}>
            <Text style={[styles.textBody, { color: muted, marginBottom: 12 }]}>
              Modal renders above all other content. Use{" "}
              <Text style={styles.textBold}>presentation</Text> prop or{" "}
              <Text style={styles.textBold}>animationType</Text> to customize.
            </Text>
            <TouchableOpacity
              style={styles.btnPrimary}
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.btnPrimaryText}>Open Modal</Text>
            </TouchableOpacity>
          </View>

          <Modal
            visible={modalVisible}
            animationType="slide"
            presentationStyle="pageSheet"
            onRequestClose={() => setModalVisible(false)}
          >
            <View style={styles.modalContainer}>
              <View style={styles.modalHandle} />
              <Text style={styles.modalTitle}>Modal Component</Text>
              <Text style={styles.modalBody}>
                {'animationType="slide"\npresentationStyle="pageSheet"'}
              </Text>
              <Text
                style={[
                  styles.textBody,
                  { color: "#6b6b80", textAlign: "center", marginVertical: 16 },
                ]}
              >
                Modals can contain any components — forms, pickers, full
                screens, etc.
              </Text>
              <TouchableOpacity
                style={styles.btnPrimary}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.btnPrimaryText}>Dismiss</Text>
              </TouchableOpacity>
            </View>
          </Modal>
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },

  section: { marginBottom: 28 },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: "#2563eb",
    marginBottom: 10,
  },

  card: {
    borderRadius: 14,
    padding: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 8,
  },

  // Text styles
  textDisplay: { fontSize: 28, fontWeight: "800", marginBottom: 4 },
  textTitle: { fontSize: 20, fontWeight: "700", marginBottom: 6 },
  textBody: { fontSize: 14, lineHeight: 22, marginBottom: 8 },
  textCaption: { fontSize: 12 },
  textBold: { fontWeight: "700" },
  textItalic: { fontStyle: "italic" },

  // Chips
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 10 },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: { fontSize: 11, fontWeight: "700", letterSpacing: 0.5 },

  // Code block
  codeBlock: {
    backgroundColor: "#0d0d14",
    borderRadius: 10,
    padding: 14,
  },
  codeText: {
    fontFamily: "Courier",
    fontSize: 12,
    color: "#7fff6e",
    lineHeight: 20,
  },

  // Images
  imageRow: { flexDirection: "row", justifyContent: "space-around" },
  imageCell: { alignItems: "center" },
  imageSquare: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: "#eee",
  },
  imageAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#eee",
  },

  // Buttons
  btnPrimary: {
    backgroundColor: "#2563eb",
    borderRadius: 10,
    padding: 14,
    alignItems: "center",
    marginBottom: 10,
  },
  btnPrimaryText: { color: "#fff", fontWeight: "700", fontSize: 15 },

  btnOutline: {
    borderRadius: 10,
    padding: 14,
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: "#7c3aed",
  },
  btnOutlinePressed: { backgroundColor: "#7c3aed22" },
  btnOutlineText: { color: "#7c3aed", fontWeight: "700", fontSize: 15 },

  btnDanger: {
    backgroundColor: "#dc2626",
    borderRadius: 10,
    padding: 14,
    alignItems: "center",
  },
  btnDangerText: { color: "#fff", fontWeight: "700", fontSize: 15 },

  btnSmall: {
    backgroundColor: "#059669",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  btnSmallText: { color: "#fff", fontWeight: "700", fontSize: 12 },

  // ActivityIndicator
  indicatorRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  indicatorCell: { alignItems: "center" },

  // Modal
  modalContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
    backgroundColor: "#0f0f14",
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#3a3a4a",
    marginBottom: 32,
  },
  modalTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#e8e8f0",
    marginBottom: 16,
  },
  modalBody: {
    fontFamily: "Courier",
    fontSize: 13,
    color: "#7fff6e",
    backgroundColor: "#1c1c28",
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
    textAlign: "center",
  },
});
