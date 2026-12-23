/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ice-cream{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ice-cream *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ice-cream .s{animation:pxi-ice-cream-s 1.1s}@keyframes pxi-ice-cream-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-.6px) rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateX(.6px) rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ice-cream .c{animation:pxi-ice-cream-c 1.1s}@keyframes pxi-ice-cream-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}}.pxi-ice-cream .s{transform-box:view-box;transform-origin:12px 12.5px}.pxi-ice-cream .c{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconIceCream = forwardRef(function IconIceCream2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ice-cream", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ice-cream ${className}` : "pxi pxi-ice-cream",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M7.4 12.5L11.3 20.9A.8 .8 0 0 0 12.7 20.9L16.6 12.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M6.2 12.5A2.6 2.6 0 0 1 6 7.4A6 6 0 0 1 18 7.4A2.6 2.6 0 0 1 17.8 12.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconIceCream
};
