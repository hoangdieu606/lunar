// The sample layouts share the calendar shell. Limit utilities to their content.
module.exports = {
  content: [
    "./src/{numbers,sign-articles,sky-reading,destiny,cards,oracle}.js",
  ],
  corePlugins: { preflight: false },
  important: ".template",
};
