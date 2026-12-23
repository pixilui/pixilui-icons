/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tshirt{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tshirt *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tshirt .t{animation:pxi-tshirt-t 1.05s}@keyframes pxi-tshirt-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:skewX(-6deg) scale(.72,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:skewX(12deg) scale(1.08,1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:skewX(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:skewX(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:skewX(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-tshirt .t{transform-box:view-box;transform-origin:12px 3.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTshirt = forwardRef(function IconTshirt2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tshirt", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tshirt ${className}` : "pxi pxi-tshirt",
        children: /* @__PURE__ */ jsx("path", { className: "t", d: "M8.5 3.25A3.5 3.5 0 0 0 15.5 3.25L19 4.6A2 2 0 0 1 20.1 5.7L21.75 9.6L17.75 11.5V18.5A2.25 2.25 0 0 1 15.5 20.75H8.5A2.25 2.25 0 0 1 6.25 18.5V11.5L2.25 9.6L3.9 5.7A2 2 0 0 1 5 4.6Z" })
      }
    )
  ] });
});
export {
  IconTshirt
};
