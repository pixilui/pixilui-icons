/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-disconnect{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-disconnect *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=disconnected],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-disconnect .a{animation:pxi-disconnect-a .6s}@keyframes pxi-disconnect-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translate(calc(var(--s)*2.2px),calc(var(--s)*2.2px))}70%{transform:translate(calc(var(--s)*-.4px),calc(var(--s)*-.4px))}}:is([data-state=disconnected],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-disconnect .k{animation:pxi-disconnect-k .45s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*60ms + 120ms) both}@keyframes pxi-disconnect-k{from{transform:scale(0) translateX(2px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDisconnect = forwardRef(function IconDisconnect2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-disconnect", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-disconnect ${className}` : "pxi pxi-disconnect",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--s": "1" }, d: "M6.65 10.63L4.71 12.58A4.75 4.75 0 0 0 11.42 19.29L13.37 17.35" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--s": "-1" }, d: "M10.63 6.65L12.58 4.71A4.75 4.75 0 0 1 19.29 11.42L17.35 13.37" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "0" }, d: "M8 2.25L8.6 5" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "1" }, d: "M2.25 8L5 8.6" }),
          /* @__PURE__ */ jsx("path", { className: "k", style: { "--i": "2" }, d: "M4 4L6 6" })
        ]
      }
    )
  ] });
});
export {
  IconDisconnect
};
