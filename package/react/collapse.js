/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-collapse{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-collapse *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-collapse .a{animation:pxi-collapse-a .6s}@keyframes pxi-collapse-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translate(calc(var(--s)*2.2px),calc(var(--s)*2.2px))}65%{transform:translate(calc(var(--s)*-.6px),calc(var(--s)*-.6px));animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCollapse = forwardRef(function IconCollapse2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-collapse", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-collapse ${className}` : "pxi pxi-collapse",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--s": "1" }, d: "M10.25 4L10.25 9.25A1 1 0 0 1 9.25 10.25L4 10.25M10 10L3.25 3.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--s": "-1" }, d: "M13.75 20L13.75 14.75A1 1 0 0 1 14.75 13.75L20 13.75M14 14L20.75 20.75" })
        ]
      }
    )
  ] });
});
export {
  IconCollapse
};
