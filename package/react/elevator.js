/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-elevator{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-elevator *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-elevator .m{animation:pxi-elevator-m 1.15s}@keyframes pxi-elevator-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(-6.2px)}50%{transform:translateX(-6.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateX(.5px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-elevator .n{animation:pxi-elevator-n 1.15s}@keyframes pxi-elevator-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(6.2px)}50%{transform:translateX(6.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateX(-.5px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-elevator .u{animation:pxi-elevator-u 1.15s}@keyframes pxi-elevator-u{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.6);opacity:0}30%,56%{transform:translate(4.5px,6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{opacity:1}84%{transform:translate(0,-1.4px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-elevator .d{animation:pxi-elevator-d 1.15s}@keyframes pxi-elevator-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.6);opacity:0}30%,56%{transform:translate(-4.5px,-6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{opacity:1}84%{transform:translate(0,1.4px)}96%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconElevator = forwardRef(function IconElevator2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-elevator", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-elevator ${className}` : "pxi pxi-elevator",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3 6.5A4 4 0 0 1 7 2.5L17 2.5A4 4 0 0 1 21 6.5L21 17.5A4 4 0 0 1 17 21.5L7 21.5A4 4 0 0 1 3 17.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M12 2.5V21.5" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M12 2.5V21.5" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M5.7 13.2L7.12 11.54A0.5 0.5 0 0 1 7.88 11.54L9.3 13.2" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M14.7 11L16.12 12.66A0.5 0.5 0 0 0 16.88 12.66L18.3 11" })
        ]
      }
    )
  ] });
});
export {
  IconElevator
};
