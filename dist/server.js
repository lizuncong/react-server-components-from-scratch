"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const server_1 = require("react-dom/server");
const express_1 = __importDefault(require("express"));
const path_1 = require("path");
const layout_1 = __importDefault(require("./layout"));
const app = (0, express_1.default)();
app.use(express_1.default.static("./dist"));
app.get("/:page", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log('req.....', req.params);
    const mod = yield Promise.resolve(`${(0, path_1.join)(process.cwd(), "dist", "pages", req.params.page)}`).then(s => __importStar(require(s)));
    const Page = mod.default;
    const reactTree = yield createReactTree(react_1.default.createElement(layout_1.default, { bgColor: req.params.page === "list" ? "white" : "black" },
        react_1.default.createElement(Page, Object.assign({}, req.query))));
    if (req.query.jsx === "") {
        res.end(JSON.stringify(reactTree, escapeJsx));
        return;
    }
    const html = `${(0, server_1.renderToString)(reactTree)}
  <script>
  window.__initialMarkup=\`${JSON.stringify(reactTree, escapeJsx)}\`;
  </script>
  <script src="/client.js" type="module"></script>`;
    res.end(html);
}));
const createReactTree = (jsx) => __awaiter(void 0, void 0, void 0, function* () {
    if (!jsx) {
        return;
    }
    if (["string", "boolean", "number"].includes(typeof jsx)) {
        return jsx;
    }
    if (Array.isArray(jsx)) {
        return yield Promise.all(jsx.map(createReactTree));
    }
    if (typeof jsx === "object" && jsx !== null) {
        if (jsx.$$typeof === Symbol.for("react.element")) {
            if (typeof jsx.type === "string") {
                return Object.assign(Object.assign({}, jsx), { props: yield createReactTree(jsx.props) });
            }
            if (typeof jsx.type === "function") {
                const Component = jsx.type;
                const props = jsx.props;
                const renderedComponent = yield Component(props);
                return yield createReactTree(renderedComponent);
            }
        }
        return Object.fromEntries(yield Promise.all(Object.entries(jsx).map(([key, value]) => __awaiter(void 0, void 0, void 0, function* () {
            return [
                key,
                yield createReactTree(value),
            ];
        }))));
    }
});
const escapeJsx = (key, value) => {
    if (value === Symbol.for("react.element")) {
        return "$";
    }
    return value;
};
app.listen(3000, () => {
    console.log("Listening on 3000!");
});
