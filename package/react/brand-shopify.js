/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-shopify{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-shopify *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-shopify .g{animation:pxi-brand-shopify-g 1s}@keyframes pxi-brand-shopify-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(1.04,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-2px) rotate(-7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(.3px) scale(1.04,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1.4px) rotate(7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:translateY(.2px) scale(1.02,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}}.pxi-brand-shopify .g{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-shopify path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-shopify path{fill:var(--c)}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandShopify = forwardRef(function IconBrandShopify2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-shopify", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-shopify ${className}` : "pxi pxi-brand-shopify",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--c": "#5E8E3E" }, d: "M14.78 21.98L20.79 20.68S18.62 6 18.61 5.91C18.59 5.81 18.51 5.75 18.43 5.75S16.82 5.63 16.82 5.63S15.76 4.57 15.62 4.46A.33 .33 0 0 0 15.52 4.4L14.76 21.98Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--c": "#95BF47" }, d: "M11.76 11.42S11.08 11.07 10.28 11.07C9.07 11.07 9.03 11.82 9.03 12.02C9.03 13.04 11.73 13.45 11.73 15.88C11.73 17.79 10.53 19.01 8.89 19.01C6.93 19.01 5.94 17.79 5.94 17.79L6.48 16.05S7.51 16.94 8.38 16.94A.79 .79 0 0 0 9.19 16.16C9.19 14.81 6.98 14.75 6.98 12.53C6.95 10.67 8.29 8.85 11 8.85C12.05 8.85 12.56 9.15 12.56 9.15L11.77 11.41ZM11.31 2.69C11.42 2.69 11.53 2.72 11.65 2.8C10.83 3.19 9.93 4.17 9.56 6.13A52.5 52.5 0 0 1 7.98 6.61C8.41 5.12 9.46 2.7 11.31 2.7ZM12.34 5.15V5.26C11.71 5.46 11.02 5.67 10.34 5.88C10.73 4.39 11.45 3.67 12.08 3.4C12.24 3.82 12.34 4.38 12.34 5.15M12.79 3.29C13.36 3.35 13.74 4.01 13.98 4.75C13.69 4.84 13.37 4.94 13.01 5.05V4.84C13.01 4.22 12.93 3.7 12.79 3.29ZM15.28 4.36C15.26 4.36 15.23 4.38 15.22 4.38S14.97 4.44 14.62 4.55C14.27 3.53 13.64 2.58 12.53 2.58H12.43C12.11 2.17 11.72 2 11.39 2C8.8 2 7.56 5.23 7.17 6.87C6.18 7.18 5.46 7.4 5.38 7.43C4.81 7.61 4.8 7.63 4.73 8.16C4.67 8.54 3.21 19.88 3.21 19.88L14.51 22Z" })
        ] })
      }
    )
  ] });
});
export {
  IconBrandShopify
};
