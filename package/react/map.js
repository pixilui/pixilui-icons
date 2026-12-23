/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-map{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-map *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-map .m{animation:pxi-map-m .85s}@keyframes pxi-map-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:skewY(-5deg) scale(.42,1.03)}36%{transform:skewY(-5deg) scale(.42,1.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:skewY(2deg) scale(1.07,.98)}82%{transform:scale(.985,1)}}}.pxi-map .m{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMap = forwardRef(function IconMap2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-map", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-map ${className}` : "pxi pxi-map",
        children: /* @__PURE__ */ jsxs("g", { className: "m", children: [
          /* @__PURE__ */ jsx("path", { d: "M8.75 4L3.73 6.09A1.6 1.6 0 0 0 2.75 7.57L2.75 18.1A1.6 1.6 0 0 0 4.97 19.58L8.53 18.09A0.6 0.6 0 0 1 8.97 18.09L15.03 20.41A0.6 0.6 0 0 0 15.47 20.41L20.27 18.41A1.6 1.6 0 0 0 21.25 16.93L21.25 6.4A1.6 1.6 0 0 0 19.03 4.92L15.47 6.41A0.6 0.6 0 0 1 15.03 6.41L8.75 4" }),
          /* @__PURE__ */ jsx("path", { d: "M8.75 4V18M15.25 6.5V20.5" })
        ] })
      }
    )
  ] });
});
export {
  IconMap
};
