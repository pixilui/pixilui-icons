/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-dashboard{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dashboard *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dashboard .t{animation:pxi-dashboard-t .62s calc(var(--i)*80ms)}@keyframes pxi-dashboard-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:scale(.4);opacity:0}25%,34%{transform:scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}72%{transform:scale(1.14)}100%{transform:scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDashboard = forwardRef(function IconDashboard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-dashboard", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-dashboard ${className}` : "pxi pxi-dashboard",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "0" }, d: "M3 5.5A2.5 2.5 0 0 1 5.5 3L8 3A2.5 2.5 0 0 1 10.5 5.5L10.5 10.5A2.5 2.5 0 0 1 8 13L5.5 13A2.5 2.5 0 0 1 3 10.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "1" }, d: "M13.5 5.5A2.5 2.5 0 0 1 16 3L18.5 3A2.5 2.5 0 0 1 21 5.5L21 6.5A2.5 2.5 0 0 1 18.5 9L16 9A2.5 2.5 0 0 1 13.5 6.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "2" }, d: "M13.5 14.25A2.5 2.5 0 0 1 16 11.75L18.5 11.75A2.5 2.5 0 0 1 21 14.25L21 18.5A2.5 2.5 0 0 1 18.5 21L16 21A2.5 2.5 0 0 1 13.5 18.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "3" }, d: "M3 18.15A2.4 2.4 0 0 1 5.4 15.75L8.1 15.75A2.4 2.4 0 0 1 10.5 18.15L10.5 18.6A2.4 2.4 0 0 1 8.1 21L5.4 21A2.4 2.4 0 0 1 3 18.6Z" })
        ]
      }
    )
  ] });
});
export {
  IconDashboard
};
