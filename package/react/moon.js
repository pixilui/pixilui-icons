/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-moon{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-moon *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-moon .m{animation:pxi-moon-m 1s}@keyframes pxi-moon-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-1px) rotate(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(.7px) rotate(17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(-.3px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:rotate(2.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}.pxi-moon .m{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMoon = forwardRef(function IconMoon2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-moon", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-moon ${className}` : "pxi pxi-moon",
        children: /* @__PURE__ */ jsx("path", { className: "m", d: "M20.9 14.4A9.25 9.25 0 1 1 9.6 3.1A.75 .75 0 0 1 10.5 4.1A7.4 7.4 0 0 0 19.9 13.5A.75 .75 0 0 1 20.9 14.4Z" })
      }
    )
  ] });
});
export {
  IconMoon
};
