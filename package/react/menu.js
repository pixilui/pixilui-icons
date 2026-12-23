/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-menu{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-menu *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-menu .m{animation:pxi-menu-h .5s calc(var(--i)*70ms)}@keyframes pxi-menu-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scaleX(.35)}65%{transform:scaleX(1.1)}}.pxi-menu .m{transition:translate .4s cubic-bezier(.3,1.35,.5,1),rotate .4s cubic-bezier(.3,1.35,.5,1),scale .25s cubic-bezier(.23,1,.32,1),opacity .2s}}.pxi-menu .m{transform-origin:50% 50%}[aria-expanded=true] .pxi-menu .m:nth-of-type(1){translate:0 7px;rotate:45deg}[aria-expanded=true] .pxi-menu .m:nth-of-type(2){scale:0 1;opacity:0}[aria-expanded=true] .pxi-menu .m:nth-of-type(3){translate:0 -7px;rotate:-45deg}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMenu = forwardRef(function IconMenu2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-menu", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-menu ${className}` : "pxi pxi-menu",
        children: [
          /* @__PURE__ */ jsx("path", { className: "m", style: { "--i": "0" }, d: "M3.75 5L20.25 5" }),
          /* @__PURE__ */ jsx("path", { className: "m", style: { "--i": "1" }, d: "M3.75 12L20.25 12" }),
          /* @__PURE__ */ jsx("path", { className: "m", style: { "--i": "2" }, d: "M3.75 19L20.25 19" })
        ]
      }
    )
  ] });
});
export {
  IconMenu
};
