/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-compile{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-compile *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compile .c{animation:pxi-compile-c 1.1s}@keyframes pxi-compile-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-.8px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(6px) scale(.6);opacity:0}35%{transform:translateY(-4px) scale(1);opacity:0}62%{transform:translateY(-4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{opacity:1}86%{transform:translateY(.5px)}97%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compile .b{animation:pxi-compile-b 1.1s}@keyframes pxi-compile-b{0%,26%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(.9px) scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-.4px) scale(.98,1.04)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compile .i{animation:pxi-compile-i 1.1s}@keyframes pxi-compile-i{0%,26%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:scale(1,0)}42%{transform:scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1,1.2)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-compile .o{animation:pxi-compile-o 1.1s}@keyframes pxi-compile-o{0%,28%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:scale(0)}48%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.2)}86%{transform:none}}}.pxi-compile .b{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCompile = forwardRef(function IconCompile2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-compile", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-compile ${className}` : "pxi pxi-compile",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { className: "l", d: "M9 2.9L6.68 5.22A0.4 0.4 0 0 0 6.68 5.78L9 8.1" }),
            /* @__PURE__ */ jsx("path", { d: "M13 2.25L11 8.75" }),
            /* @__PURE__ */ jsx("path", { className: "r", d: "M15 2.9L17.32 5.22A0.4 0.4 0 0 1 17.32 5.78L15 8.1" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 15.25A3 3 0 0 1 6 12.25L18 12.25A3 3 0 0 1 21 15.25L21 18.5A3 3 0 0 1 18 21.5L6 21.5A3 3 0 0 1 3 18.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "i", d: "M7.75 15.25V18.5M16.25 15.25V18.5" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M10.6 16.6A1.35 1.35 0 0 1 11.95 15.25L12.05 15.25A1.35 1.35 0 0 1 13.4 16.6L13.4 17.15A1.35 1.35 0 0 1 12.05 18.5L11.95 18.5A1.35 1.35 0 0 1 10.6 17.15Z" })
        ]
      }
    )
  ] });
});
export {
  IconCompile
};
