/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-volume-up{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-volume-up *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-up .k{animation:pxi-volume-up-k .9s}@keyframes pxi-volume-up-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.78,.9);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:scale(1.12,1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(.97)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-up .s{animation:pxi-volume-up-s .9s}@keyframes pxi-volume-up-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.3);opacity:0}28%{transform:translateX(-7px) rotate(-90deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}56%{transform:translateX(.8px) rotate(0deg) scale(1.35)}78%{transform:scale(.97)}90%{transform:none}}}.pxi-volume-up .k{transform-box:view-box;transform-origin:2.25px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVolumeUp = forwardRef(function IconVolumeUp2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-volume-up", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-volume-up ${className}` : "pxi pxi-volume-up",
        children: [
          /* @__PURE__ */ jsx("path", { className: "k", d: "M2.25 10.4A1.9 1.9 0 0 1 4.15 8.5L5.83 8.5A1.2 1.2 0 0 0 6.58 8.24L10.06 5.45A1.5 1.5 0 0 1 12.5 6.62L12.5 17.38A1.5 1.5 0 0 1 10.06 18.55L6.58 15.76A1.2 1.2 0 0 0 5.83 15.5L4.15 15.5A1.9 1.9 0 0 1 2.25 13.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18.75 9.1L18.75 14.9M15.85 12L21.65 12" })
        ]
      }
    )
  ] });
});
export {
  IconVolumeUp
};
