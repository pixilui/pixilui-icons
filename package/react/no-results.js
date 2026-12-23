/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-no-results{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-no-results *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-no-results .l{animation:pxi-no-results-l 1.15s}@keyframes pxi-no-results-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-1.6px,.6px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translate(2px,-1px) rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-no-results .o{animation:pxi-no-results-o 1.15s}@keyframes pxi-no-results-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:rotate(120deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-no-results .x{animation:pxi-no-results-x 1.15s}@keyframes pxi-no-results-x{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.1);opacity:0}48%{transform:rotate(-90deg) scale(.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}53%{opacity:1}72%{transform:rotate(8deg) scale(1.15)}90%{transform:none}}}.pxi-no-results .l{transform-box:view-box;transform-origin:12px 12px}.pxi-no-results .x{transform-box:view-box;transform-origin:10.75px 10.75px}.pxi-no-results .o{transform-box:view-box;transform-origin:10.75px 10.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNoResults = forwardRef(function IconNoResults2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-no-results", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-no-results ${className}` : "pxi pxi-no-results",
        children: /* @__PURE__ */ jsxs("g", { className: "l", children: [
          /* @__PURE__ */ jsx("path", { className: "o", d: "M18.33 12.36A7.75 7.75 0 0 1 16.13 16.32M13.14 18.12A7.75 7.75 0 0 1 8.61 18.2M5.56 16.51A7.75 7.75 0 0 1 3.23 12.62M3.17 9.14A7.75 7.75 0 0 1 5.37 5.18M8.36 3.38A7.75 7.75 0 0 1 12.89 3.3M15.94 4.99A7.75 7.75 0 0 1 18.27 8.88" }),
          /* @__PURE__ */ jsx("path", { d: "M16.9 16.9L21.25 21.25" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M8.45 8.45L13.05 13.05M13.05 8.45L8.45 13.05" })
        ] })
      }
    )
  ] });
});
export {
  IconNoResults
};
