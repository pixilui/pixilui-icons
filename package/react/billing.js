/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-billing{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-billing *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-billing .c{animation:pxi-billing-flip .6s}@keyframes pxi-billing-flip{0%{animation-timing-function:ease-in}40%{transform:scaleX(0) translateY(-1px);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-billing .n{animation:pxi-draw .25s cubic-bezier(.23,1,.32,1) .42s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-billing .n{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBilling = forwardRef(function IconBilling2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-billing", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-billing ${className}` : "pxi pxi-billing",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 9A4.75 4.75 0 0 1 7 4.25L17 4.25A4.75 4.75 0 0 1 21.75 9L21.75 15A4.75 4.75 0 0 1 17 19.75L7 19.75A4.75 4.75 0 0 1 2.25 15ZM2.25 9.5H21.75" }),
          /* @__PURE__ */ jsx("path", { className: "n", pathLength: "1", d: "M14 15.25L17.5 15.25" })
        ] })
      }
    )
  ] });
});
export {
  IconBilling
};
