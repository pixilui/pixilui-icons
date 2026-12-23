/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-rainbow{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rainbow *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rainbow .b{animation:pxi-rainbow-b .76s calc(var(--i)*110ms)}@keyframes pxi-rainbow-b{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}}.pxi-rainbow [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRainbow = forwardRef(function IconRainbow2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-rainbow", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-rainbow ${className}` : "pxi pxi-rainbow",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", style: { "--i": "0" }, d: "M2.5 18.5A9.5 9.5 0 0 1 21.5 18.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", style: { "--i": "1" }, d: "M6.25 18.5A5.75 5.75 0 0 1 17.75 18.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", style: { "--i": "2" }, d: "M10 18.5A2 2 0 0 1 14 18.5" })
        ]
      }
    )
  ] });
});
export {
  IconRainbow
};
