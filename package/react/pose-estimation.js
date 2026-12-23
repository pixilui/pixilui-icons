/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pose-estimation{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pose-estimation *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pose-estimation .u{animation:pxi-pose-estimation-u 1.2s}@keyframes pxi-pose-estimation-u{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(-15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pose-estimation .j{animation:pxi-pose-estimation-j .56s calc(var(--i)*70ms)}@keyframes pxi-pose-estimation-j{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.2)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pose-estimation .l{animation:pxi-pose-estimation-l 1.2s}@keyframes pxi-pose-estimation-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1.12,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(.94,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.1,.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-pose-estimation .u{transform-box:view-box;transform-origin:12px 14.25px}.pxi-pose-estimation .l{transform-box:view-box;transform-origin:12px 14.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPoseEstimation = forwardRef(function IconPoseEstimation2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pose-estimation", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pose-estimation ${className}` : "pxi pxi-pose-estimation",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "u", children: [
            /* @__PURE__ */ jsx("path", { d: "M12 5.5V12.75M10.6 9L7.6 7.8M13.4 9L16.4 7.8" }),
            /* @__PURE__ */ jsx("path", { className: "j", style: { "--i": "0" }, d: "M10.45 4a1.55 1.55 0 1 1 3.1 0a1.55 1.55 0 1 1 -3.1 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "j", style: { "--i": "2" }, d: "M4.7 7.25a1.55 1.55 0 1 1 3.1 0a1.55 1.55 0 1 1 -3.1 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "j", style: { "--i": "3" }, d: "M16.2 7.25a1.55 1.55 0 1 1 3.1 0a1.55 1.55 0 1 1 -3.1 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M11.2 15.5L9 19M12.8 15.5L15 19" }),
          /* @__PURE__ */ jsx("path", { className: "j", style: { "--i": "4" }, d: "M10.45 14.25a1.55 1.55 0 1 1 3.1 0a1.55 1.55 0 1 1 -3.1 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "j", style: { "--i": "5" }, d: "M6.7 20.25a1.55 1.55 0 1 1 3.1 0a1.55 1.55 0 1 1 -3.1 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "j", style: { "--i": "6" }, d: "M14.2 20.25a1.55 1.55 0 1 1 3.1 0a1.55 1.55 0 1 1 -3.1 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconPoseEstimation
};
