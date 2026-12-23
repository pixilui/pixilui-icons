/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-minify{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-minify *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minify .c{animation:pxi-minify-c 1s}@keyframes pxi-minify-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.24,1.14)}30%{transform:scale(1.24,1.14);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:scale(.55,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.06)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minify .a{animation:pxi-minify-a 1s}@keyframes pxi-minify-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-1.6px)}30%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateX(3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(-.5px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minify .b{animation:pxi-minify-b 1s}@keyframes pxi-minify-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(1.6px)}30%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(.5px)}86%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMinify = forwardRef(function IconMinify2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-minify", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-minify ${className}` : "pxi pxi-minify",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M10 7.5C8.6 7.5 9 11.6 7.8 12C9 12.4 8.6 16.5 10 16.5" }),
            /* @__PURE__ */ jsx("path", { d: "M14 7.5C15.4 7.5 15 11.6 16.2 12C15 12.4 15.4 16.5 14 16.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M1.5 12L4.4 12M2.7 9.8L4.62 11.72A0.4 0.4 0 0 1 4.62 12.28L2.7 14.2" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M22.5 12L19.6 12M21.3 9.8L19.38 11.72A0.4 0.4 0 0 0 19.38 12.28L21.3 14.2" })
        ]
      }
    )
  ] });
});
export {
  IconMinify
};
