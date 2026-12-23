/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-counter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-counter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-counter .f{animation:pxi-counter-f 1s}@keyframes pxi-counter-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-1px) scale(1.02,1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateY(1.4px) scale(.97,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-1px) scale(1.02,1.06);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(1.4px) scale(.97,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.4px) scale(1.01,1.03)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-counter .a{animation:pxi-counter-a 1s}@keyframes pxi-counter-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-.8px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translateY(3px) scale(1,.2);opacity:0}31%{transform:translateY(-3.4px) scale(1,.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}58%{transform:translateY(.7px)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-counter .b{animation:pxi-counter-b 1s}@keyframes pxi-counter-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateY(-.8px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(3px) scale(1,.2);opacity:0}23%{transform:translateY(-3.4px) scale(1,.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(0) scale(1);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(3px) scale(1,.2);opacity:0}49%{transform:translateY(-3.4px) scale(1,.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{opacity:1}78%{transform:translateY(.7px)}94%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCounter = forwardRef(function IconCounter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-counter", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-counter ${className}` : "pxi pxi-counter",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 9A4 4 0 0 1 6.25 5L17.75 5A4 4 0 0 1 21.75 9L21.75 15A4 4 0 0 1 17.75 19L6.25 19A4 4 0 0 1 2.25 15ZM12 5V19" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.1 9.9L7.9 8.5V15.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15 9.9A2.1 2.1 0 0 1 19 10.4C19 12.6 15 13.4 15 15.5H19.1" })
        ]
      }
    )
  ] });
});
export {
  IconCounter
};
