/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-scale-weight{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-scale-weight *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scale-weight .f{animation:pxi-scale-weight-f 1.05s}@keyframes pxi-scale-weight-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.05,.86)}22%{transform:scale(1.05,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(.99,1.03)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scale-weight .n{animation:pxi-scale-weight-n 1.05s}@keyframes pxi-scale-weight-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:rotate(-62deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(52deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-scale-weight .n{transform-box:view-box;transform-origin:12px 13.4px}.pxi-scale-weight .f{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconScaleWeight = forwardRef(function IconScaleWeight2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-scale-weight", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-scale-weight ${className}` : "pxi pxi-scale-weight",
        children: /* @__PURE__ */ jsxs("g", { className: "f", children: [
          /* @__PURE__ */ jsx("path", { d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { d: "M6.4 10.6A7.4 7.4 0 0 1 17.6 10.6L15.1 13.75H8.9Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M12 13.4L13.4 9.4" })
        ] })
      }
    )
  ] });
});
export {
  IconScaleWeight
};
