/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-loss-curve{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-loss-curve *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-loss-curve .c{animation:pxi-loss-curve-c 1.15s}@keyframes pxi-loss-curve-c{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}21%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-loss-curve .d{animation:pxi-loss-curve-d 1.15s}@keyframes pxi-loss-curve-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(0)}18%{transform:translate(-12.6px,-12.7px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-12.4px,-10px) scale(1.16);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translate(-8.6px,-3px) scale(1.16);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.16)}74%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-loss-curve .x{animation:pxi-loss-curve-x 1.15s}@keyframes pxi-loss-curve-x{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translate(-.5px,.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:none}}}.pxi-loss-curve [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLossCurve = forwardRef(function IconLossCurve2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-loss-curve", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-loss-curve ${className}` : "pxi pxi-loss-curve",
        children: [
          /* @__PURE__ */ jsx("path", { className: "x", d: "M3 3V17A4 4 0 0 0 7 21H21.25" }),
          /* @__PURE__ */ jsx("path", { className: "c", pathLength: "1", d: "M6.75 4C7.5 12.5 9.5 16.25 18.25 16.75" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M17.9 16.75a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconLossCurve
};
