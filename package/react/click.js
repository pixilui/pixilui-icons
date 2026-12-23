/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-click{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-click *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-click .c{animation:pxi-click-press .55s}@keyframes pxi-click-press{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translate(-1.4px,-1.4px) scale(.86)}65%{transform:translate(.3px,.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-click .w{animation:pxi-click-ring .5s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*90ms + 150ms) both}@keyframes pxi-click-ring{from{transform:scale(.4);opacity:0}}}.pxi-click .w{transform-box:view-box;transform-origin:8.5px 8.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconClick = forwardRef(function IconClick2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-click", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-click ${className}` : "pxi pxi-click",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M10.87 12.91A1.6 1.6 0 0 1 12.91 10.87L18.99 13.02A1.17 1.17 0 0 1 19.07 15.2L16.75 16.24A1 1 0 0 0 16.24 16.75L15.2 19.07A1.17 1.17 0 0 1 13.02 18.99Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "0" }, d: "M7.39 11.55A3.25 3.25 0 1 1 11.55 7.39" }),
          /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "1" }, d: "M6.88 14.54A6.25 6.25 0 1 1 14.54 6.88" })
        ]
      }
    )
  ] });
});
export {
  IconClick
};
