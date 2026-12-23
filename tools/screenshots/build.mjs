// Runs the screenshot harness's webpack config programmatically (no webpack-cli dependency).
import webpack from "webpack";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const config = require(path.join(__dirname, "webpack.config.js"));

webpack(config, (err, stats) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    if (stats.hasErrors()) {
        console.error(stats.toString({ colors: false, errorDetails: true }));
        process.exit(1);
    }
    console.log(stats.toString({ colors: false, chunks: false, modules: false }));
});
