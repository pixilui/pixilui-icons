/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-full-moon{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-full-moon *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-full-moon .m{animation:pxi-full-moon-m 1.1s}@keyframes pxi-full-moon-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-32deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-full-moon .s{animation:pxi-full-moon-s .62s calc(var(--i)*160ms)}@keyframes pxi-full-moon-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:rotate(-90deg) scale(0)}44%{transform:rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(8deg) scale(1.2)}100%{transform:rotate(0deg) scale(1)}}}.pxi-full-moon .m{transform-box:view-box;transform-origin:12px 12.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFullMoon = forwardRef(function IconFullMoon2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-full-moon", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-full-moon ${className}` : "pxi pxi-full-moon",
        children: [
          /* @__PURE__ */ jsx("path", { className: "m", d: "M20.4 14.6A8.75 8.75 0 1 1 9.4 3.6A6.8 6.8 0 0 0 20.4 14.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "0" }, d: "M16.5 2.6Q16.98 4.52 18.9 5Q16.98 5.48 16.5 7.4Q16.02 5.48 14.1 5Q16.02 4.52 16.5 2.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", style: { "--i": "1" }, d: "M20.3 9.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM20.6 9.6L20.61 9.6" })
        ]
      }
    )
  ] });
});
export {
  IconFullMoon
};
