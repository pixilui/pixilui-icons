/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-frame{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-frame *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-frame .a{animation:pxi-frame-a .9s}@keyframes pxi-frame-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(-5px);opacity:0}21%,24%{transform:translateY(-7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{opacity:1}50%{transform:translateY(1.6px)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-frame .b{animation:pxi-frame-b .9s}@keyframes pxi-frame-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(5px);opacity:0}21%,30%{transform:translateY(7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}56%{transform:translateY(-1.6px)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-frame .c{animation:pxi-frame-c .9s}@keyframes pxi-frame-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(5px);opacity:0}21%,36%{transform:translateX(7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}62%{transform:translateX(-1.6px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-frame .d{animation:pxi-frame-d .9s}@keyframes pxi-frame-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(-5px);opacity:0}21%,42%{transform:translateX(-7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}68%{transform:translateX(1.6px)}88%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFrame = forwardRef(function IconFrame2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-frame", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-frame ${className}` : "pxi pxi-frame",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7 2.5V21.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17 2.5V21.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M2.5 7H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M2.5 17H21.5" })
        ]
      }
    )
  ] });
});
export {
  IconFrame
};
