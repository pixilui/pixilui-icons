/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cart .m{animation:pxi-cart-m .85s}@keyframes pxi-cart-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateX(-1.3px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateX(12px);opacity:0}39%{transform:translateX(-12px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateX(1px);opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cart .t{animation:pxi-cart-t .85s}@keyframes pxi-cart-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:rotate(-9deg)}40%{transform:rotate(-9deg)}56%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(8deg)}90%{transform:rotate(-1.5deg)}}}.pxi-cart .t{transform-box:view-box;transform-origin:13px 18.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCart = forwardRef(function IconCart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cart ${className}` : "pxi pxi-cart",
        children: /* @__PURE__ */ jsxs("g", { className: "m", children: [
          /* @__PURE__ */ jsx("g", { className: "t", children: /* @__PURE__ */ jsx("path", { d: "M1.9 3H2.9A1.9 1.9 0 0 1 4.75 4.5L6.55 13.6A3 3 0 0 0 9.5 16H16.9A3 3 0 0 0 19.8 13.7L21.1 8.4A1.3 1.3 0 0 0 19.85 6.75H5.2M9.5 10.25H16.5" }) }),
          /* @__PURE__ */ jsx("path", { d: "M7.75 20.1a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M15.95 20.1a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z" })
        ] })
      }
    )
  ] });
});
export {
  IconCart
};
