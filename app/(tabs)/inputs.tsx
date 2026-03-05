/**
 * TAB 2 — Input Components
 * Demonstrates: TextInput (all variants), Switch, KeyboardAvoidingView,
 *               Platform, useState form pattern, input validation
 */
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

function Section({
  title,
  tag,
  children,
}: {
  title: string;
  tag: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{tag}</Text>
        </View>
      </View>
      {children}
    </View>
  );
}

function FieldLabel({
  label,
  required,
}: {
  label: string;
  required?: boolean;
}) {
  return (
    <Text style={styles.label}>
      {label}
      {required && <Text style={{ color: "#dc2626" }}> *</Text>}
    </Text>
  );
}

export default function InputsScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  const bg = isDark ? "#0f0f14" : "#f5f5f7";
  const card = isDark ? "#1c1c28" : "#ffffff";
  const inputBg = isDark ? "#12121a" : "#f0f0f5";
  const textColor = isDark ? "#e8e8f0" : "#1a1a2e";
  const muted = isDark ? "#6b6b80" : "#8e8e9a";
  const border = isDark ? "#2a2a3a" : "#d1d1da";

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [age, setAge] = useState("");
  const [url, setUrl] = useState("");

  // Toggles
  const [notifs, setNotifs] = useState(true);
  const [darkMode, setDarkMode] = useState(isDark);
  const [marketing, setMarketing] = useState(false);

  // Validation
  const [submitted, setSubmitted] = useState(false);
  const emailValid = /\S+@\S+\.\S+/.test(email);
  const nameValid = name.trim().length >= 2;

  const handleSubmit = () => setSubmitted(true);

  const inputStyle = (focused: boolean, hasError?: boolean) => ({
    backgroundColor: inputBg,
    borderColor: hasError ? "#dc2626" : focused ? "#2563eb" : border,
    borderWidth: hasError || focused ? 1.5 : 1,
    borderRadius: 10,
    padding: 13,
    color: textColor,
    fontSize: 15,
    marginBottom: 4,
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const focus = (f: string) => setFocusedField(f);
  const blur = () => setFocusedField(null);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
      {/*
        KeyboardAvoidingView pushes content up when the keyboard appears.
        Use behavior="padding" on iOS, "height" on Android.
      */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={90}
      >
        <ScrollView
          contentContainerStyle={[styles.container, { backgroundColor: bg }]}
          keyboardShouldPersistTaps="handled"
        >
          {/* Platform badge */}
          <View style={[styles.platformBadge, { backgroundColor: card }]}>
            <Text style={[styles.platformText, { color: muted }]}>
              Platform.OS ={" "}
              <Text style={{ color: "#2563eb", fontWeight: "700" }}>
                "{Platform.OS}"
              </Text>
              {"  "}• KeyboardAvoidingView behavior ={" "}
              <Text style={{ color: "#7c3aed", fontWeight: "700" }}>
                "{Platform.OS === "ios" ? "padding" : "height"}"
              </Text>
            </Text>
          </View>

          {/* ── TextInput variants ────────────────────── */}
          <Section title="TextInput" tag="<TextInput>">
            <View style={[styles.card, { backgroundColor: card }]}>
              {/* Default */}
              <FieldLabel label="Full Name" required />
              <TextInput
                style={inputStyle(
                  focusedField === "name",
                  submitted && !nameValid,
                )}
                placeholder="Enter your name"
                placeholderTextColor={muted}
                value={name}
                onChangeText={setName}
                onFocus={() => focus("name")}
                onBlur={blur}
                returnKeyType="next"
                autoCapitalize="words"
              />
              {submitted && !nameValid && (
                <Text style={styles.errorText}>
                  Name must be at least 2 characters
                </Text>
              )}

              {/* Email */}
              <FieldLabel label="Email" required />
              <TextInput
                style={inputStyle(
                  focusedField === "email",
                  submitted && !emailValid,
                )}
                placeholder="you@example.com"
                placeholderTextColor={muted}
                value={email}
                onChangeText={setEmail}
                onFocus={() => focus("email")}
                onBlur={blur}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
              />
              {submitted && !emailValid && (
                <Text style={styles.errorText}>
                  Enter a valid email address
                </Text>
              )}

              {/* Secure / password */}
              <FieldLabel label="Password" />
              <TextInput
                style={inputStyle(focusedField === "password")}
                placeholder="••••••••"
                placeholderTextColor={muted}
                value={password}
                onChangeText={setPassword}
                onFocus={() => focus("password")}
                onBlur={blur}
                secureTextEntry
                returnKeyType="next"
              />

              {/* Numeric */}
              <FieldLabel label="Age" />
              <TextInput
                style={inputStyle(focusedField === "age")}
                placeholder="25"
                placeholderTextColor={muted}
                value={age}
                onChangeText={setAge}
                onFocus={() => focus("age")}
                onBlur={blur}
                keyboardType="numeric"
                maxLength={3}
                returnKeyType="next"
              />

              {/* URL */}
              <FieldLabel label="Website" />
              <TextInput
                style={inputStyle(focusedField === "url")}
                placeholder="https://yoursite.com"
                placeholderTextColor={muted}
                value={url}
                onChangeText={setUrl}
                onFocus={() => focus("url")}
                onBlur={blur}
                keyboardType="url"
                autoCapitalize="none"
                returnKeyType="next"
              />

              {/* Multiline */}
              <FieldLabel label="Bio" />
              <TextInput
                style={[
                  inputStyle(focusedField === "bio"),
                  { height: 90, textAlignVertical: "top" },
                ]}
                placeholder="Tell us about yourself..."
                placeholderTextColor={muted}
                value={bio}
                onChangeText={setBio}
                onFocus={() => focus("bio")}
                onBlur={blur}
                multiline
                numberOfLines={4}
                maxLength={200}
              />
              <Text style={[styles.charCount, { color: muted }]}>
                {bio.length}/200
              </Text>

              <TouchableOpacity
                style={[
                  styles.btnSubmit,
                  submitted && nameValid && emailValid && styles.btnSuccess,
                ]}
                onPress={handleSubmit}
              >
                <Text style={styles.btnSubmitText}>
                  {submitted && nameValid && emailValid
                    ? "✓ Valid Form!"
                    : "Validate Form"}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.codeBlock}>
              <Text style={styles.codeText}>
                {
                  '// Key TextInput props\nkeyboardType="email-address" | "numeric" | "url"\nsecureTextEntry={true}   // passwords\nmultiline={true}          // textarea\nautoCapitalize="none" | "words"\nreturnKeyType="next" | "done"'
                }
              </Text>
            </View>
          </Section>

          {/* ── Switch ───────────────────────────────── */}
          <Section title="Switch" tag="<Switch>">
            <View style={[styles.card, { backgroundColor: card }]}>
              {[
                {
                  label: "Push notifications",
                  val: notifs,
                  set: setNotifs,
                  color: "#059669",
                },
                {
                  label: "Dark mode",
                  val: darkMode,
                  set: setDarkMode,
                  color: "#7c3aed",
                },
                {
                  label: "Marketing emails",
                  val: marketing,
                  set: setMarketing,
                  color: "#2563eb",
                },
              ].map((item) => (
                <View key={item.label} style={styles.switchRow}>
                  <View>
                    <Text style={[styles.switchLabel, { color: textColor }]}>
                      {item.label}
                    </Text>
                    <Text style={[styles.switchSub, { color: muted }]}>
                      {item.val ? "Enabled" : "Disabled"}
                    </Text>
                  </View>
                  <Switch
                    value={item.val}
                    onValueChange={item.set}
                    trackColor={{ false: border, true: item.color + "55" }}
                    thumbColor={item.val ? item.color : "#ccc"}
                    ios_backgroundColor={border}
                  />
                </View>
              ))}
            </View>

            <View style={styles.codeBlock}>
              <Text style={styles.codeText}>
                {
                  "<Switch\n  value={enabled}\n  onValueChange={setEnabled}\n  trackColor={{ false: '#ccc', true: '#059669' }}\n  thumbColor={enabled ? '#059669' : '#fff'}\n/>"
                }
              </Text>
            </View>
          </Section>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 60 },

  platformBadge: {
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },
  platformText: { fontSize: 12, lineHeight: 20 },

  section: { marginBottom: 28 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: "#2563eb",
  },
  tag: {
    backgroundColor: "#2563eb22",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: "#2563eb44",
  },
  tagText: { fontSize: 10, color: "#2563eb", fontWeight: "700" },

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

  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6b6b80",
    marginBottom: 6,
    marginTop: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  errorText: { fontSize: 12, color: "#dc2626", marginBottom: 4 },
  charCount: { fontSize: 11, textAlign: "right", marginBottom: 4 },

  btnSubmit: {
    backgroundColor: "#2563eb",
    borderRadius: 10,
    padding: 14,
    alignItems: "center",
    marginTop: 12,
  },
  btnSuccess: { backgroundColor: "#059669" },
  btnSubmitText: { color: "#fff", fontWeight: "700", fontSize: 15 },

  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#2a2a3a",
  },
  switchLabel: { fontSize: 15, fontWeight: "600" },
  switchSub: { fontSize: 12, marginTop: 2 },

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
