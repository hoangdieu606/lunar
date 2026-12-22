import { registerRootComponent } from "expo";
import React, { useRef } from "react";
import { ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import html from "./calendar.generated";

// Stable storage origin for local reminders. The document itself is bundled.
const source = { html, baseUrl: "https://lich-viet.invalid/" };

// Optional public feed only. Never put a provider key in Expo.
const feedHost = process.env.EXPO_PUBLIC_FORECAST_ORIGIN;
function App() {
  const web = useRef(null);
  async function onMessage(event) {
    if (event.nativeEvent.data !== "van" || !feedHost?.startsWith("https://"))
      return;
    try {
      const res = await fetch(feedHost.replace(/\/$/, "") + "/van.json", {
        credentials: "omit",
      });
      if (res.status !== 200) return;
      const data = JSON.stringify(await res.json());
      web.current?.injectJavaScript(
        `window.dispatchEvent(new CustomEvent("van",{detail:JSON.parse(${JSON.stringify(data)})}));true;`,
      );
    } catch {
      /* The embedded app already has a local fallback. */
    }
  }
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.page}>
        <WebView
          ref={web}
          onMessage={onMessage}
          source={source}
          originWhitelist={["https://lich-viet.invalid", "about:blank"]}
          style={styles.page}
          startInLoadingState
          renderLoading={() => (
            <ActivityIndicator
              style={StyleSheet.absoluteFill}
              color="#a93422"
            />
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f5efe4" },
});
registerRootComponent(App);
