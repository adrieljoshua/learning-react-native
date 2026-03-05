/**
 * TAB 3 — List Components
 * Demonstrates: FlatList, SectionList, RefreshControl,
 *               ListHeaderComponent, ListEmptyComponent, keyExtractor,
 *               horizontal FlatList, item separators
 */
import React, { useCallback, useState } from "react";
import {
    FlatList,
    RefreshControl,
    SafeAreaView,
    SectionList,
    StyleSheet,
    Text,
    TouchableOpacity,
    useColorScheme,
    View
} from "react-native";

// ─── Data ─────────────────────────────────────────────────────────────────────
const CARDS = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1),
  color: ["#2563eb", "#7c3aed", "#059669", "#dc2626", "#d97706"][i % 5],
  label: [
    "Button",
    "View",
    "Text",
    "Image",
    "Input",
    "Switch",
    "Modal",
    "FlatList",
    "ScrollView",
    "Alert",
    "Pressable",
    "SafeAreaView",
  ][i],
  desc: "Core RN component",
}));

const VERTICAL_ITEMS = Array.from({ length: 20 }, (_, i) => ({
  id: String(i),
  title: `List Item #${i + 1}`,
  subtitle: `This is item number ${i + 1} in the FlatList`,
  checked: false,
}));

const SECTION_DATA = [
  {
    title: "Layout",
    data: ["View", "SafeAreaView", "ScrollView", "KeyboardAvoidingView"],
  },
  {
    title: "Display",
    data: ["Text", "Image", "ImageBackground"],
  },
  {
    title: "Input",
    data: ["TextInput", "Switch", "TouchableOpacity", "Pressable"],
  },
  {
    title: "Feedback",
    data: ["Alert", "Modal", "ActivityIndicator"],
  },
  {
    title: "Lists",
    data: ["FlatList", "SectionList", "VirtualizedList"],
  },
];

// ─── Horizontal card ──────────────────────────────────────────────────────────
function HCard({ item }: { item: (typeof CARDS)[0] }) {
  return (
    <View style={[styles.hCard, { backgroundColor: item.color }]}>
      <Text style={styles.hCardLabel}>{item.label}</Text>
      <Text style={styles.hCardDesc}>{item.desc}</Text>
    </View>
  );
}

// ─── Vertical row ─────────────────────────────────────────────────────────────
function VerticalRow({
  item,
  onToggle,
}: {
  item: (typeof VERTICAL_ITEMS)[0] & { checked: boolean };
  onToggle: (id: string) => void;
}) {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  return (
    <TouchableOpacity
      style={[styles.vRow, { backgroundColor: isDark ? "#1c1c28" : "#fff" }]}
      onPress={() => onToggle(item.id)}
      activeOpacity={0.7}
    >
      <View style={[styles.checkbox, item.checked && styles.checkboxChecked]}>
        {item.checked && (
          <Text style={{ color: "#fff", fontSize: 11, fontWeight: "800" }}>
            ✓
          </Text>
        )}
      </View>
      <View style={{ flex: 1 }}>
        <Text
          style={[styles.vRowTitle, { color: isDark ? "#e8e8f0" : "#1a1a2e" }]}
        >
          {item.title}
        </Text>
        <Text style={styles.vRowSub}>{item.subtitle}</Text>
      </View>
      <Text style={styles.vRowArrow}>›</Text>
    </TouchableOpacity>
  );
}

// ─── Section header ───────────────────────────────────────────────────────────
function SectionHeader({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
  );
}

