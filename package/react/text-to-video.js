/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-text-to-video{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-to-video *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-video .l{animation:pxi-text-to-video-l .64s calc(var(--i)*90ms)}@keyframes pxi-text-to-video-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateX(8px);opacity:0}27%,34%{transform:translateX(-5px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}76%{transform:translateX(.5px)}100%{transform:translateX(0)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-video .a{animation:pxi-text-to-video-a .95s}@keyframes pxi-text-to-video-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(4px);opacity:0}19%,22%{transform:translateY(-5px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{opacity:1}48%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-video .v{animation:pxi-text-to-video-v .95s}@keyframes pxi-text-to-video-v{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(1.6px) scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.6px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-video .t{animation:pxi-text-to-video-t .95s}@keyframes pxi-text-to-video-t{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0)}48%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(8deg) scale(1.4)}92%{transform:scale(.98)}}}.pxi-text-to-video [pathLength]{stroke-dasharray:1}.pxi-text-to-video .v{transform-box:view-box;transform-origin:14.4px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTextToVideo = forwardRef(function IconTextToVideo2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-text-to-video", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-text-to-video ${className}` : "pxi pxi-text-to-video",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M3 4H12.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M3 8.5H9.5" }),
          /* @__PURE__ */ jsxs("g", { className: "v", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.5 15A3.25 3.25 0 0 1 10.75 11.75L18 11.75A3.25 3.25 0 0 1 21.25 15L21.25 18.25A3.25 3.25 0 0 1 18 21.5L10.75 21.5A3.25 3.25 0 0 1 7.5 18.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "t", d: "M12.98 15.93A0.72 0.72 0 0 1 14.05 15.3L15.26 15.97A0.72 0.72 0 0 1 15.26 17.23L14.05 17.9A0.72 0.72 0 0 1 12.98 17.27Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M15.75 4H17.25A3 3 0 0 1 20.25 7V8M18.4 6.6L20.3 8.4L22 6.6" })
        ]
      }
    )
  ] });
});
export {
  IconTextToVideo
};
