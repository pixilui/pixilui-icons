/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-read-aloud{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-read-aloud *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-read-aloud .s{animation:pxi-read-aloud-s .5s}@keyframes pxi-read-aloud-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scale(.88)}65%{transform:scale(1.04)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-read-aloud .w{animation:pxi-draw .3s cubic-bezier(.23,1,.32,1) calc(var(--i)*110ms + 80ms) both}:is([data-working],[aria-busy=true]) .pxi-read-aloud .w{animation:pxi-read-aloud-b 1s ease-in-out calc(var(--i)*.2s) infinite}@keyframes pxi-read-aloud-b{50%{opacity:.15;transform:translateX(-1px)}}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-read-aloud .w{stroke-dasharray:1}[data-pxi-paused] .pxi-read-aloud *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconReadAloud = forwardRef(function IconReadAloud2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-read-aloud", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-read-aloud ${className}` : "pxi pxi-read-aloud",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M2.25 10.4A1.9 1.9 0 0 1 4.15 8.5L5.83 8.5A1.2 1.2 0 0 0 6.58 8.24L11.07 4.68A1.5 1.5 0 0 1 13.5 5.85L13.5 18.15A1.5 1.5 0 0 1 11.07 19.32L6.58 15.76A1.2 1.2 0 0 0 5.83 15.5L4.15 15.5A1.9 1.9 0 0 1 2.25 13.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "0" }, d: "M16.15 8.62A5.75 5.75 0 0 1 16.15 15.38" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "1" }, d: "M18.97 5.73A9.75 9.75 0 0 1 18.97 18.27" })
        ]
      }
    )
  ] });
});
export {
  IconReadAloud
};