// ─── Main screen ─────────────────────────────────────────────────────────────
export default function ListsScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  const bg = isDark ? "#0f0f14" : "#f5f5f7";
  const muted = isDark ? "#6b6b80" : "#8e8e9a";

  const [activeTab, setActiveTab] = useState<"flatlist" | "section">(
    "flatlist",
  );
  const [refreshing, setRefreshing] = useState(false);
  const [items, setItems] = useState(VERTICAL_ITEMS);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      // Shuffle items to show "new" data
      setItems((prev) => [...prev].sort(() => Math.random() - 0.5));
      setRefreshing(false);
    }, 1500);
  }, []);

  const toggleItem = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((x) => (x.id === id ? { ...x, checked: !x.checked } : x)),
    );
  }, []);

  const checkedCount = items.filter((i) => i.checked).length;

  // ── FlatList content ──────────────────────────────────────────────────────
  const FlatListDemo = (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#2563eb"
          colors={["#2563eb"]}
        />
      }
      ListHeaderComponent={
        <View>
          {/* Horizontal card strip */}
          <View style={styles.subsection}>
            <Text style={[styles.subsectionLabel, { color: "#2563eb" }]}>
              Horizontal FlatList
            </Text>
            <FlatList
              data={CARDS}
              keyExtractor={(c) => c.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 12, paddingVertical: 4 }}
              renderItem={({ item }) => <HCard item={item} />}
            />
          </View>

          {/* Annotations */}
          <View
            style={[
              styles.codeBlock,
              { marginHorizontal: 16, marginBottom: 8 },
            ]}
          >
            <Text style={styles.codeText}>
              {
                "// FlatList efficiently renders long lists\n// via virtualization (only visible items rendered)\nkeyExtractor={(item) => item.id}\nrenderItem={({ item }) => <Row item={item} />}\nrefreshControl={<RefreshControl .../>}\nListHeaderComponent={<Header />}\nListEmptyComponent={<Empty />}\nhorizontal={true}  // ← horizontal scroll"
              }
            </Text>
          </View>

          <Text
            style={[
              styles.subsectionLabel,
              { color: "#2563eb", paddingHorizontal: 16, marginBottom: 8 },
            ]}
          >
            Vertical FlatList — pull to refresh • tap to toggle
          </Text>
          <View
            style={[
              styles.statsBar,
              {
                backgroundColor: isDark ? "#1c1c28" : "#fff",
                marginHorizontal: 16,
              },
            ]}
          >
            <Text style={{ color: muted, fontSize: 13 }}>
              {checkedCount} / {items.length} checked
            </Text>
            {checkedCount > 0 && (
              <TouchableOpacity
                onPress={() =>
                  setItems((p) => p.map((x) => ({ ...x, checked: false })))
                }
              >
                <Text
                  style={{ color: "#dc2626", fontSize: 13, fontWeight: "600" }}
                >
                  Clear
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      }
      ListEmptyComponent={
        <View style={styles.emptyState}>
          <Text style={[styles.emptyText, { color: muted }]}>
            No items to show
          </Text>
        </View>
      }
      ItemSeparatorComponent={() => (
        <View
          style={[
            styles.separator,
            { backgroundColor: isDark ? "#2a2a3a" : "#f0f0f5" },
          ]}
        />
      )}
      renderItem={({ item }) => (
        <VerticalRow item={item} onToggle={toggleItem} />
      )}
      contentContainerStyle={{ backgroundColor: bg, paddingBottom: 40 }}
    />
  );

  // ── SectionList content ───────────────────────────────────────────────────
  const SectionListDemo = (
    <SectionList
      sections={SECTION_DATA}
      keyExtractor={(item, index) => item + index}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#7c3aed"
        />
      }
      stickySectionHeadersEnabled
      ListHeaderComponent={
        <View style={[styles.codeBlock, { margin: 16 }]}>
          <Text style={styles.codeText}>
            {
              '// SectionList groups items under headers\n// stickySectionHeadersEnabled keeps\n// headers pinned as you scroll\nsections={[\n  { title: "Layout", data: ["View", ...] },\n  { title: "Input",  data: ["TextInput",...] },\n]}'
            }
          </Text>
        </View>
      }
      renderSectionHeader={({ section: { title } }) => (
        <SectionHeader title={title} />
      )}
      renderItem={({ item }) => (
        <View
          style={[
            styles.sectionRow,
            { backgroundColor: isDark ? "#1c1c28" : "#fff" },
          ]}
        >
          <View style={styles.sectionRowDot} />
          <Text
            style={[
              styles.sectionRowText,
              { color: isDark ? "#e8e8f0" : "#1a1a2e" },
            ]}
          >
            {item}
          </Text>
        </View>
      )}
      ItemSeparatorComponent={() => (
        <View
          style={[
            styles.separator,
            { backgroundColor: isDark ? "#2a2a3a" : "#f0f0f5" },
          ]}
        />
      )}
      contentContainerStyle={{ backgroundColor: bg, paddingBottom: 40 }}
    />
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
      {/* Tab switcher */}
      <View
        style={[
          styles.tabBar,
          { backgroundColor: isDark ? "#1c1c28" : "#fff" },
        ]}
      >
        {(["flatlist", "section"] as const).map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tabBtn, activeTab === t && styles.tabBtnActive]}
            onPress={() => setActiveTab(t)}
          >
            <Text
              style={[
                styles.tabBtnText,
                activeTab === t && styles.tabBtnTextActive,
              ]}
            >
              {t === "flatlist" ? "FlatList" : "SectionList"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {activeTab === "flatlist" ? FlatListDemo : SectionListDemo}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    padding: 6,
    margin: 12,
    borderRadius: 12,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  tabBtnActive: { backgroundColor: "#2563eb" },
  tabBtnText: { fontSize: 13, fontWeight: "600", color: "#6b6b80" },
  tabBtnTextActive: { color: "#fff" },

  subsection: { paddingLeft: 16, marginBottom: 16 },
  subsectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 10,
  },

  hCard: {
    width: 110,
    height: 80,
    borderRadius: 12,
    padding: 12,
    justifyContent: "flex-end",
  },
  hCardLabel: { color: "#fff", fontWeight: "800", fontSize: 13 },
  hCardDesc: { color: "rgba(255,255,255,0.7)", fontSize: 10, marginTop: 2 },

  vRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    paddingHorizontal: 16,
    gap: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#6b6b80",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: { backgroundColor: "#059669", borderColor: "#059669" },
  vRowTitle: { fontSize: 14, fontWeight: "600" },
  vRowSub: { fontSize: 12, color: "#6b6b80", marginTop: 2 },
  vRowArrow: { fontSize: 20, color: "#6b6b80" },

  separator: { height: 1 },

  statsBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },

  emptyState: { padding: 40, alignItems: "center" },
  emptyText: { fontSize: 15 },

  sectionHeader: {
    backgroundColor: "#0f0f14",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderLeftWidth: 3,
    borderLeftColor: "#7c3aed",
  },
  sectionHeaderText: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: "#7c3aed",
  },
  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    paddingHorizontal: 16,
    gap: 12,
  },
  sectionRowDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#7c3aed",
  },
  sectionRowText: { fontSize: 14 },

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
});
