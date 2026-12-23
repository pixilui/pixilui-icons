/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file-copy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-copy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-copy .a{animation:pxi-file-copy-a .9s}@keyframes pxi-file-copy-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translate(-4px,3.4px) scale(.96)}32%{transform:translate(-4px,3.4px) scale(.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translate(1.6px,-1.6px) scale(1.04)}76%{transform:translate(-.2px,.2px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-copy .b{animation:pxi-file-copy-b .9s}@keyframes pxi-file-copy-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translate(1.4px,-.6px)}32%{transform:translate(1.4px,-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translate(-1.2px,1px)}76%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFileCopy = forwardRef(function IconFileCopy2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-file-copy", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-file-copy ${className}` : "pxi pxi-file-copy",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.5 6A3.5 3.5 0 0 1 12 2.5L15.09 2.5A1 1 0 0 1 15.79 2.79L20.46 7.46A1 1 0 0 1 20.75 8.16L20.75 13.5A3.5 3.5 0 0 1 17.25 17L12 17A3.5 3.5 0 0 1 8.5 13.5ZM15.25 2.75L15.25 6.4A1.6 1.6 0 0 0 16.85 8L20.5 8" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5.25 7A3.4 3.4 0 0 0 3.25 10.1V17.75A3.75 3.75 0 0 0 7 21.5H14.25A3.4 3.4 0 0 0 17 20.25" })
        ]
      }
    )
  ] });
});
export {
  IconFileCopy
};
