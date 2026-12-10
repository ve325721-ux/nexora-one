import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Platform,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type ViewStyle,
} from "react-native";

export function useMotionEnabled() {
  const [motionEnabled, setMotionEnabled] = useState(false);

  useEffect(() => {
    let mounted = true;
    const subscription = AccessibilityInfo.addEventListener("reduceMotionChanged", (reducedMotion) => {
      setMotionEnabled(!reducedMotion);
    });

    AccessibilityInfo.isReduceMotionEnabled()
      .then((reducedMotion) => {
        if (mounted) setMotionEnabled(!reducedMotion);
      })
      .catch(() => {
        if (mounted) setMotionEnabled(true);
      });

    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  return motionEnabled;
}

export function NexoraBrand() {
  return (
    <View style={styles.brand} accessible={false}>
      <LinearGradient colors={["#75e9ff", "#5478ff", "#956bff"]} style={styles.brandMark}>
        <Text style={styles.brandSpark}>✦</Text>
      </LinearGradient>
      <Text style={styles.brandName}>NEXORA</Text>
      <Text style={styles.brandOne}>ONE</Text>
    </View>
  );
}

export function MailIcon({ color }: { color: string }) {
  return (
    <View style={[styles.mailIcon, { borderColor: color }]} accessible={false}>
      <View style={[styles.mailFoldLeft, { backgroundColor: color }]} />
      <View style={[styles.mailFoldRight, { backgroundColor: color }]} />
    </View>
  );
}

export function LockIcon({ color }: { color: string }) {
  return (
    <View style={styles.lockIcon} accessible={false}>
      <View style={[styles.lockShackle, { borderColor: color, borderBottomColor: "transparent" }]} />
      <View style={[styles.lockBody, { borderColor: color }]}>
        <View style={[styles.lockKeyhole, { backgroundColor: color }]} />
      </View>
    </View>
  );
}

export function EyeIcon({ color, crossed = false }: { color: string; crossed?: boolean }) {
  return (
    <View style={styles.eyeIcon} accessible={false}>
      <View style={[styles.eyeShape, { borderColor: color }]}>
        <View style={[styles.eyePupil, { backgroundColor: color }]} />
      </View>
      {crossed ? <View style={[styles.eyeSlash, { backgroundColor: color }]} /> : null}
    </View>
  );
}

export function AuthBackdrop() {
  const { width } = useWindowDimensions();
  const motionEnabled = useMotionEnabled();
  const compact = width < 560;

  return (
    <View
      pointerEvents="none"
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={StyleSheet.absoluteFill}
    >
      <LinearGradient
        colors={["#050713", "#080b1c", "#10091f"]}
        start={{ x: 0.12, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.blueGlow} />
      <View style={styles.violetGlow} />
      <View style={styles.orbit} />
      <View style={styles.smallGlow} />

      <Crystal
        size={compact ? 84 : 142}
        rotation={-18}
        delay={0}
        tone="blue"
        motionEnabled={motionEnabled}
        style={[styles.crystalPosition, { top: "17%", left: compact ? -34 : Math.max(34, width * 0.11) }]}
      />
      <Crystal
        size={compact ? 98 : 176}
        rotation={17}
        delay={650}
        tone="violet"
        motionEnabled={motionEnabled}
        style={[styles.crystalPosition, { top: compact ? "11%" : "15%", right: compact ? -38 : Math.max(36, width * 0.12) }]}
      />
      <Crystal
        size={compact ? 110 : 164}
        rotation={-12}
        delay={1250}
        tone="rose"
        motionEnabled={motionEnabled}
        style={[styles.crystalPosition, { bottom: compact ? "9%" : "8%", left: compact ? -28 : Math.max(20, width * 0.2) }]}
      />
      {!compact ? (
        <Crystal
          size={86}
          rotation={22}
          delay={1850}
          tone="blue"
          motionEnabled={motionEnabled}
          style={[styles.crystalPosition, { right: Math.max(32, width * 0.19), bottom: "21%" }]}
        />
      ) : null}
    </View>
  );
}

type CrystalTone = "blue" | "violet" | "rose";

type CrystalProps = {
  delay: number;
  motionEnabled: boolean;
  rotation: number;
  size: number;
  style: ViewStyle | ViewStyle[];
  tone: CrystalTone;
};

function Crystal({ delay, motionEnabled, rotation, size, style, tone }: CrystalProps) {
  const float = useRef(new Animated.Value(0)).current;
  const useNativeDriver = Platform.OS !== "web";

  useEffect(() => {
    if (!motionEnabled) {
      float.setValue(0);
      return;
    }

    const timing = { easing: Easing.inOut(Easing.sin), useNativeDriver };
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(float, { ...timing, toValue: 1, duration: 2800 }),
        Animated.timing(float, { ...timing, toValue: 0, duration: 2800 }),
      ]),
    );

    loop.start();
    return () => loop.stop();
  }, [delay, float, motionEnabled, useNativeDriver]);

  const colors = crystalColors[tone];
  const translateY = float.interpolate({ inputRange: [0, 1], outputRange: [0, -16] });
  const animatedRotation = float.interpolate({
    inputRange: [0, 1],
    outputRange: [`${rotation - 3}deg`, `${rotation + 3}deg`],
  });

  return (
    <Animated.View
      style={[
        styles.crystal,
        style,
        { width: size, height: size * 1.16, transform: [{ translateY }, { rotate: animatedRotation }] },
      ]}
    >
      <LinearGradient colors={colors} start={{ x: 0.12, y: 0.02 }} end={{ x: 0.9, y: 1 }} style={styles.crystalGlass}>
        <View style={styles.crystalFacetLeft} />
        <View style={styles.crystalFacetRight} />
        <View style={styles.crystalFacetCenter} />
        <View style={styles.crystalGlint} />
      </LinearGradient>
    </Animated.View>
  );
}

