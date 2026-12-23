/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-filter-off{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-filter-off *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-filter-off .f{animation:pxi-filter-off-f 1s}@keyframes pxi-filter-off-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(.6px) rotate(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(3deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-filter-off .s{animation:pxi-filter-off-s 1s}@keyframes pxi-filter-off-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}36%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(10deg) scale(1.35)}82%{transform:scale(.97)}}}.pxi-filter-off .f{transform-box:view-box;transform-origin:12px 10px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFilterOff = forwardRef(function IconFilterOff2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-filter-off", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-filter-off ${className}` : "pxi pxi-filter-off",
        children: [
          /* @__PURE__ */ jsx("g", { className: "f", children: /* @__PURE__ */ jsx("path", { d: "M4.5 3.5H19.5A1.5 1.5 0 0 1 20.7 5.9L15 13.25V13.5M9 13.25L3.3 5.9A1.5 1.5 0 0 1 4.5 3.5M9 13.25V19.5L11 18.5" }) }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15.4 15.4L20.6 20.6M20.6 15.4L15.4 20.6" })
        ]
      }
    )
  ] });
});
export {
  IconFilterOff
};
