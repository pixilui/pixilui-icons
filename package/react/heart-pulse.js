/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-heart-pulse{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-heart-pulse *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heart-pulse .h{animation:pxi-heart-pulse-h 1.05s}@keyframes pxi-heart-pulse-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(1.1)}40%{transform:scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.07)}74%{transform:scale(.99)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heart-pulse .l{animation:pxi-heart-pulse-l 1.05s}@keyframes pxi-heart-pulse-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:linear}21%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}}.pxi-heart-pulse [pathLength]{stroke-dasharray:1}.pxi-heart-pulse .h{transform-box:view-box;transform-origin:12px 12px}.pxi-heart-pulse .l{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHeartPulse = forwardRef(function IconHeartPulse2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-heart-pulse", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-heart-pulse ${className}` : "pxi pxi-heart-pulse",
        children: [
          /* @__PURE__ */ jsx("path", { className: "h", d: "M3.6 11.25A6 6 0 0 1 2.75 8.75A5.1 5.1 0 0 1 7.75 3.75C9.4 3.75 11 4.7 12 6.1C13 4.7 14.6 3.75 16.25 3.75A5.1 5.1 0 0 1 21.25 8.75C21.25 13.5 16.2 17.4 13.4 20A2 2 0 0 1 10.6 20C9.5 19 8 17.75 6.6 16.25" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M2.75 13.75L7.2 13.75A0.5 0.5 0 0 0 7.64 13.49L9.02 10.89A0.5 0.5 0 0 1 9.92 10.92L11.82 15.05A0.5 0.5 0 0 0 12.72 15.07L13.86 12.78A0.5 0.5 0 0 1 14.31 12.5L16.75 12.5" })
        ]
      }
    )
  ] });
});
export {
  IconHeartPulse
};
