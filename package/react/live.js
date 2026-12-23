/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-live{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-live *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-live .c{animation:pxi-live-c .9s}@keyframes pxi-live-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1.3)}48%{transform:scale(.95)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-live .a{animation:pxi-live-a .9s}@keyframes pxi-live-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(1.5px);opacity:0}15%,18%{transform:translateX(-3px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{opacity:1}46%{transform:translateX(.7px) scale(1.05)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-live .b{animation:pxi-live-b .9s}@keyframes pxi-live-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(-1.5px);opacity:0}15%,18%{transform:translateX(3px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{opacity:1}46%{transform:translateX(-.7px) scale(1.05)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-live .d{animation:pxi-live-d .9s}@keyframes pxi-live-d{0%,6%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(1.5px);opacity:0}21%,34%{transform:translateX(-3.6px) scale(.65);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}64%{transform:translateX(.8px) scale(1.04)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-live .e{animation:pxi-live-e .9s}@keyframes pxi-live-e{0%,6%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(-1.5px);opacity:0}21%,34%{transform:translateX(3.6px) scale(.65);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}64%{transform:translateX(-.8px) scale(1.04)}86%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLive = forwardRef(function IconLive2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-live", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-live ${className}` : "pxi pxi-live",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.75 12a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M15.85 7.73A5.75 5.75 0 0 1 15.85 16.27" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.15 16.27A5.75 5.75 0 0 1 8.15 7.73" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M18.36 4.94A9.5 9.5 0 0 1 18.36 19.06" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M5.64 19.06A9.5 9.5 0 0 1 5.64 4.94" })
        ]
      }
    )
  ] });
});
export {
  IconLive
};
