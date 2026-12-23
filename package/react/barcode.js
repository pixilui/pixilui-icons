/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-barcode{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-barcode *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-barcode .l{animation:pxi-barcode-l .95s}@keyframes pxi-barcode-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-barcode .b{animation:pxi-barcode-b .56s calc(var(--i)*55ms)}@keyframes pxi-barcode-b{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1,1.06)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBarcode = forwardRef(function IconBarcode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-barcode", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-barcode ${className}` : "pxi pxi-barcode",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M3.25 5L3.25 19" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M6.5 5L6.5 19" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "2" }, d: "M10.25 5L10.25 19" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "3" }, d: "M13.75 5L13.75 19" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "4" }, d: "M17.5 5L17.5 19" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "5" }, d: "M20.75 5L20.75 19" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M1.75 12H22.25" })
        ]
      }
    )
  ] });
});
export {
  IconBarcode
};
