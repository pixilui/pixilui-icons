/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-heat-map{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-heat-map *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heat-map .c{animation:pxi-heat-map-c .56s calc(var(--i)*90ms)}@keyframes pxi-heat-map-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(-45deg) scale(.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(0deg) scale(1.18)}100%{transform:scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHeatMap = forwardRef(function IconHeatMap2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-heat-map", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-heat-map ${className}` : "pxi pxi-heat-map",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "0" }, d: "M3 4.4A1.4 1.4 0 0 1 4.4 3L6.4 3A1.4 1.4 0 0 1 7.8 4.4L7.8 6.4A1.4 1.4 0 0 1 6.4 7.8L4.4 7.8A1.4 1.4 0 0 1 3 6.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "1" }, d: "M9.6 4.4A1.4 1.4 0 0 1 11 3L13 3A1.4 1.4 0 0 1 14.4 4.4L14.4 6.4A1.4 1.4 0 0 1 13 7.8L11 7.8A1.4 1.4 0 0 1 9.6 6.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "2" }, d: "M16.2 4.4A1.4 1.4 0 0 1 17.6 3L19.6 3A1.4 1.4 0 0 1 21 4.4L21 6.4A1.4 1.4 0 0 1 19.6 7.8L17.6 7.8A1.4 1.4 0 0 1 16.2 6.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "1" }, d: "M3 11A1.4 1.4 0 0 1 4.4 9.6L6.4 9.6A1.4 1.4 0 0 1 7.8 11L7.8 13A1.4 1.4 0 0 1 6.4 14.4L4.4 14.4A1.4 1.4 0 0 1 3 13Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "2" }, d: "M9.6 11A1.4 1.4 0 0 1 11 9.6L13 9.6A1.4 1.4 0 0 1 14.4 11L14.4 13A1.4 1.4 0 0 1 13 14.4L11 14.4A1.4 1.4 0 0 1 9.6 13Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "3" }, d: "M16.2 11A1.4 1.4 0 0 1 17.6 9.6L19.6 9.6A1.4 1.4 0 0 1 21 11L21 13A1.4 1.4 0 0 1 19.6 14.4L17.6 14.4A1.4 1.4 0 0 1 16.2 13Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "2" }, d: "M3 17.6A1.4 1.4 0 0 1 4.4 16.2L6.4 16.2A1.4 1.4 0 0 1 7.8 17.6L7.8 19.6A1.4 1.4 0 0 1 6.4 21L4.4 21A1.4 1.4 0 0 1 3 19.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "3" }, d: "M9.6 17.6A1.4 1.4 0 0 1 11 16.2L13 16.2A1.4 1.4 0 0 1 14.4 17.6L14.4 19.6A1.4 1.4 0 0 1 13 21L11 21A1.4 1.4 0 0 1 9.6 19.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", style: { "--i": "4" }, d: "M16.2 17.6A1.4 1.4 0 0 1 17.6 16.2L19.6 16.2A1.4 1.4 0 0 1 21 17.6L21 19.6A1.4 1.4 0 0 1 19.6 21L17.6 21A1.4 1.4 0 0 1 16.2 19.6Z" })
        ]
      }
    )
  ] });
});
export {
  IconHeatMap
};
