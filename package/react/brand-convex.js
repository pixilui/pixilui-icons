/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-convex{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-convex *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-convex .w{animation:pxi-brand-convex-w 1.2s}@keyframes pxi-brand-convex-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-14deg) scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(372deg) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(357deg) scale(1)}96%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}}.pxi-brand-convex .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-convex path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-convex path{fill:#EE342F}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandConvex = forwardRef(function IconBrandConvex2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-convex", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-convex ${className}` : "pxi pxi-brand-convex",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M14.58 17.76C17.48 17.44 20.22 15.89 21.73 13.31C21.02 19.7 14.02 23.74 8.32 21.26A2.89 2.89 0 0 1 7.03 20.17C5.75 18.15 5.33 15.59 5.93 13.26C7.66 16.25 11.18 18.08 14.58 17.76M5.82 11.39C4.65 14.11 4.6 17.3 6.04 19.92C.96 16.1 1.01 7.91 5.98 4.13A2.87 2.87 0 0 1 7.56 3.54C9.91 3.41 12.3 4.32 13.98 6.02C10.57 6.05 7.25 8.24 5.82 11.39M15.62 6.86C13.9 4.46 11.21 2.83 8.26 2.78C13.96 .19 20.97 4.38 21.74 10.59A3 3 0 0 1 21.46 12.27C20.39 14.43 18.42 16.11 16.11 16.73C17.8 13.59 17.59 9.76 15.62 6.86" })
      }
    )
  ] });
});
export {
  IconBrandConvex
};
