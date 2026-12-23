/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-linear{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-linear *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-linear .d{animation:pxi-brand-linear-d 1.1s}@keyframes pxi-brand-linear-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(.8px,-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(-.2px,.2px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-linear .s{animation:pxi-brand-linear-s .62s calc(var(--i)*80ms)}@keyframes pxi-brand-linear-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translate(-1.7px,1.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translate(.3px,-.3px)}100%{transform:none}}}.pxi-brand-linear path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-linear path{fill:#5E6AD2}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandLinear = forwardRef(function IconBrandLinear2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-linear", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-linear ${className}` : "pxi pxi-brand-linear",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", d: "M4.41 5.48A9.98 9.98 0 0 1 11.99 2C17.52 2 22 6.48 22 12.01C22 15.04 20.65 17.76 18.52 19.6L4.41 5.48Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "0" }, d: "M3.51 6.69L17.31 20.49Q16.66 20.9 15.94 21.21L2.79 8.06Q3.1 7.34 3.51 6.69Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "1" }, d: "M2.27 9.64L14.36 21.73Q13.48 21.95 12.54 22L2 11.47A10 10 0 0 1 2.27 9.64" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "2" }, d: "M2.13 13.69L10.31 21.87A10.02 10.02 0 0 1 2.13 13.69Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandLinear
};
