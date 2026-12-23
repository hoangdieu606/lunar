import { registerRootComponent } from "expo";
import React, { useRef, useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, StatusBar } from "react-native";
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import html from "./calendar.generated";

// Stable storage origin for local reminders. The document itself is bundled.
const source = { html, baseUrl: "https://lich-viet.invalid/" };

// Optional public feed only. Never put a provider key in Expo.
const feedHost = process.env.EXPO_PUBLIC_FORECAST_ORIGIN;
function App() {
  return (
    <SafeAreaProvider>
      <Calendar />
    </SafeAreaProvider>
  );
}
function Calendar() {
  const web = useRef(null);
  const [dark, setDark] = useState(false);
  const { bottom } = useSafeAreaInsets();
  // Keep the dock background edge to edge. Pad its buttons only once.
  const insetScript = `document.documentElement.style.setProperty("--native-bottom","${bottom}px");true;`;
  useEffect(() => {
    web.current?.injectJavaScript(insetScript);
  }, [insetScript]);
  async function onMessage(event) {
    const message = event.nativeEvent.data;
    if (message === "theme:dark" || message === "theme:light") {
      setDark(message === "theme:dark");
      return;
    }
    if (message !== "van" || !feedHost?.startsWith("https://")) return;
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
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={[styles.page, dark && styles.dark]}
    >
      <StatusBar barStyle={dark ? "light-content" : "dark-content"} />
      <WebView
        ref={web}
        contentInsetAdjustmentBehavior="never"
        injectedJavaScript={insetScript}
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
