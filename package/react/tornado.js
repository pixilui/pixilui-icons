/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-tornado{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tornado *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tornado .l{animation:pxi-tornado-l .76s calc(var(--i)*60ms)}@keyframes pxi-tornado-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(3px) scale(.75,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateX(-4px) scale(1.12,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(2.6px) scale(.85,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTornado = forwardRef(function IconTornado2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-tornado", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-tornado ${className}` : "pxi pxi-tornado",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M3 3.75H21" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M5.5 8H18.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "2" }, d: "M9 12.25H18" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "3" }, d: "M11 16.5H16.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "4" }, d: "M11.5 20.75H13.25" })
        ]
      }
    )
  ] });
});
export {
  IconTornado
};
