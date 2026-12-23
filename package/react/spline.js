/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-spline{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-spline *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spline .c{animation:pxi-spline-c 1.05s}@keyframes pxi-spline-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1,-.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1,1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:scale(1,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spline .a{animation:pxi-spline-a 1.05s}@keyframes pxi-spline-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-7.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(1.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(-.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spline .b{animation:pxi-spline-b 1.05s}@keyframes pxi-spline-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(7.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(-1.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-spline .c{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSpline = forwardRef(function IconSpline2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-spline", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-spline ${className}` : "pxi pxi-spline",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M4.75 17C4.75 9 19.25 15 19.25 7" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.75 18.2A1.2 1.2 0 0 1 3.95 17L5.55 17A1.2 1.2 0 0 1 6.75 18.2L6.75 19.8A1.2 1.2 0 0 1 5.55 21L3.95 21A1.2 1.2 0 0 1 2.75 19.8Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17.25 4.2A1.2 1.2 0 0 1 18.45 3L20.05 3A1.2 1.2 0 0 1 21.25 4.2L21.25 5.8A1.2 1.2 0 0 1 20.05 7L18.45 7A1.2 1.2 0 0 1 17.25 5.8Z" })
        ]
      }
    )
  ] });
});
export {
  IconSpline
};
