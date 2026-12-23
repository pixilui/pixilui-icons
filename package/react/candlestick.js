/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-candlestick{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-candlestick *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candlestick .a{animation:pxi-candlestick-a .9s}@keyframes pxi-candlestick-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candlestick .b{animation:pxi-candlestick-b .9s}@keyframes pxi-candlestick-b{0%,6%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(.3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candlestick .c{animation:pxi-candlestick-c .9s}@keyframes pxi-candlestick-c{0%,12%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateY(-2.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translateY(-.3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCandlestick = forwardRef(function IconCandlestick2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-candlestick", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-candlestick ${className}` : "pxi pxi-candlestick",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5 5.5L5 9M3 10.2A1.2 1.2 0 0 1 4.2 9L5.8 9A1.2 1.2 0 0 1 7 10.2L7 15.8A1.2 1.2 0 0 1 5.8 17L4.2 17A1.2 1.2 0 0 1 3 15.8ZM5 17L5 21" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12 2.5L12 5.5M10 6.7A1.2 1.2 0 0 1 11.2 5.5L12.8 5.5A1.2 1.2 0 0 1 14 6.7L14 11.8A1.2 1.2 0 0 1 12.8 13L11.2 13A1.2 1.2 0 0 1 10 11.8ZM12 13L12 17" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M19 6L19 9.5M17 10.7A1.2 1.2 0 0 1 18.2 9.5L19.8 9.5A1.2 1.2 0 0 1 21 10.7L21 13.8A1.2 1.2 0 0 1 19.8 15L18.2 15A1.2 1.2 0 0 1 17 13.8ZM19 15L19 18.5" })
        ]
      }
    )
  ] });
});
export {
  IconCandlestick
};
