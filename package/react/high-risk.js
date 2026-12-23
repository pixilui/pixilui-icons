/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-high-risk{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-high-risk *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-high-risk .o{animation:pxi-high-risk-spin .55s cubic-bezier(.34,1.56,.64,1)}@keyframes pxi-high-risk-spin{from{transform:rotate(-90deg) scale(.6)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-high-risk .s{animation:pxi-draw .26s cubic-bezier(.23,1,.32,1) .2s both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-high-risk .d{animation:pxi-pop0 .3s cubic-bezier(.34,1.56,.64,1) .4s both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-high-risk .p{animation:pxi-high-risk-shake .4s ease-in-out .55s}@keyframes pxi-high-risk-shake{20%{transform:translateX(-1.6px) rotate(-3deg)}40%{transform:translateX(1.4px) rotate(2deg)}60%{transform:translateX(-.9px)}80%{transform:translateX(.4px)}}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-pop0{from{transform:scale(0)}}}.pxi-high-risk .s{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHighRisk = forwardRef(function IconHighRisk2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-high-risk", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-high-risk ${className}` : "pxi pxi-high-risk",
        children: /* @__PURE__ */ jsxs("g", { className: "p", children: [
          /* @__PURE__ */ jsx("path", { className: "o", d: "M9.45 3.37A3.6 3.6 0 0 1 14.55 3.37L20.63 9.45A3.6 3.6 0 0 1 20.63 14.55L14.55 20.63A3.6 3.6 0 0 1 9.45 20.63L3.37 14.55A3.6 3.6 0 0 1 3.37 9.45Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M12 7.75L12 12.5" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M11.7 16a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 16L12.01 16" })
        ] })
      }
    )
  ] });
});
export {
  IconHighRisk
};
