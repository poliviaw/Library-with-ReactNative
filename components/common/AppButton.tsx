import React from "react";
import { Pressable, Text, StyleSheet, ViewStyle } from "react-native";

export default function AppButton({
  title,
  onPress,
  variant = "primary",
  style,
  disabled,
}: {
  title: string;
  onPress: () => void;
  variant?: "primary" | "danger" | "ghost";
  style?: ViewStyle;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.base,
        variant === "primary" && styles.primary,
        variant === "danger" && styles.danger,
        variant === "ghost" && styles.ghost,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text style={[styles.text, variant === "ghost" && styles.textGhost]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, alignItems: "center" },
  primary: { backgroundColor: "#1364FF" },
  danger: { backgroundColor: "#E5484D" },
  ghost: { backgroundColor: "transparent", borderWidth: 1, borderColor: "#D0D5DD" },
  disabled: { opacity: 0.5 },
  text: { color: "white", fontWeight: "700" },
  textGhost: { color: "#111827" },
});
