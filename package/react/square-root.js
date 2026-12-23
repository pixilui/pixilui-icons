/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-square-root{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-square-root *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-square-root .l{animation:pxi-square-root-l 1s}@keyframes pxi-square-root-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-square-root .x{animation:pxi-square-root-x 1s}@keyframes pxi-square-root-x{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(.2);opacity:0}44%{transform:translateY(-7px) rotate(-90deg) scale(1.2);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{opacity:1}64%{transform:translateY(.8px) rotate(0deg) scale(1.2,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-.3px)}92%{transform:none}}}.pxi-square-root [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSquareRoot = forwardRef(function IconSquareRoot2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-square-root", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-square-root ${className}` : "pxi pxi-square-root",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M2.75 13H5L8.75 20L13 4H21.25" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M15.25 10.75L20 16.5M20 10.75L15.25 16.5" })
        ]
      }
    )
  ] });
});
export {
  IconSquareRoot
};
