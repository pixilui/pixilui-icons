/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-box-plot{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-box-plot *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-box-plot .a{animation:pxi-box-plot-a 1s}@keyframes pxi-box-plot-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(3.6px) scale(1,.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(-3px) scale(1,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(.4px)}93%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-box-plot .b{animation:pxi-box-plot-b 1s}@keyframes pxi-box-plot-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(-3.6px) scale(1,.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(2.8px) scale(1,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(-.4px)}93%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-box-plot .w{animation:pxi-box-plot-w 1s}@keyframes pxi-box-plot-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(1.15,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBoxPlot = forwardRef(function IconBoxPlot2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-box-plot", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-box-plot ${className}` : "pxi pxi-box-plot",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M6.5 2.75V6.5M6.5 14V18.5M4.5 2.75H8.5M4.5 18.5H8.5" }),
          /* @__PURE__ */ jsx("g", { className: "a", children: /* @__PURE__ */ jsx("path", { d: "M3.5 8.2A1.7 1.7 0 0 1 5.2 6.5L7.8 6.5A1.7 1.7 0 0 1 9.5 8.2L9.5 12.3A1.7 1.7 0 0 1 7.8 14L5.2 14A1.7 1.7 0 0 1 3.5 12.3ZM3.5 10.5H9.5" }) }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M17.5 5.5V10M17.5 17.5V21.25M15.5 5.5H19.5M15.5 21.25H19.5" }),
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M14.5 11.7A1.7 1.7 0 0 1 16.2 10L18.8 10A1.7 1.7 0 0 1 20.5 11.7L20.5 15.8A1.7 1.7 0 0 1 18.8 17.5L16.2 17.5A1.7 1.7 0 0 1 14.5 15.8ZM14.5 13.25H20.5" }) })
        ]
      }
    )
  ] });
});
export {
  IconBoxPlot
};
