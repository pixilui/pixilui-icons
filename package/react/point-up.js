/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-point-up{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-point-up *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-point-up .h{animation:pxi-point-up-h .95s}@keyframes pxi-point-up-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(4px) rotate(-4deg) scale(1.05,.86)}24%{transform:translateY(4px) rotate(-4deg) scale(1.05,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-1.6px) rotate(3deg) scale(.97,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-1px) scale(.98,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-point-up .h{transform-box:view-box;transform-origin:12px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPointUp = forwardRef(function IconPointUp2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-point-up", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-point-up ${className}` : "pxi pxi-point-up",
        children: /* @__PURE__ */ jsx("path", { className: "h", d: "M9 13.4V4.25A1.8 1.8 0 0 1 12.6 4.25V10.25L17.6 11.1A2.9 2.9 0 0 1 20 14.4L19.3 18.3A3.9 3.9 0 0 1 15.5 21.5H12.6A4.6 4.6 0 0 1 9.05 19.8L5.1 15A1.65 1.65 0 0 1 7.6 12.85L9 14.4" })
      }
    )
  ] });
});
export {
  IconPointUp
};
