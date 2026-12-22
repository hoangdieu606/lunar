import { registerRootComponent } from "expo";
import React from "react";
import { ActivityIndicator, StyleSheet } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";
import html from "./calendar.generated";

// Stable storage origin for local reminders. The document itself is bundled.
const source = { html, baseUrl: "https://lich-viet.invalid/" };

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.page}>
        <WebView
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
