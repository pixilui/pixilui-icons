/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-rate-limited{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rate-limited *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rate-limited .b{animation:pxi-rate-limited-b 1.15s}@keyframes pxi-rate-limited-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateX(1.2px) scale(.85,1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateX(.2px) scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(10.5px)}100%{transform:translateX(10.5px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rate-limited .a{animation:pxi-rate-limited-a 1.15s}@keyframes pxi-rate-limited-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translateX(4px) scale(.9,1.08);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(3.2px) scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(5.7px)}100%{transform:translateX(5.7px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rate-limited .c{animation:pxi-rate-limited-c 1.15s}@keyframes pxi-rate-limited-c{0%,20%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateX(5px);opacity:0}43%{transform:translateX(-21px);opacity:0}56%{transform:translateX(-21px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{opacity:1}84%{transform:translateX(-15.9px)}100%{transform:translateX(-16.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rate-limited .g{animation:pxi-rate-limited-g 1.15s}@keyframes pxi-rate-limited-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(2.4px)}30%{transform:translateY(2.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(-1px)}52%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(.4px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rate-limited .h{animation:pxi-rate-limited-h 1.15s}@keyframes pxi-rate-limited-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-2.4px)}30%{transform:translateY(-2.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(1px)}52%{transform:translateY(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.4px)}88%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRateLimited = forwardRef(function IconRateLimited2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-rate-limited", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-rate-limited ${className}` : "pxi pxi-rate-limited",
        children: [
          /* @__PURE__ */ jsx("path", { className: "g", d: "M14.5 2.75V7.5" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M14.5 16.5V21.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2 12a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.7 12a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M18.2 12a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconRateLimited
};
