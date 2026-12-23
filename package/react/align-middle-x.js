/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-align-middle-x{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-align-middle-x *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-middle-x .a{animation:pxi-align-middle-x-a .9s}@keyframes pxi-align-middle-x-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-middle-x .b{animation:pxi-align-middle-x-b .9s}@keyframes pxi-align-middle-x-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(-4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-middle-x .l{animation:pxi-align-middle-x-l .9s}@keyframes pxi-align-middle-x-l{0%,60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1,1.1)}94%{transform:none}}}.pxi-align-middle-x .l{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAlignMiddleX = forwardRef(function IconAlignMiddleX2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-align-middle-x", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-align-middle-x ${className}` : "pxi pxi-align-middle-x",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 2.5L12 5M12 10.25L12 13.75M12 19L12 21.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4 6.9A1.9 1.9 0 0 1 5.9 5L18.1 5A1.9 1.9 0 0 1 20 6.9L20 8.35A1.9 1.9 0 0 1 18.1 10.25L5.9 10.25A1.9 1.9 0 0 1 4 8.35Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7 15.65A1.9 1.9 0 0 1 8.9 13.75L15.1 13.75A1.9 1.9 0 0 1 17 15.65L17 17.1A1.9 1.9 0 0 1 15.1 19L8.9 19A1.9 1.9 0 0 1 7 17.1Z" })
        ]
      }
    )
  ] });
});
export {
  IconAlignMiddleX
};
