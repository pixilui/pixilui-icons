/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-barcode-scan{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-barcode-scan *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-barcode-scan .l{animation:pxi-barcode-scan-l 1.05s}@keyframes pxi-barcode-scan-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-6px) scale(.85,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(6px) scale(.85,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateY(-.6px)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-barcode-scan .b{animation:pxi-barcode-scan-b .7s calc(var(--i)*50ms)}@keyframes pxi-barcode-scan-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(1,.45);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1,1.25)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-barcode-scan .f{animation:pxi-barcode-scan-f 1.05s}@keyframes pxi-barcode-scan-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.86);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.08)}80%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBarcodeScan = forwardRef(function IconBarcodeScan2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-barcode-scan", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsxs(
      "svg",
      {
        ref,
        viewBox: "0 0 24 24",
        width: size,
        height: size,
        fill: "none",
        stroke: "currentColor",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": named ? void 0 : true,
        role: named ? "img" : void 0,
        ...props,
        "data-pxi-still": still ? "" : void 0,
        className: className ? `pxi pxi-barcode-scan ${className}` : "pxi pxi-barcode-scan",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M7.5 8L7.5 16" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M10.5 8L10.5 16" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "2" }, d: "M13.5 8L13.5 16" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "3" }, d: "M16.5 8L16.5 16" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M2 12H22" })
        ]
      }
    )
  ] });
});
export {
  IconBarcodeScan
};
