/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-overfitting{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-overfitting *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-overfitting .c{animation:pxi-overfitting-c 1.1s}@keyframes pxi-overfitting-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1,.05)}32%{transform:scale(1,.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:scale(1,.88)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-overfitting .d{animation:pxi-overfitting-d .76s calc(var(--i)*60ms)}@keyframes pxi-overfitting-d{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-1.4px) scale(1.24);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(.4px) scale(.92)}100%{transform:none}}}.pxi-overfitting .c{transform-box:view-box;transform-origin:12px 11.4px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconOverfitting = forwardRef(function IconOverfitting2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-overfitting", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-overfitting ${className}` : "pxi pxi-overfitting",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M4 15.5C6.2 15.5 6.4 7.25 8.6 7.25C10.8 7.25 10.8 15.75 13 15.75C15.2 15.75 15 6.75 17.2 6.75C19.2 6.75 18.8 14.5 20.4 14.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M2.45 15.5a1.55 1.55 0 1 1 3.1 0a1.55 1.55 0 1 1 -3.1 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M7.05 7.25a1.55 1.55 0 1 1 3.1 0a1.55 1.55 0 1 1 -3.1 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M11.45 15.75a1.55 1.55 0 1 1 3.1 0a1.55 1.55 0 1 1 -3.1 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "3" }, d: "M15.65 6.75a1.55 1.55 0 1 1 3.1 0a1.55 1.55 0 1 1 -3.1 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "4" }, d: "M18.85 14.5a1.55 1.55 0 1 1 3.1 0a1.55 1.55 0 1 1 -3.1 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconOverfitting
};
