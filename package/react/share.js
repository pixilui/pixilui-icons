/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-share{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-share *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-share .n{animation:pxi-pop0 .4s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*90ms + min(var(--i), 1)*180ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-share .l{animation:pxi-draw .26s cubic-bezier(.23,1,.32,1) .12s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-pop0{from{transform:scale(0)}}}.pxi-share .l{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconShare = forwardRef(function IconShare2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-share", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-share ${className}` : "pxi pxi-share",
        children: [
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "0" }, d: "M3 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M8.2 10.75L15.3 7.1" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M8.2 13.25L15.3 16.9" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "1" }, d: "M15 5.85a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", style: { "--i": "2" }, d: "M15 18.15a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconShare
};
