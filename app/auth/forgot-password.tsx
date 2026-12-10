import { Link } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { AuthBackdrop, LockIcon, MailIcon, NexoraBrand } from "@/components/auth/AuthVisuals";
import { requestPasswordReset } from "@/lib/auth";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit() {
    setError("");
    setSuccess(false);

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    setLoading(true);
    try {
      await requestPasswordReset(email);
      setSuccess(true);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to send a recovery email.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />
      <AuthBackdrop />
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
        <NexoraBrand />
        <View style={styles.card}>
          <View style={styles.iconWrap}>
            <LockIcon color="#9ee7ff" />
          </View>
          <Text style={styles.title}>Reset your password</Text>
          <Text style={styles.subtitle}>Enter the email linked to your account and we’ll send a recovery link.</Text>

          <Text style={styles.label}>Email</Text>
          <View style={styles.field}>
            <MailIcon color="#8490ad" />
            <TextInput
              accessibilityLabel="Email address"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect={false}
              keyboardType="email-address"
              placeholder="name@company.com"
              placeholderTextColor="#75809b"
              returnKeyType="go"
              selectionColor="#81ddff"
              textContentType="emailAddress"
              value={email}
              onChangeText={setEmail}
              onSubmitEditing={handleSubmit}
              style={styles.input}
            />
          </View>

          {error ? <Text accessibilityLiveRegion="polite" style={styles.error}>{error}</Text> : null}
          {success ? (
            <Text accessibilityLiveRegion="polite" style={styles.success}>
              If an account matches that email, a recovery link is on its way.
            </Text>
          ) : null}

          <Pressable accessibilityRole="button" disabled={loading} onPress={handleSubmit} style={styles.button}>
            <LinearGradient colors={["#43d6f4", "#4779ff", "#7557e9"]} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={styles.buttonGradient}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Send recovery link</Text>}
            </LinearGradient>
          </Pressable>

          <Link href="/auth/sign-in" asChild>
            <Pressable accessibilityRole="link" style={styles.backLink}>
              <Text style={styles.backArrow}>←</Text>
              <Text style={styles.backText}>Back to sign in</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: "#050713", flex: 1 },
  scrollContent: { alignItems: "center", flexGrow: 1, justifyContent: "center", paddingHorizontal: 22, paddingVertical: 34 },
  card: {
    backgroundColor: "rgba(9, 13, 30, 0.9)",
    borderColor: "rgba(159, 190, 255, 0.2)",
    borderRadius: 24,
    borderWidth: 1,
    maxWidth: 448,
    padding: 30,
    shadowColor: "#376fff",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.22,
    shadowRadius: 42,
    width: "100%",
  },
  iconWrap: {
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: "rgba(72, 136, 255, 0.14)",
    borderColor: "rgba(134, 211, 255, 0.24)",
    borderRadius: 15,
    borderWidth: 1,
    height: 48,
    justifyContent: "center",
    marginBottom: 20,
    width: 48,
  },
  title: { color: "#f6f7ff", fontSize: 25, fontWeight: "700", textAlign: "center" },
  subtitle: { color: "#9ca7c2", fontSize: 13, lineHeight: 20, marginBottom: 24, marginTop: 10, textAlign: "center" },
  label: { color: "#c1c9dc", fontSize: 12, fontWeight: "600", marginBottom: 8 },
  field: {
    alignItems: "center",
    backgroundColor: "rgba(4, 8, 20, 0.72)",
    borderColor: "rgba(137, 151, 188, 0.22)",
    borderRadius: 13,
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    minHeight: 56,
    paddingHorizontal: 15,
  },
  input: { color: "#edf3ff", flex: 1, fontSize: 15, minHeight: 52, paddingVertical: 0 },
  error: {
    backgroundColor: "rgba(255, 108, 133, 0.1)",
    borderColor: "rgba(255, 124, 149, 0.26)",
    borderRadius: 10,
    borderWidth: 1,
    color: "#ffb1bf",
    fontSize: 13,
    marginTop: 14,
    padding: 11,
  },
  success: { color: "#a5f3d0", fontSize: 13, lineHeight: 20, marginTop: 14 },
  button: { borderRadius: 14, marginTop: 20, width: "100%" },
  buttonGradient: {
    alignItems: "center",
    borderColor: "rgba(197, 242, 255, 0.35)",
    borderRadius: 14,
    borderWidth: 1,
    height: 54,
    justifyContent: "center",
  },
  buttonText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  backLink: { alignItems: "center", flexDirection: "row", gap: 7, justifyContent: "center", marginTop: 22 },
  backArrow: { color: "#9ca7c2", fontSize: 16 },
  backText: { color: "#9ca7c2", fontSize: 13, fontWeight: "600" },
});
