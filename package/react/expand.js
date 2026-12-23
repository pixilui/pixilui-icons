/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-expand{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-expand *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-expand .a{animation:pxi-expand-a .6s}@keyframes pxi-expand-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translate(calc(var(--s)*2.6px),calc(var(--s)*-2.6px))}65%{transform:translate(calc(var(--s)*-.6px),calc(var(--s)*.6px));animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconExpand = forwardRef(function IconExpand2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-expand", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-expand ${className}` : "pxi pxi-expand",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--s": "1" }, d: "M14.5 3.25L19.75 3.25A1 1 0 0 1 20.75 4.25L20.75 9.5M20.5 3.5L14 10" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--s": "-1" }, d: "M9.5 20.75L4.25 20.75A1 1 0 0 1 3.25 19.75L3.25 14.5M3.5 20.5L10 14" })
        ]
      }
    )
  ] });
});
export {
  IconExpand
};
