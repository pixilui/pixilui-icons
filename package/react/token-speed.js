/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-token-speed{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-token-speed *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-token-speed .t{animation:pxi-token-speed-t .95s}@keyframes pxi-token-speed-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-1.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(10px);opacity:0}33%{transform:translateX(-14px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:skewX(-8deg);opacity:1}64%{transform:translateX(1.2px) skewX(0deg)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-token-speed .l{animation:pxi-token-speed-l .62s calc(var(--i)*60ms)}@keyframes pxi-token-speed-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translateX(6px) scale(.3,1);opacity:0}44%{transform:translateX(9px) scale(1.6,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}78%{transform:translateX(-.6px) scale(1.15,1)}100%{transform:translateX(0) scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTokenSpeed = forwardRef(function IconTokenSpeed2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-token-speed", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-token-speed ${className}` : "pxi pxi-token-speed",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "t", children: [
            /* @__PURE__ */ jsx("path", { d: "M8.25 12a6.75 6.75 0 1 1 13.5 0a6.75 6.75 0 1 1 -13.5 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12.5 9.6H17.5M15 9.6V14.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "0" }, d: "M2 7.75H6.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "1" }, d: "M2 12H4.75" }),
          /* @__PURE__ */ jsx("path", { className: "l", style: { "--i": "2" }, d: "M2 16.25H6.25" })
        ]
      }
    )
  ] });
});
export {
  IconTokenSpeed
};
