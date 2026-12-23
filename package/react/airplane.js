/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-airplane{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-airplane *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-airplane .a{animation:pxi-airplane-a .95s}@keyframes pxi-airplane-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(-1.2px,1.2px) rotate(5deg);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(9px,-9px) rotate(-6deg) scale(.8);opacity:0}41%{transform:translate(-9px,9px) rotate(8deg) scale(1.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}72%{transform:translate(.8px,-.8px) rotate(-3deg)}90%{transform:translate(-.1px,.1px)}}}.pxi-airplane .a{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAirplane = forwardRef(function IconAirplane2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-airplane", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-airplane ${className}` : "pxi pxi-airplane",
        children: /* @__PURE__ */ jsx("path", { className: "a", d: "M18.21 3.48A1.24 1.24 0 0 1 19.62 4.89L19.48 5.77A2.5 2.5 0 0 1 18.78 7.15L16.31 9.62A0.8 0.8 0 0 0 16.09 10.37L17.82 18.07A1 1 0 0 1 17.55 18.99L17.15 19.39A0.86 0.86 0 0 1 15.78 19.21L12.93 14.3A0.8 0.8 0 0 0 11.73 14.09L9.28 16.12A0.7 0.7 0 0 0 9.04 16.74L9.35 19.09A0.6 0.6 0 0 1 9.17 19.59L8.76 20A0.6 0.6 0 0 1 7.82 19.88L6.17 17.14A0.6 0.6 0 0 0 5.96 16.93L3.22 15.28A0.6 0.6 0 0 1 3.1 14.34L3.51 13.93A0.6 0.6 0 0 1 4.02 13.75L6.36 14.06A0.7 0.7 0 0 0 6.98 13.82L9.02 11.37A0.8 0.8 0 0 0 8.8 10.17L3.89 7.32A0.86 0.86 0 0 1 3.71 5.95L4.11 5.55A1 1 0 0 1 5.03 5.28L12.73 7.01A0.8 0.8 0 0 0 13.48 6.8L15.95 4.32A2.5 2.5 0 0 1 17.33 3.62Z" })
      }
    )
  ] });
});
export {
  IconAirplane
};
