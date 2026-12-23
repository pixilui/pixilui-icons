/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-zoom-out{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-zoom-out *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-zoom-out .l{animation:pxi-zoom-out-l .85s}@keyframes pxi-zoom-out-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.08)}32%{transform:scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(.84)}64%{transform:scale(.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:scale(1.01)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-zoom-out .s{animation:pxi-zoom-out-s .85s}@keyframes pxi-zoom-out-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.25,1)}32%{transform:scale(1.25,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(.3,1)}66%{transform:scale(.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:scale(1.08,1)}}}.pxi-zoom-out .l{transform-box:view-box;transform-origin:20.75px 20.75px}.pxi-zoom-out .s{transform-box:view-box;transform-origin:10.75px 10.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconZoomOut = forwardRef(function IconZoomOut2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-zoom-out", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-zoom-out ${className}` : "pxi pxi-zoom-out",
        children: /* @__PURE__ */ jsxs("g", { className: "l", children: [
          /* @__PURE__ */ jsx("path", { d: "M3.5 10.75a7.25 7.25 0 1 1 14.5 0a7.25 7.25 0 1 1 -14.5 0ZM16.25 16.25L20.75 20.75" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M7.75 10.75L13.75 10.75" })
        ] })
      }
    )
  ] });
});
export {
  IconZoomOut
};
