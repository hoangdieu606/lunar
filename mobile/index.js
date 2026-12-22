import { registerRootComponent } from "expo";
import Constants from "expo-constants";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

// On the phone, localhost is the phone. Use the computer that supplied the QR.
function calendarUrl() {
  const host = Constants.expoConfig?.hostUri;
  if (!host) return null;
  const port = process.env.EXPO_PUBLIC_CALENDAR_PORT || "3001";
  return "http://" + host.replace(/:\d+$/, "") + ":" + port;
}

const uri = calendarUrl();

function Calendar() {
  const [failed, setFailed] = useState(false);
  if (failed || !uri) {
    return (
      <View style={styles.message}>
        <Text style={styles.title}>Chưa kết nối được với Lịch Việt</Text>
        <Text style={styles.hint}>
          Kiểm tra máy tính đang chạy npm run expo và điện thoại dùng chung
          Wi-Fi.
          {uri && `\nThử mở ${uri} trên trình duyệt điện thoại.`}
        </Text>
        <Pressable
          accessibilityRole="button"
          style={styles.button}
          onPress={() => setFailed(false)}
        >
          <Text style={styles.buttonText}>Thử lại</Text>
        </Pressable>
      </View>
    );
  }
  return (
    <WebView
      source={{ uri }}
      originWhitelist={[uri]}
      style={styles.page}
      startInLoadingState
      renderLoading={() => (
        <ActivityIndicator style={StyleSheet.absoluteFill} color="#a93422" />
      )}
      onError={() => setFailed(true)}
    />
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.page}>
        <Calendar />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f5efe4" },
  message: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 16,
  },
  title: {
    color: "#152b25",
    fontSize: 19,
    fontWeight: "700",
    textAlign: "center",
  },
  hint: { color: "#323c38", textAlign: "center", lineHeight: 23 },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#a93422",
    borderRadius: 16,
  },
  buttonText: { color: "white", fontWeight: "600" },
});
registerRootComponent(App);
