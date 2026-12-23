/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-price-down{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-price-down *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-price-down .a{animation:pxi-price-down-a .9s}@keyframes pxi-price-down-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(6px) scale(.6);opacity:0}19%,24%{transform:translateY(-9px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{opacity:1}44%{transform:translateY(1.6px) scale(1.05,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-1px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-price-down .c{animation:pxi-price-down-c .9s}@keyframes pxi-price-down-c{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(1px) scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.6px) scale(.99,1.03)}86%{transform:none}}}.pxi-price-down .c{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPriceDown = forwardRef(function IconPriceDown2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-price-down", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-price-down ${className}` : "pxi pxi-price-down",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.5 21.2A9.25 9.25 0 1 1 21.2 12.5" }),
            /* @__PURE__ */ jsx("path", { d: "M14.6 9.4C14.2 8.5 13.2 7.9 12 7.9C10.5 7.9 9.4 8.7 9.4 9.85C9.4 12.4 14.5 11.3 14.5 14M12 7.9V6.25M9.3 14.4C9.7 15.4 10.7 16 12 16.1" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M18.5 14.95L18.5 21.2M15.75 18.7L17.86 20.81A0.9 0.9 0 0 0 19.14 20.81L21.25 18.7" })
        ]
      }
    )
  ] });
});
export {
  IconPriceDown
};
