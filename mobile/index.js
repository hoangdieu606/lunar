import { registerRootComponent, isRunningInExpoGo } from "expo";
import * as Notifications from "expo-notifications";
import React, { useRef, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Linking,
  Platform,
  StyleSheet,
  StatusBar,
  BackHandler,
} from "react-native";
import {
  SafeAreaProvider,
  SafeAreaView,
  initialWindowMetrics,
} from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import { schedule } from "./alarms.mjs";
import { loadPublicFeed, loadWeather } from "./feed.mjs";
import { supportLinks, supportEmail } from "./support.mjs";
import html from "./calendar.generated";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Stable storage origin for local reminders. The document itself is bundled.
const source = { html, baseUrl: "https://lich-viet.invalid/" };

// Optional override for a self-hosted feed.
const feedHost = process.env.EXPO_PUBLIC_FORECAST_ORIGIN;
function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <Calendar />
    </SafeAreaProvider>
  );
}
function Calendar() {
  const web = useRef(null);
  const queue = useRef(Promise.resolve());
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const handler = BackHandler.addEventListener("hardwareBackPress", () => {
      if (!web.current) return false;
      web.current.injectJavaScript(
        'window.dispatchEvent(new Event("native-back"));true;',
      );
      return true;
    });
    return () => handler.remove();
  }, []);
  async function onMessage(event) {
    const message = event.nativeEvent.data;
    if (message === "support:apps" || message === "support:feedback") {
      const key = message.slice("support:".length);
      try {
        await Linking.openURL(supportLinks[key]);
      } catch {
        if (key === "feedback")
          Alert.alert(
            "Không mở được ứng dụng email",
            "Bạn có thể gửi góp ý đến " + supportEmail,
          );
        else
          Alert.alert(
            "Không mở được Google Play",
            "Hãy kiểm tra trình duyệt trên thiết bị.",
          );
      }
      return;
    }
    if (message === "exit") {
      BackHandler.exitApp();
      return;
    }
    if (message === "theme:dark" || message === "theme:light") {
      setDark(message === "theme:dark");
      return;
    }
    if (message === "notification-settings") {
      await Linking.openSettings().catch(() => {
        web.current?.injectJavaScript(
          'window.dispatchEvent(new Event("settings-failed"));true;',
        );
      });
      return;
    }
    if (message.startsWith("{")) {
      let plan;
      try {
        plan = JSON.parse(message);
      } catch {
        return;
      }
      if (!Number.isInteger(plan.seq) || !Array.isArray(plan.events)) return;
      queue.current = queue.current
        .then(() => schedule(plan, Notifications, Platform))
        .catch(() => ({ ok: false, reason: "schedule" }));
      const reply = {
        seq: plan.seq,
        ...(await queue.current),
        expoGo: isRunningInExpoGo(),
      };
      web.current?.injectJavaScript(
        `window.dispatchEvent(new CustomEvent("alarm",{detail:${JSON.stringify(reply)}}));true;`,
      );
      return;
    }
    if (message !== "van" && message !== "weather") return;
    try {
      const result = await (message === "weather"
        ? loadWeather()
        : loadPublicFeed(feedHost));
      const data = JSON.stringify(result ?? null);
      web.current?.injectJavaScript(
        `window.dispatchEvent(new CustomEvent("${message}",{detail:JSON.parse(${JSON.stringify(data)})}));true;`,
      );
    } catch {
      if (message === "weather")
        web.current?.injectJavaScript(
          'window.dispatchEvent(new CustomEvent("weather"));true;',
        );
    }
  }
  return (
    <SafeAreaView style={[styles.page, dark && styles.dark]}>
      <StatusBar barStyle={dark ? "light-content" : "dark-content"} />
      <WebView
        ref={web}
        contentInsetAdjustmentBehavior="never"
        automaticallyAdjustContentInsets={false}
        bounces={false}
        textZoom={100}
        onMessage={onMessage}
        source={source}
        originWhitelist={["https://lich-viet.invalid", "about:blank"]}
        style={[styles.page, dark && styles.dark]}
        startInLoadingState
        renderLoading={() => (
          <ActivityIndicator style={StyleSheet.absoluteFill} color="#a93422" />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  dark: { backgroundColor: "#090e17" },
  page: { flex: 1, backgroundColor: "#f5efe4" },
});
registerRootComponent(App);
