/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ferris-wheel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ferris-wheel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ferris-wheel .w{animation:pxi-ferris-wheel-w 1.4s}@keyframes pxi-ferris-wheel-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(130deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:rotate(117deg)}98%{transform:rotate(120deg)}100%{transform:rotate(120deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ferris-wheel .l{animation:pxi-ferris-wheel-l 1.4s}@keyframes pxi-ferris-wheel-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(1.03,.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(.98,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-ferris-wheel .w{transform-box:view-box;transform-origin:12px 10.2px}.pxi-ferris-wheel .l{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFerrisWheel = forwardRef(function IconFerrisWheel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ferris-wheel", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ferris-wheel ${className}` : "pxi pxi-ferris-wheel",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "w", children: [
            /* @__PURE__ */ jsx("path", { d: "M10.5 3.9a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0ZM15.96 7.05a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0ZM15.96 13.35a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0ZM10.5 16.5a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0ZM5.04 13.35a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0ZM5.04 7.05a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M13.84 4.18A6.3 6.3 0 0 1 16.3 5.59M18.14 8.78A6.3 6.3 0 0 1 18.14 11.62M16.3 14.81A6.3 6.3 0 0 1 13.84 16.22M10.16 16.22A6.3 6.3 0 0 1 7.7 14.81M5.86 11.62A6.3 6.3 0 0 1 5.86 8.78M7.7 5.59A6.3 6.3 0 0 1 10.16 4.18" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M10.9 10.2a1.1 1.1 0 1 1 2.2 0a1.1 1.1 0 1 1 -2.2 0ZM11.4 11.2L7.5 21.5M12.6 11.2L16.5 21.5M5.5 21.5H18.5" })
        ]
      }
    )
  ] });
});
export {
  IconFerrisWheel
};
