/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sunset{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sunset *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sunset .s{animation:pxi-sunset-s 1.1s}@keyframes pxi-sunset-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translateY(4px) scale(.8,.02)}42%{transform:translateY(4px) scale(.8,.02);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-1px) scale(1.08,1.12)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sunset .r{animation:pxi-sunset-r 1.1s}@keyframes pxi-sunset-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(4px) scale(1,0)}52%{transform:translateY(4px) scale(1,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.8px) scale(1,1.3)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sunset .q{animation:pxi-sunset-q 1.1s}@keyframes pxi-sunset-q{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(5px) scale(.4);opacity:0}46%{transform:translateY(5px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}74%{transform:translateY(-.8px) scale(1.12)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sunset .l{animation:pxi-sunset-l 1.1s}@keyframes pxi-sunset-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:scale(1.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(.8,1)}86%{transform:none}}}.pxi-sunset .s{transform-box:view-box;transform-origin:12px 13.75px}.pxi-sunset .r{transform-box:view-box;transform-origin:12px 6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSunset = forwardRef(function IconSunset2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sunset", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sunset ${className}` : "pxi pxi-sunset",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M2.5 17.5H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M7 13.75A5 5 0 0 1 17 13.75" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M8 21H16" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M12 2.5V6" }),
          /* @__PURE__ */ jsx("path", { className: "q", d: "M4.4 7.5L6.4 9.5M19.6 7.5L17.6 9.5" })
        ]
      }
    )
  ] });
});
export {
  IconSunset
};
