/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ring{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ring *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ring .r{animation:pxi-ring-r 1.1s}@keyframes pxi-ring-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.05,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ring .s{animation:pxi-ring-s 1.1s}@keyframes pxi-ring-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(.2);opacity:0}50%{transform:scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}72%{transform:scale(1.3)}88%{transform:none}}}.pxi-ring .r{transform-box:view-box;transform-origin:12px 15px}.pxi-ring .s{transform-box:view-box;transform-origin:12px 6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRing = forwardRef(function IconRing2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ring", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ring ${className}` : "pxi pxi-ring",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.6 15a6.4 6.4 0 1 1 12.8 0a6.4 6.4 0 1 1 -12.8 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M9.09 3.05A0.7 0.7 0 0 1 9.67 2.75L14.33 2.75A0.7 0.7 0 0 1 14.91 3.05L16.02 4.65A0.7 0.7 0 0 1 15.87 5.61L12.43 8.27A0.7 0.7 0 0 1 11.57 8.27L8.13 5.61A0.7 0.7 0 0 1 7.98 4.65Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M4.9 3.4L5.8 4.6M3.6 7L5 7.2M19.1 3.4L18.2 4.6M20.4 7L19 7.2" })
        ]
      }
    )
  ] });
});
export {
  IconRing
};
