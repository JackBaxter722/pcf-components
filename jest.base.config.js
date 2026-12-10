// Shared Jest config (ts-jest + jsdom, per docs/reference-analysis.md). Each package's
// jest.config.js spreads this and sets rootDir.
module.exports = {
    preset: "ts-jest",
    testEnvironment: "jsdom",
    testMatch: ["<rootDir>/**/__tests__/**/*.test.ts?(x)"],
    modulePathIgnorePatterns: ["<rootDir>/out/"],
    transform: {
        "^.+\\.tsx?$": [
            "ts-jest",
            {
                diagnostics: false,
                tsconfig: {
                    module: "commonjs",
                    target: "es2019",
                    jsx: "react",
                    esModuleInterop: true,
                    skipLibCheck: true,
                },
            },
        ],
    },
};
