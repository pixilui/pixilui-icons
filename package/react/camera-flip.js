/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-camera-flip{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-camera-flip *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-camera-flip .b{animation:pxi-camera-flip-b 1s}@keyframes pxi-camera-flip-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.06,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.08,.98)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-camera-flip .s{animation:pxi-camera-flip-s 1s}@keyframes pxi-camera-flip-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(-385deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(-355deg)}100%{transform:rotate(-360deg)}}}.pxi-camera-flip .b{transform-box:view-box;transform-origin:12px 12px}.pxi-camera-flip .s{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCameraFlip = forwardRef(function IconCameraFlip2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-camera-flip", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-camera-flip ${className}` : "pxi pxi-camera-flip",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M8.2 5.1A2.5 2.5 0 0 1 10.3 3.75H13.7A2.5 2.5 0 0 1 15.8 5.1L16.4 6.25H17.75A4 4 0 0 1 21.75 10.25V16A4 4 0 0 1 17.75 20H6.25A4 4 0 0 1 2.25 16V10.25A4 4 0 0 1 6.25 6.25H7.6Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.81 12.15A3.3 3.3 0 0 1 14.7 11.11M15.19 13.85A3.3 3.3 0 0 1 9.3 14.89M15.3 8.9L15.3 10.9A0.4 0.4 0 0 1 14.9 11.3L12.9 11.3M8.7 17.1L8.7 15.1A0.4 0.4 0 0 1 9.1 14.7L11.1 14.7" })
        ]
      }
    )
  ] });
});
export {
  IconCameraFlip
};