const crystalColors: Record<CrystalTone, readonly [string, string, string]> = {
  blue: ["rgba(103, 240, 255, 0.56)", "rgba(27, 68, 183, 0.22)", "rgba(16, 20, 52, 0.15)"],
  violet: ["rgba(246, 164, 255, 0.52)", "rgba(126, 78, 224, 0.25)", "rgba(23, 22, 67, 0.14)"],
  rose: ["rgba(255, 214, 166, 0.58)", "rgba(206, 111, 215, 0.25)", "rgba(24, 28, 76, 0.15)"],
};

const styles = StyleSheet.create({
  brand: { alignItems: "center", flexDirection: "row", gap: 9, marginBottom: 22 },
  brandMark: {
    alignItems: "center",
    borderColor: "rgba(181, 236, 255, 0.55)",
    borderRadius: 10,
    borderWidth: 1,
    height: 31,
    justifyContent: "center",
    width: 31,
  },
  brandSpark: { color: "#071221", fontSize: 17, fontWeight: "800", lineHeight: 20 },
  brandName: { color: "#f1f5ff", fontSize: 13, fontWeight: "800", letterSpacing: 2.1 },
  brandOne: {
    borderColor: "rgba(182, 198, 255, 0.22)",
    borderRadius: 5,
    borderWidth: 1,
    color: "#a9b7ef",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1,
    overflow: "hidden",
    paddingHorizontal: 5,
    paddingVertical: 3,
  },
  blueGlow: {
    backgroundColor: "#164da9",
    borderRadius: 400,
    height: 420,
    left: -200,
    opacity: 0.2,
    position: "absolute",
    shadowColor: "#188fff",
    shadowOpacity: 0.8,
    shadowRadius: 100,
    top: -150,
    width: 420,
  },
  violetGlow: {
    backgroundColor: "#641ba8",
    borderRadius: 450,
    bottom: -220,
    height: 500,
    opacity: 0.18,
    position: "absolute",
    right: -230,
    shadowColor: "#b946ff",
    shadowOpacity: 0.7,
    shadowRadius: 110,
    width: 500,
  },
  orbit: {
    alignSelf: "center",
    borderColor: "rgba(142, 172, 255, 0.08)",
    borderRadius: 400,
    borderWidth: 1,
    height: 760,
    marginLeft: -380,
    marginTop: -380,
    position: "absolute",
    left: "50%",
    top: "53%",
    width: 760,
  },
  smallGlow: {
    backgroundColor: "#114983",
    borderRadius: 120,
    height: 170,
    opacity: 0.14,
    position: "absolute",
    right: "18%",
    shadowColor: "#50dcff",
    shadowOpacity: 0.9,
    shadowRadius: 62,
    top: "38%",
    width: 170,
  },
  crystalPosition: { position: "absolute" },
  crystal: { opacity: 0.7 },
  crystalGlass: {
    borderColor: "rgba(195, 249, 255, 0.58)",
    borderRadius: 24,
    borderWidth: 1,
    flex: 1,
    overflow: "hidden",
  },
  crystalFacetLeft: {
    backgroundColor: "rgba(97, 244, 255, 0.21)",
    borderColor: "rgba(201, 249, 255, 0.25)",
    borderRightWidth: 1,
    height: "125%",
    left: "-19%",
    position: "absolute",
    top: "-12%",
    transform: [{ rotate: "18deg" }],
    width: "46%",
  },
  crystalFacetRight: {
    backgroundColor: "rgba(201, 130, 255, 0.2)",
    borderLeftColor: "rgba(236, 218, 255, 0.25)",
    borderLeftWidth: 1,
    height: "130%",
    position: "absolute",
    right: "-20%",
    top: "-15%",
    transform: [{ rotate: "-16deg" }],
    width: "48%",
  },
  crystalFacetCenter: {
    backgroundColor: "rgba(22, 31, 83, 0.25)",
    height: "115%",
    left: "36%",
    position: "absolute",
    top: "-8%",
    transform: [{ rotate: "-8deg" }],
    width: "26%",
  },
  crystalGlint: {
    backgroundColor: "rgba(240, 255, 255, 0.75)",
    height: 1,
    left: "12%",
    opacity: 0.72,
    position: "absolute",
    top: "21%",
    transform: [{ rotate: "-18deg" }],
    width: "75%",
  },
  mailIcon: {
    borderRadius: 3,
    borderWidth: 1.4,
    height: 13,
    overflow: "hidden",
    position: "relative",
    width: 17,
  },
  mailFoldLeft: { height: 1, left: 0, position: "absolute", top: 4, transform: [{ rotate: "31deg" }], width: 10 },
  mailFoldRight: { height: 1, position: "absolute", right: 0, top: 4, transform: [{ rotate: "-31deg" }], width: 10 },
  lockIcon: { height: 20, position: "relative", width: 20 },
  lockShackle: {
    borderBottomWidth: 0,
    borderColor: "#fff",
    borderRadius: 6,
    borderWidth: 1.4,
    height: 10,
    left: 5,
    position: "absolute",
    top: 0,
    width: 10,
  },
  lockBody: {
    alignItems: "center",
    borderRadius: 3,
    borderWidth: 1.4,
    height: 11,
    justifyContent: "center",
    left: 2,
    position: "absolute",
    top: 8,
    width: 16,
  },
  lockKeyhole: { borderRadius: 2, height: 4, width: 2 },
  eyeIcon: { alignItems: "center", height: 18, justifyContent: "center", position: "relative", width: 20 },
  eyeShape: { alignItems: "center", borderRadius: 9, borderWidth: 1.4, height: 11, justifyContent: "center", width: 18 },
  eyePupil: { borderRadius: 4, height: 4, width: 4 },
  eyeSlash: { height: 1.6, position: "absolute", transform: [{ rotate: "-38deg" }], width: 22 },
});
