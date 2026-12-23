/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-drag-handle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-drag-handle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drag-handle .r{animation:pxi-drag-handle-r 1.1s}@keyframes pxi-drag-handle-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.6px) scale(1.02,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-4.2px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(3.4px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translateY(3.8px) rotate(1deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}80%{transform:translateY(-.4px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drag-handle .d{animation:pxi-drag-handle-d 1.1s}@keyframes pxi-drag-handle-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:scale(1.1)}60%{transform:scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-drag-handle .l{animation:pxi-drag-handle-l 1.1s}@keyframes pxi-drag-handle-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateX(-.6px) scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateX(.6px) scale(1.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-drag-handle .l{transform-box:view-box;transform-origin:13px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDragHandle = forwardRef(function IconDragHandle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-drag-handle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-drag-handle ${className}` : "pxi pxi-drag-handle",
        children: /* @__PURE__ */ jsxs("g", { className: "r", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 10.5A3.75 3.75 0 0 1 6 6.75L18 6.75A3.75 3.75 0 0 1 21.75 10.5L21.75 13.5A3.75 3.75 0 0 1 18 17.25L6 17.25A3.75 3.75 0 0 1 2.25 13.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M5.95 9.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.25 9.4L6.26 9.4M5.95 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.25 12L6.26 12M5.95 14.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.25 14.6L6.26 14.6M8.7 9.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 9.4L9.01 9.4M8.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 12L9.01 12M8.7 14.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 14.6L9.01 14.6" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M13 12H17.75" })
        ] })
      }
    )
  ] });
});
export {
  IconDragHandle
};
