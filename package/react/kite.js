/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-kite{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-kite *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-kite .k{animation:pxi-kite-k 1.2s}@keyframes pxi-kite-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-1px,2.4px) rotate(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translate(.6px,-1.2px) rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translateY(.5px) rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-kite .t{animation:pxi-kite-t 1.2s}@keyframes pxi-kite-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(1.6px) skewX(36deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:skewX(-30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:skewX(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:skewX(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}.pxi-kite .k{transform-box:view-box;transform-origin:9px 15px}.pxi-kite .t{transform-box:view-box;transform-origin:9px 15px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconKite = forwardRef(function IconKite2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-kite", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-kite ${className}` : "pxi pxi-kite",
        children: [
          /* @__PURE__ */ jsx("g", { className: "k", children: /* @__PURE__ */ jsx("path", { d: "M20.5 3.5L18.5 12.25L9 15L11.75 5.5ZM20.5 3.5L9 15M11.75 5.5L18.5 12.25" }) }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M9 15C7.5 16 9.5 18.25 7.5 19.25C5.75 20.1 5.25 18 3 20.5" })
        ]
      }
    )
  ] });
});
export {
  IconKite
};
