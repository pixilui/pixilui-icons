/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-resize-handle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-resize-handle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-resize-handle .f{animation:pxi-resize-handle-f 1s}@keyframes pxi-resize-handle-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.72)}38%{transform:scale(.72);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1.05)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-resize-handle .a{animation:pxi-resize-handle-a 1s}@keyframes pxi-resize-handle-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-5px,-5px) scale(.8)}38%{transform:translate(-5px,-5px) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translate(1px,1px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-resize-handle .b{animation:pxi-resize-handle-b 1s}@keyframes pxi-resize-handle-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-5px,-5px)}40%{transform:translate(-5px,-5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(1.2px,1.2px)}86%{transform:none}}}.pxi-resize-handle .f{transform-box:view-box;transform-origin:3.25px 3.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconResizeHandle = forwardRef(function IconResizeHandle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-resize-handle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-resize-handle ${className}` : "pxi pxi-resize-handle",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M20.75 7.5L20.75 7.5A4.25 4.25 0 0 0 16.5 3.25L8 3.25A4.75 4.75 0 0 0 3.25 8L3.25 16.5A4.25 4.25 0 0 0 7.5 20.75L7.5 20.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M21 12L12 21" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M21 17L17 21" })
        ]
      }
    )
  ] });
});
export {
  IconResizeHandle
};
