/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-crown{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-crown *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-crown .c{animation:pxi-crown-c .9s}@keyframes pxi-crown-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-3px) rotate(-9deg)}36%{transform:translateY(-3px) rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}54%{transform:translateY(1px) rotate(5deg) scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.3px) rotate(-2.5deg)}88%{transform:rotate(.6deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-crown .l{animation:pxi-crown-l .9s}@keyframes pxi-crown-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(.7,1)}46%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.4px) scale(1.06,1)}82%{transform:none}}}.pxi-crown .c{transform-box:view-box;transform-origin:12px 18px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCrown = forwardRef(function IconCrown2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-crown", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-crown ${className}` : "pxi pxi-crown",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M5.28 18A1.6 1.6 0 0 1 3.7 16.64L2.53 8.83A1 1 0 0 1 4.08 7.85L6.75 9.63A1 1 0 0 0 8.15 9.33L11.15 4.55A1 1 0 0 1 12.85 4.55L15.85 9.33A1 1 0 0 0 17.25 9.63L19.92 7.85A1 1 0 0 1 21.47 8.83L20.3 16.64A1.6 1.6 0 0 1 18.72 18Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M5.5 21.25H18.5" })
        ]
      }
    )
  ] });
});
export {
  IconCrown
};
