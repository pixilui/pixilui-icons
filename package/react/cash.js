/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cash{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cash *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cash .n{animation:pxi-cash-n .9s}@keyframes pxi-cash-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:skewY(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:skewY(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:skewY(2.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:skewY(-.7deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cash .c{animation:pxi-cash-c .9s}@keyframes pxi-cash-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.22,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(1.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(.22,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.08,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cash .d{animation:pxi-cash-d .7s calc(var(--i)*160ms)}@keyframes pxi-cash-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(1.8)}56%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCash = forwardRef(function IconCash2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cash", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cash ${className}` : "pxi pxi-cash",
        children: /* @__PURE__ */ jsxs("g", { className: "n", children: [
          /* @__PURE__ */ jsx("path", { d: "M2 9A3.5 3.5 0 0 1 5.5 5.5L18.5 5.5A3.5 3.5 0 0 1 22 9L22 15A3.5 3.5 0 0 1 18.5 18.5L5.5 18.5A3.5 3.5 0 0 1 2 15Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.25 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M5.45 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM5.75 12L5.76 12" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M17.95 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.25 12L18.26 12" })
        ] })
      }
    )
  ] });
});
export {
  IconCash
};
