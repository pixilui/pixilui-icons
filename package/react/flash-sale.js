/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-flash-sale{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-flash-sale *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flash-sale .t{animation:pxi-flash-sale-t 1s}@keyframes pxi-flash-sale-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-26deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(3deg)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flash-sale .b{animation:pxi-flash-sale-b 1s}@keyframes pxi-flash-sale-b{0%,30%{opacity:1;animation-timing-function:steps(1)}36%{transform:translateX(.5px);opacity:.15;animation-timing-function:steps(1)}42%{transform:translateX(-.5px);opacity:1;animation-timing-function:steps(1)}48%{opacity:.15;animation-timing-function:steps(1)}54%{transform:scale(1.18);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1);opacity:1}}}.pxi-flash-sale .t{transform-box:view-box;transform-origin:6.75px 6.75px}.pxi-flash-sale .b{transform-box:view-box;transform-origin:12.5px 12.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFlashSale = forwardRef(function IconFlashSale2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-flash-sale", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-flash-sale ${className}` : "pxi pxi-flash-sale",
        children: /* @__PURE__ */ jsxs("g", { className: "t", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 6.5A3.75 3.75 0 0 1 6.5 2.75H11.84A1.6 1.6 0 0 1 12.97 3.22L20.2 10.45A2.4 2.4 0 0 1 20.2 13.85L13.85 20.2A2.4 2.4 0 0 1 10.45 20.2L3.22 12.97A1.6 1.6 0 0 1 2.75 11.84Z" }),
          /* @__PURE__ */ jsx("path", { d: "M6.45 6.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.75 6.75L6.76 6.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M13.07 9.36A0.35 0.35 0 0 0 12.46 9.12L9.48 12.47A0.35 0.35 0 0 0 9.71 13.05L11.66 13.18A0.35 0.35 0 0 1 11.99 13.54L11.93 15.93A0.35 0.35 0 0 0 12.54 16.17L15.54 12.73A0.35 0.35 0 0 0 15.3 12.15L13.34 12.02A0.35 0.35 0 0 1 13.01 11.66Z" })
        ] })
      }
    )
  ] });
});
export {
  IconFlashSale
};
