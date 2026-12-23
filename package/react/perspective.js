/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-perspective{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-perspective *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-perspective .b{animation:pxi-perspective-b 1s}@keyframes pxi-perspective-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(.12,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.06,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(.97,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-perspective .g{animation:pxi-perspective-g 1s}@keyframes pxi-perspective-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(.12,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.06,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(.97,1)}94%{transform:none}}}.pxi-perspective .b{transform-box:view-box;transform-origin:12px 12px}.pxi-perspective .g{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPerspective = forwardRef(function IconPerspective2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-perspective", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-perspective ${className}` : "pxi pxi-perspective",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 7.64A1.4 1.4 0 0 1 4.11 6.27L18.59 3.25A2 2 0 0 1 21 5.21L21 18.79A2 2 0 0 1 18.59 20.75L4.11 17.73A1.4 1.4 0 0 1 3 16.36Z" }),
          /* @__PURE__ */ jsx("path", { className: "g", d: "M3 12H21M12 4.8V19.2" })
        ]
      }
    )
  ] });
});
export {
  IconPerspective
};
