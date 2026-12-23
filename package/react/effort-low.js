/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-effort-low{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-effort-low *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-effort-low .k{animation:pxi-effort-low-k .95s}@keyframes pxi-effort-low-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.9)}40%{transform:scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(1.03)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-effort-low .h{animation:pxi-effort-low-h .95s}@keyframes pxi-effort-low-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(100deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-effort-low .t{animation:pxi-effort-low-t .95s}@keyframes pxi-effort-low-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.4);opacity:.3}56%{transform:scale(.4);opacity:.3;animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.8);opacity:1}94%{transform:none}}}.pxi-effort-low .h{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEffortLow = forwardRef(function IconEffortLow2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-effort-low", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-effort-low ${className}` : "pxi pxi-effort-low",
        children: [
          /* @__PURE__ */ jsx("path", { className: "k", d: "M5.5 13a6.5 6.5 0 1 1 13 0a6.5 6.5 0 1 1 -13 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M8.45 15.05L10.61 13.8" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "0" }, d: "M2.99 18.2L3.69 17.8" })
        ]
      }
    )
  ] });
});
export {
  IconEffortLow
};
