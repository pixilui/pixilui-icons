/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-zoom-in{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-zoom-in *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-zoom-in .l{animation:pxi-zoom-in-l .85s}@keyframes pxi-zoom-in-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(.88)}32%{transform:scale(.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.13);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:scale(.99)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-zoom-in .s{animation:pxi-zoom-in-s .85s}@keyframes pxi-zoom-in-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(.6)}32%{transform:scale(.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(98deg) scale(1.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(89deg) scale(1)}100%{transform:rotate(90deg)}}}.pxi-zoom-in .l{transform-box:view-box;transform-origin:20.75px 20.75px}.pxi-zoom-in .s{transform-box:view-box;transform-origin:10.75px 10.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconZoomIn = forwardRef(function IconZoomIn2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-zoom-in", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-zoom-in ${className}` : "pxi pxi-zoom-in",
        children: /* @__PURE__ */ jsxs("g", { className: "l", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.5 10.75a7.25 7.25 0 1 1 14.5 0a7.25 7.25 0 1 1 -14.5 0ZM16.25 16.25L20.75 20.75" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M10.75 7.75L10.75 13.75M7.75 10.75L13.75 10.75" })
        ] })
      }
    )
  ] });
});
export {
  IconZoomIn
};
