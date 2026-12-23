/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-volume-down{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-volume-down *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-down .k{animation:pxi-volume-down-k .9s}@keyframes pxi-volume-down-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.08);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.04)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-down .s{animation:pxi-volume-down-s .9s}@keyframes pxi-volume-down-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(1px) scale(1.25,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(-3px) scale(.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(.4px) scale(1.15,1)}84%{transform:none}}}.pxi-volume-down .k{transform-box:view-box;transform-origin:2.25px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVolumeDown = forwardRef(function IconVolumeDown2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-volume-down", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-volume-down ${className}` : "pxi pxi-volume-down",
        children: [
          /* @__PURE__ */ jsx("path", { className: "k", d: "M2.25 10.4A1.9 1.9 0 0 1 4.15 8.5L5.83 8.5A1.2 1.2 0 0 0 6.58 8.24L10.06 5.45A1.5 1.5 0 0 1 12.5 6.62L12.5 17.38A1.5 1.5 0 0 1 10.06 18.55L6.58 15.76A1.2 1.2 0 0 0 5.83 15.5L4.15 15.5A1.9 1.9 0 0 1 2.25 13.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15.85 12L21.65 12" })
        ]
      }
    )
  ] });
});
export {
  IconVolumeDown
};
