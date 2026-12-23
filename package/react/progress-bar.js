/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-progress-bar{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-progress-bar *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-progress-bar .b{animation:pxi-progress-bar-b 1.1s}@keyframes pxi-progress-bar-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(.04,1)}20%{transform:scale(.04,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(.7,1)}52%{transform:scale(.76,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1.62,1)}80%{transform:scale(1.62,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-progress-bar .f{animation:pxi-progress-bar-f 1.1s}@keyframes pxi-progress-bar-f{0%,68%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.03,1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}}.pxi-progress-bar .b{transform-box:view-box;transform-origin:5.75px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconProgressBar = forwardRef(function IconProgressBar2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-progress-bar", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-progress-bar ${className}` : "pxi pxi-progress-bar",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2 12A3.75 3.75 0 0 1 5.75 8.25L18.25 8.25A3.75 3.75 0 0 1 22 12L22 12A3.75 3.75 0 0 1 18.25 15.75L5.75 15.75A3.75 3.75 0 0 1 2 12Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M5.75 12H13.5" })
        ]
      }
    )
  ] });
});
export {
  IconProgressBar
};
