/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-text-size{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-size *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-size .a{animation:pxi-text-size-a 1s}@keyframes pxi-text-size-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(.42)}40%{transform:scale(.42);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1.08)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-size .b{animation:pxi-text-size-b 1s}@keyframes pxi-text-size-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(1.75)}40%{transform:scale(1.75);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(.9)}90%{transform:none}}}.pxi-text-size .a{transform-box:view-box;transform-origin:3.5px 20px}.pxi-text-size .b{transform-box:view-box;transform-origin:21.5px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTextSize = forwardRef(function IconTextSize2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-text-size", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-text-size ${className}` : "pxi pxi-text-size",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M0.99 20L7.04 5.6A0.5 0.5 0 0 1 7.96 5.6L14.01 20M3.2 14.73H11.8" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.55 20L18.29 13.16A0.5 0.5 0 0 1 19.21 13.16L21.95 20M16.64 17.28H20.86" })
        ]
      }
    )
  ] });
});
export {
  IconTextSize
};
