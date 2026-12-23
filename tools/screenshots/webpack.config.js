"use strict";
// Standalone bundler for the screenshot harness (tools/screenshots). Unlike the real pcf-scripts
// build, this does NOT externalize React/Fluent as platform libraries: the harness is a plain
// browser page, not a PCF control host, so React/Fluent must be bundled in directly.
const path = require("node:path");

module.exports = {
    mode: "development",
    entry: path.resolve(__dirname, "render.tsx"),
    output: {
        filename: "bundle.js",
        path: path.resolve(__dirname, "dist"),
    },
    resolve: {
        extensions: [".ts", ".tsx", ".js", ".jsx"],
        alias: {
            "react/jsx-runtime": path.resolve(__dirname, "jsx-runtime-shim.js"),
            "react/jsx-dev-runtime": path.resolve(__dirname, "jsx-runtime-shim.js"),
        },
    },
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: [
                    {
                        loader: require.resolve("babel-loader"),
                        options: {
                            sourceType: "unambiguous",
                            presets: [
                                [require.resolve("@babel/preset-env"), { targets: { esmodules: true } }],
                                require.resolve("@babel/preset-react"),
                            ],
                        },
                    },
                    { loader: require.resolve("ts-loader"), options: { transpileOnly: true } },
                ],
                exclude: /node_modules/,
            },
        ],
    },
};
