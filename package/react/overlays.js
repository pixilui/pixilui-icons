/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-overlays{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-overlays *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-overlays .w{animation:pxi-overlays-open .6s}@keyframes pxi-overlays-open{0%{transform:translateY(2px) scale(.82);opacity:.4;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}55%{transform:none;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-overlays .d{animation:pxi-overlays-d .35s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*70ms + 180ms) both}@keyframes pxi-overlays-d{from{transform:scale(0)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconOverlays = forwardRef(function IconOverlays2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-overlays", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-overlays ${className}` : "pxi pxi-overlays",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16ZM3 9H21" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M5.95 6.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.25 6.1L6.26 6.1" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M8.7 6.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 6.1L9.01 6.1" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M11.45 6.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11.75 6.1L11.76 6.1" })
        ] })
      }
    )
  ] });
});
export {
  IconOverlays
};
