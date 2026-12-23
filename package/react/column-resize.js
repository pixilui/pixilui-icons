/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-column-resize{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-column-resize *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-column-resize .d{animation:pxi-column-resize-d 1.1s}@keyframes pxi-column-resize-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-column-resize .l{animation:pxi-column-resize-l 1.1s}@keyframes pxi-column-resize-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-.4px) scale(.45,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-column-resize .r{animation:pxi-column-resize-r 1.1s}@keyframes pxi-column-resize-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(.4px) scale(.45,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-column-resize .l{transform-box:view-box;transform-origin:1.75px 12px}.pxi-column-resize .r{transform-box:view-box;transform-origin:22.25px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconColumnResize = forwardRef(function IconColumnResize2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-column-resize", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-column-resize ${className}` : "pxi pxi-column-resize",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", d: "M10.25 3V21M13.75 3V21" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6.5 12L2 12M4.35 9.4L2.39 11.36A0.9 0.9 0 0 0 2.39 12.64L4.35 14.6" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M17.5 12L22 12M19.65 9.4L21.61 11.36A0.9 0.9 0 0 1 21.61 12.64L19.65 14.6" })
        ]
      }
    )
  ] });
});
export {
  IconColumnResize
};
