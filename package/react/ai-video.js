/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-video{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-video *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-video .b{animation:pxi-ai-video-b .85s}@keyframes pxi-ai-video-b{12%{transform:translateX(-.5px)}26%{transform:translateX(.3px)}40%{transform:translateX(-.4px)}54%{transform:translateX(.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateX(-.6px) rotate(-1.5deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-video .l{animation:pxi-ai-video-l .85s}@keyframes pxi-ai-video-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.72,.9)}52%{transform:scale(.72,.9);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-video .s{animation:pxi-ai-video-s .85s}@keyframes pxi-ai-video-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-25deg) scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(280deg) scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(270deg) scale(1.12)}100%{transform:rotate(270deg)}}}.pxi-ai-video .b{transform-box:view-box;transform-origin:12px 19px}.pxi-ai-video .l{transform-box:view-box;transform-origin:15.75px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiVideo = forwardRef(function IconAiVideo2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-video", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-video ${className}` : "pxi pxi-ai-video",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.25 9.25A4.25 4.25 0 0 1 6.5 5L11.5 5A4.25 4.25 0 0 1 15.75 9.25L15.75 14.75A4.25 4.25 0 0 1 11.5 19L6.5 19A4.25 4.25 0 0 1 2.25 14.75Z" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M15.75 10.74A0.6 0.6 0 0 1 16.04 10.22L19.62 8.04A1.4 1.4 0 0 1 21.75 9.24L21.75 14.76A1.4 1.4 0 0 1 19.62 15.96L16.04 13.78A0.6 0.6 0 0 1 15.75 13.26Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M9 8.5Q9.84 11.16 12.5 12Q9.84 12.84 9 15.5Q8.16 12.84 5.5 12Q8.16 11.16 9 8.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiVideo
};
