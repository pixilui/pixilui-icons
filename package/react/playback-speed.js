/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-playback-speed{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-playback-speed *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-playback-speed .n{animation:pxi-playback-speed-n 1s}@keyframes pxi-playback-speed-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-140deg)}30%{transform:rotate(-140deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:rotate(52deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(26deg);animation-timing-function:ease-in-out}68%{transform:rotate(42deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-playback-speed .r{animation:pxi-playback-speed-r 1s}@keyframes pxi-playback-speed-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-26deg)}30%{transform:rotate(-26deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(-5deg)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-playback-speed .d{animation:pxi-playback-speed-d .4s calc(var(--i)*70ms)}@keyframes pxi-playback-speed-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(1.7)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-playback-speed .l{animation:pxi-playback-speed-l 1s}@keyframes pxi-playback-speed-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.4,1)}30%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:scale(1.7,1)}74%{transform:none}}}.pxi-playback-speed .n{transform-box:view-box;transform-origin:12px 12.5px}.pxi-playback-speed .r{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPlaybackSpeed = forwardRef(function IconPlaybackSpeed2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-playback-speed", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-playback-speed ${className}` : "pxi pxi-playback-speed",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.2 18.3A9.25 9.25 0 1 1 18.8 18.3" }),
            /* @__PURE__ */ jsx("path", { className: "n", d: "M12 12.5L16.25 8.25" }),
            /* @__PURE__ */ jsx("path", { d: "M11 12.5a1 1 0 1 1 2 0a1 1 0 1 1 -2 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M6.75 12.5H6.76" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M8.3 8.8H8.31" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M12 7.2H12.01" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M9.5 19H14.5" })
        ]
      }
    )
  ] });
});
export {
  IconPlaybackSpeed
};
