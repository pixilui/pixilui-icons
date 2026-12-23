/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-hash{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hash *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hash .v{animation:pxi-hash-v .9s}@keyframes pxi-hash-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:skewX(22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:skewX(-18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:skewX(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hash .h{animation:pxi-hash-h .9s}@keyframes pxi-hash-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-2.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-hash .v{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHash = forwardRef(function IconHash2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-hash", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-hash ${className}` : "pxi pxi-hash",
        children: [
          /* @__PURE__ */ jsx("path", { className: "v", d: "M9.75 3.5L7.25 20.5M16.75 3.5L14.25 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M4 8.75H20.5M3.5 15.25H20" })
        ]
      }
    )
  ] });
});
export {
  IconHash
};
