/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-building{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-building *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-building .b{animation:pxi-building-b .9s}@keyframes pxi-building-b{0%,6%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.03,.5)}28%{transform:scale(1.03,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(.99,1.05)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-building .d{animation:pxi-building-d .9s}@keyframes pxi-building-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1,.3)}34%{transform:scale(1,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1,1.12)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-building .w{animation:pxi-building-w .9s}@keyframes pxi-building-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(.2);opacity:0}11%,46%{transform:scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}57%{transform:scale(1.5)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-building .x{animation:pxi-building-x .9s}@keyframes pxi-building-x{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}9%{transform:scale(.2);opacity:0}10%,52%{transform:scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}63%{transform:scale(1.5)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-building .y{animation:pxi-building-y .9s}@keyframes pxi-building-y{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{transform:scale(.2);opacity:0}9%,58%{transform:scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{opacity:1}69%{transform:scale(1.5)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-building .z{animation:pxi-building-z .9s}@keyframes pxi-building-z{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}7%{transform:scale(.2);opacity:0}8%,64%{transform:scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{opacity:1}75%{transform:scale(1.5)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-building .u{animation:pxi-building-u .9s}@keyframes pxi-building-u{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}6%{transform:scale(.2);opacity:0}7%,70%{transform:scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{opacity:1}81%{transform:scale(1.5)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-building .v{animation:pxi-building-v .9s}@keyframes pxi-building-v{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}5%{transform:scale(.2);opacity:0}6%,76%{transform:scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{opacity:1}87%{transform:scale(1.5)}98%{transform:none}}}.pxi-building .b{transform-box:view-box;transform-origin:12px 21.5px}.pxi-building .d{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBuilding = forwardRef(function IconBuilding2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-building", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-building ${className}` : "pxi pxi-building",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M4.25 6A3.5 3.5 0 0 1 7.75 2.5L16.25 2.5A3.5 3.5 0 0 1 19.75 6L19.75 18A3.5 3.5 0 0 1 16.25 21.5L7.75 21.5A3.5 3.5 0 0 1 4.25 18Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M9.5 21.5V18.75A1.5 1.5 0 0 1 11 17.25H13A1.5 1.5 0 0 1 14.5 18.75V21.5" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M8.25 14L9.25 14" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M14.75 14L15.75 14" }),
          /* @__PURE__ */ jsx("path", { className: "y", d: "M14.75 10.5L15.75 10.5" }),
          /* @__PURE__ */ jsx("path", { className: "z", d: "M8.25 10.5L9.25 10.5" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M8.25 7L9.25 7" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M14.75 7L15.75 7" })
        ]
      }
    )
  ] });
});
export {
  IconBuilding
};
