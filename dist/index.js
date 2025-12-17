"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("react-dom/client");
const revive = (k, v) => {
    if (v === "$") {
        return Symbol.for("react.element");
    }
    return v;
};
// @ts-ignore
const markup = JSON.parse(window.__initialMarkup, revive);
const root = (0, client_1.hydrateRoot)(document, markup);
const navigate = (to) => {
    fetch(`${to}&jsx`)
        .then((r) => r.text())
        .then((data) => {
        root.render(JSON.parse(data, revive));
    });
};
window.addEventListener("click", (e) => {
    console.log(e.target);
    if (e.target.tagName !== "A")
        return;
    e.preventDefault();
    window.history.pushState(null, null, e.target.href);
    navigate(e.target.href);
});
