/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-flower{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-flower *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flower .p{animation:pxi-flower-p .95s}@keyframes pxi-flower-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-24deg) scale(.62)}34%{transform:rotate(-24deg) scale(.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(78deg) scale(1.06)}84%{transform:rotate(71deg) scale(.99)}100%{transform:rotate(72deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flower .c{animation:pxi-flower-c .95s}@keyframes pxi-flower-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.8)}40%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.25)}86%{transform:none}}}.pxi-flower .p{transform-box:view-box;transform-origin:12px 12.35px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFlower = forwardRef(function IconFlower2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-flower", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-flower ${className}` : "pxi pxi-flower",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M8.86 8.02A3.75 3.75 0 1 1 15.14 8.02A3.75 3.75 0 1 1 17.09 14.00A3.75 3.75 0 1 1 12.00 17.70A3.75 3.75 0 1 1 6.91 14.00A3.75 3.75 0 1 1 8.86 8.02Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.75 12.35a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconFlower
};
