const { withAppBuildGradle, withGradleProperties } = require("expo/config-plugins");

module.exports = function withAndroidRelease(config) {
  config = withGradleProperties(config, (config) => {
    const flags = {
      "android.enableMinifyInReleaseBuilds": "true",
      "android.enableShrinkResourcesInReleaseBuilds": "true",
      "expo.gif.enabled": "false",
      "expo.webp.enabled": "false",
    };
    config.modResults = config.modResults.filter((row) => !Object.hasOwn(flags, row.key));
    for (const [key, value] of Object.entries(flags))
      config.modResults.push({ type: "property", key, value });
    return config;
  });
  return withAppBuildGradle(config, (config) => {
    // Sign the final AAB separately. Never use Expo's test key for release.
    config.modResults.contents = config.modResults.contents.replace(
      /(\brelease\s*\{\s*(?:\/\/[^\n]*\n\s*)*)signingConfig signingConfigs\.debug\b/,
      "$1signingConfig null",
    );
    return config;
  });
};
