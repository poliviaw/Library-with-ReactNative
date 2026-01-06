import React from "react";
import { Alert } from "react-native";

export function confirm(title: string, message: string, onYes: () => void) {
  Alert.alert(title, message, [
    { text: "Batal", style: "cancel" },
    { text: "Ya", style: "destructive", onPress: onYes },
  ]);
}
