/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-image-to-video{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-image-to-video *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-to-video .f{animation:pxi-image-to-video-f .85s}@keyframes pxi-image-to-video-f{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-.8px)}82%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-to-video .o{animation:pxi-image-to-video-o .85s}@keyframes pxi-image-to-video-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translate(8.5px,-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}41%{transform:translate(8.5px,-.6px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-to-video .t{animation:pxi-image-to-video-t .85s}@keyframes pxi-image-to-video-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1px) scale(.8)}44%{transform:translateX(-1px) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(1.2px) scale(1.12)}82%{transform:translateX(-.2px) scale(.98)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconImageToVideo = forwardRef(function IconImageToVideo2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-image-to-video", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-image-to-video ${className}` : "pxi pxi-image-to-video",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.5 20.5L7.5 20.5A4.75 4.75 0 0 1 2.75 15.75L2.75 8.25A4.75 4.75 0 0 1 7.5 3.5L16.5 3.5A4.75 4.75 0 0 1 21.25 8.25L21.25 9.5" }),
            /* @__PURE__ */ jsx("path", { d: "M3.2 16L6.82 12.62A1.4 1.4 0 0 1 8.7 12.59L10.75 14.4" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M7.1 7.75a0.9 0.9 0 1 1 1.8 0a0.9 0.9 0 1 1 -1.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M13.98 15.44A1.67 1.67 0 0 1 16.46 13.98L19.27 15.54A1.67 1.67 0 0 1 19.27 18.46L16.46 20.02A1.67 1.67 0 0 1 13.98 18.56Z" })
        ]
      }
    )
  ] });
});
export {
  IconImageToVideo
};
