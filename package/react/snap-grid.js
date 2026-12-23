/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-snap-grid{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-snap-grid *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-snap-grid .b{animation:pxi-snap-grid-b .95s}@keyframes pxi-snap-grid-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(4px,-4px) rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translate(4.6px,-3.2px) rotate(8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translate(0,0) scale(.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.07)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-snap-grid .d{animation:pxi-snap-grid-d .95s}@keyframes pxi-snap-grid-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.6)}48%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.5)}82%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSnapGrid = forwardRef(function IconSnapGrid2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-snap-grid", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-snap-grid ${className}` : "pxi pxi-snap-grid",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", d: "M3.2 3.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM3.5 3.5L3.51 3.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M11.7 3.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 3.5L12.01 3.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M20.2 3.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM20.5 3.5L20.51 3.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M3.2 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM3.5 12L3.51 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M3.2 20.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM3.5 20.5L3.51 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M20.2 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM20.5 12L20.51 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M11.7 20.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 20.5L12.01 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M20.2 20.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM20.5 20.5L20.51 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.5 10.1A2.6 2.6 0 0 1 10.1 7.5L13.9 7.5A2.6 2.6 0 0 1 16.5 10.1L16.5 13.9A2.6 2.6 0 0 1 13.9 16.5L10.1 16.5A2.6 2.6 0 0 1 7.5 13.9Z" })
        ]
      }
    )
  ] });
});
export {
  IconSnapGrid
};
