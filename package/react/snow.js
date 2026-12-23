/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-snow{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-snow *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-snow .c{animation:pxi-snow-c 1s}@keyframes pxi-snow-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-snow .f{animation:pxi-snow-f .74s calc(var(--i)*60ms)}@keyframes pxi-snow-f{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(1.6px);opacity:0}19%,24%{transform:translate(-1.2px,-3px);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{opacity:1}56%{transform:translate(1px,-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translate(-.2px,.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSnow = forwardRef(function IconSnow2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-snow", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-snow ${className}` : "pxi pxi-snow",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M7 15.5A4.5 4.5 0 0 1 6.4 6.6A5.75 5.75 0 0 1 17.7 7.4A4.1 4.1 0 0 1 17.25 15.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--i": "1" }, d: "M7.45 18.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.75 18.5L7.76 18.5" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--i": "3" }, d: "M11.7 18.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 18.5L12.01 18.5" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--i": "0" }, d: "M15.95 18.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16.25 18.5L16.26 18.5" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--i": "2" }, d: "M9.6 21.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.9 21.4L9.91 21.4" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--i": "1" }, d: "M13.8 21.4a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.1 21.4L14.11 21.4" })
        ]
      }
    )
  ] });
});
export {
  IconSnow
};
