// exceljs pulls in a vendored uuid@8 whose conditional "exports" map has no "browser" key, only
// "node" and a top-level "default" (the ESM-only esm-browser build); jest-environment-jsdom does
// not request the "node" condition by default, so plain `require("uuid")` resolves to that ESM
// build and fails to parse under Jest's CJS transform. Forcing the "node" condition here fixes
// resolution back to uuid's CJS build, same as Jest's own documented workaround for this.
module.exports = {
    ...require("../../../jest.base.config.js"),
    rootDir: __dirname,
    testEnvironmentOptions: { customExportConditions: ["node"] },
};
