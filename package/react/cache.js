/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cache{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cache *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cache .b{animation:pxi-cache-b .85s}@keyframes pxi-cache-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translate(1.6px,-2.4px) scale(1.05);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translate(-3px,5px);opacity:0}33%{transform:translate(4.5px,-9px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{opacity:1}52%{transform:translate(-.4px,1px) scale(1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cache .t{animation:pxi-cache-t .85s}@keyframes pxi-cache-t{0%,48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-2.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(.4px)}93%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cache .m{animation:pxi-cache-m .85s}@keyframes pxi-cache-m{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCache = forwardRef(function IconCache2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cache", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cache ${className}` : "pxi pxi-cache",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M4 5.5V18.5A8 3 0 0 0 11.25 21.5M20 5.5V9.5" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M4 12A8 3 0 0 0 11 14.97" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M4 5.5A8 3 0 1 1 20 5.5A8 3 0 1 1 4 5.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.37 13.31A0.4 0.4 0 0 0 17.66 13.02L14.72 16.96A0.4 0.4 0 0 0 15.05 17.6L16.92 17.6A0.4 0.4 0 0 1 17.32 18.07L16.89 20.55A0.4 0.4 0 0 0 17.6 20.86L20.82 16.54A0.4 0.4 0 0 0 20.5 15.9L18.46 15.9A0.4 0.4 0 0 1 18.07 15.44Z" })
        ]
      }
    )
  ] });
});
export {
  IconCache
};
