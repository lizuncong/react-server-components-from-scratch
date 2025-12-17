"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const Layout = ({ children, bgColor }) => {
    return (react_1.default.createElement("html", { lang: "en" },
        react_1.default.createElement("head", null,
            react_1.default.createElement("meta", { charSet: "utf-8" }),
            react_1.default.createElement("title", null, "Teju RSC"),
            react_1.default.createElement("link", { rel: "stylesheet", href: "/main.css" })),
        react_1.default.createElement("body", { style: {
                backgroundColor: bgColor,
                color: bgColor === "black" ? "white" : "black",
                transition: "all .3s ease",
            } },
            react_1.default.createElement("header", null,
                react_1.default.createElement("span", { className: "logo", key: "span" }, "\uD83D\uDC36"),
                react_1.default.createElement("a", { href: "/list?test" }, "RSC Thingy"),
                react_1.default.createElement("div", null,
                    react_1.default.createElement("input", { placeholder: "Your name is...", type: "text" }),
                    react_1.default.createElement("span", null,
                        react_1.default.createElement("strong", null, "Server time:"),
                        " ",
                        Intl.DateTimeFormat("de-DE", {
                            hour12: true,
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit",
                        }).format(Date.now())))),
            react_1.default.createElement("main", null, children))));
};
exports.default = Layout;
