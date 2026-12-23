/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-model{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-model *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model .c{animation:pxi-model-core .6s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-model-core{from{transform:rotate(-90deg) scale(.5)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model .b{animation:pxi-model-b .5s cubic-bezier(.23,1,.32,1)}@keyframes pxi-model-b{30%{transform:scale(.94)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-model .p{animation:pxi-model-pin .34s cubic-bezier(.23,1,.32,1) calc(var(--i)*45ms)}@keyframes pxi-model-pin{40%{transform:translate(calc(var(--x)*1.8px),calc(var(--y)*1.8px))}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconModel = forwardRef(function IconModel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-model", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-model ${className}` : "pxi pxi-model",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4.25 8.5A4.25 4.25 0 0 1 8.5 4.25L15.5 4.25A4.25 4.25 0 0 1 19.75 8.5L19.75 15.5A4.25 4.25 0 0 1 15.5 19.75L8.5 19.75A4.25 4.25 0 0 1 4.25 15.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "0", "--x": "0", "--y": "-1" }, d: "M9 2L9 4.25" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "1", "--x": "0", "--y": "-1" }, d: "M15 2L15 4.25" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "2", "--x": "1", "--y": "0" }, d: "M22 9L19.75 9" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "3", "--x": "1", "--y": "0" }, d: "M19.75 15L22 15" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "4", "--x": "0", "--y": "1" }, d: "M15 19.75L15 22" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "5", "--x": "0", "--y": "1" }, d: "M9 19.75L9 22" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "6", "--x": "-1", "--y": "0" }, d: "M4.25 15L2 15" }),
          /* @__PURE__ */ jsx("path", { className: "p", style: { "--i": "7", "--x": "-1", "--y": "0" }, d: "M4.25 9L2 9" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M8.75 10.65A1.9 1.9 0 0 1 10.65 8.75L13.35 8.75A1.9 1.9 0 0 1 15.25 10.65L15.25 13.35A1.9 1.9 0 0 1 13.35 15.25L10.65 15.25A1.9 1.9 0 0 1 8.75 13.35Z" })
        ]
      }
    )
  ] });
});
export {
  IconModel
};
