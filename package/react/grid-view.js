/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-grid-view{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-grid-view *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-grid-view .t{animation:pxi-grid-view-t .52s calc(var(--i)*80ms)}@keyframes pxi-grid-view-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.45);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:scale(.98)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGridView = forwardRef(function IconGridView2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-grid-view", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-grid-view ${className}` : "pxi pxi-grid-view",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "0" }, d: "M3 4.3A1.3 1.3 0 0 1 4.3 3L5.95 3A1.3 1.3 0 0 1 7.25 4.3L7.25 5.95A1.3 1.3 0 0 1 5.95 7.25L4.3 7.25A1.3 1.3 0 0 1 3 5.95Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "1" }, d: "M9.88 4.3A1.3 1.3 0 0 1 11.18 3L12.82 3A1.3 1.3 0 0 1 14.12 4.3L14.12 5.95A1.3 1.3 0 0 1 12.82 7.25L11.18 7.25A1.3 1.3 0 0 1 9.88 5.95Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "2" }, d: "M16.75 4.3A1.3 1.3 0 0 1 18.05 3L19.7 3A1.3 1.3 0 0 1 21 4.3L21 5.95A1.3 1.3 0 0 1 19.7 7.25L18.05 7.25A1.3 1.3 0 0 1 16.75 5.95Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "1" }, d: "M3 11.18A1.3 1.3 0 0 1 4.3 9.88L5.95 9.88A1.3 1.3 0 0 1 7.25 11.18L7.25 12.82A1.3 1.3 0 0 1 5.95 14.12L4.3 14.12A1.3 1.3 0 0 1 3 12.82Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "2" }, d: "M9.88 11.18A1.3 1.3 0 0 1 11.18 9.88L12.82 9.88A1.3 1.3 0 0 1 14.12 11.18L14.12 12.82A1.3 1.3 0 0 1 12.82 14.12L11.18 14.12A1.3 1.3 0 0 1 9.88 12.82Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "3" }, d: "M16.75 11.18A1.3 1.3 0 0 1 18.05 9.88L19.7 9.88A1.3 1.3 0 0 1 21 11.18L21 12.82A1.3 1.3 0 0 1 19.7 14.12L18.05 14.12A1.3 1.3 0 0 1 16.75 12.82Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "2" }, d: "M3 18.05A1.3 1.3 0 0 1 4.3 16.75L5.95 16.75A1.3 1.3 0 0 1 7.25 18.05L7.25 19.7A1.3 1.3 0 0 1 5.95 21L4.3 21A1.3 1.3 0 0 1 3 19.7Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "3" }, d: "M9.88 18.05A1.3 1.3 0 0 1 11.18 16.75L12.82 16.75A1.3 1.3 0 0 1 14.12 18.05L14.12 19.7A1.3 1.3 0 0 1 12.82 21L11.18 21A1.3 1.3 0 0 1 9.88 19.7Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "4" }, d: "M16.75 18.05A1.3 1.3 0 0 1 18.05 16.75L19.7 16.75A1.3 1.3 0 0 1 21 18.05L21 19.7A1.3 1.3 0 0 1 19.7 21L18.05 21A1.3 1.3 0 0 1 16.75 19.7Z" })
        ]
      }
    )
  ] });
});
export {
  IconGridView
};
