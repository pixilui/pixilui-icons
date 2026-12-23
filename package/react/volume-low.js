/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-volume-low{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-volume-low *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-low .s{animation:pxi-volume-low-s .75s}@keyframes pxi-volume-low-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.94,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(1.05,1.04)}64%{transform:scale(.99)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-low .w{animation:pxi-volume-low-w .75s}@keyframes pxi-volume-low-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(3px);opacity:0}19%,30%{transform:translateX(-3px) scale(1,.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}64%{transform:translateX(1.1px) scale(1,1.1)}84%{transform:translateX(-.1px)}}}.pxi-volume-low .s{transform-box:view-box;transform-origin:2.25px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVolumeLow = forwardRef(function IconVolumeLow2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-volume-low", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-volume-low ${className}` : "pxi pxi-volume-low",
        children: [
          /* @__PURE__ */ jsx("path", { className: "s", d: "M2.25 10.4A1.9 1.9 0 0 1 4.15 8.5L5.83 8.5A1.2 1.2 0 0 0 6.58 8.24L11.07 4.68A1.5 1.5 0 0 1 13.5 5.85L13.5 18.15A1.5 1.5 0 0 1 11.07 19.32L6.58 15.76A1.2 1.2 0 0 0 5.83 15.5L4.15 15.5A1.9 1.9 0 0 1 2.25 13.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M16.56 8.33A6.25 6.25 0 0 1 16.56 15.67" })
        ]
      }
    )
  ] });
});
export {
  IconVolumeLow
};
