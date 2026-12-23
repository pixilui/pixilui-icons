/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-wink{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-wink *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wink .f{animation:pxi-wink-f 1s}@keyframes pxi-wink-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(-1px) rotate(20deg)}56%{transform:translateY(-1px) rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(.4px) rotate(-5deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wink .b{animation:pxi-wink-b 1s}@keyframes pxi-wink-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-1.2px) scale(1,1.5);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(.6px) scale(1.35,.15)}50%{transform:translateY(.6px) scale(1.35,.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateY(-.5px) scale(1.05,1.2)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wink .a{animation:pxi-wink-a 1s}@keyframes pxi-wink-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateY(-.8px) scale(1.19)}52%{transform:translateY(-.8px) scale(1.19);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wink .m{animation:pxi-wink-m 1s}@keyframes pxi-wink-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(.8px) rotate(-6deg) scale(1.15,1.2)}52%{transform:translateX(.8px) rotate(-6deg) scale(1.15,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}}.pxi-wink .f{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWink = forwardRef(function IconWink2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-wink", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-wink ${className}` : "pxi pxi-wink",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.75 8.6V10" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13.75 9.9A1.75 1.75 0 0 1 17 9.9" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M8 14.25A4.9 4.9 0 0 0 16.4 13.6" })
        ] })
      }
    )
  ] });
});
export {
  IconWink
};
