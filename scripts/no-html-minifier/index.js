// Docusaurus always loads html-minifier-terser, which has open advisories and no fixed release.
// Minifying made the pages 1.6 % smaller once compressed, so they are published as built instead.
exports.minify = (html) => html;
