// React 16 (what this repo targets) has no react/jsx-runtime module; some Fluent packages were
// built for the React 17+ automatic JSX runtime and import it directly. This tiny shim
// implements that runtime on top of React.createElement, purely so the screenshot harness's own
// webpack bundle (which, unlike the real PCF build, does not externalize React) can resolve it.
const React = require("react");

function jsx(type, props, key) {
    const finalProps = key === undefined ? props : Object.assign({}, props, { key });
    return React.createElement(type, finalProps);
}

module.exports = { Fragment: React.Fragment, jsx, jsxs: jsx };
