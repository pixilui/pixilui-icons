/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-timeline{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-timeline *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-timeline .d{animation:pxi-timeline-d .48s calc(var(--i)*190ms)}@keyframes pxi-timeline-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.3)}82%{transform:scale(.97)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-timeline .l{animation:pxi-timeline-l .56s calc(var(--i)*190ms)}@keyframes pxi-timeline-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}35%{opacity:1}70%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-timeline .t{animation:pxi-timeline-t .56s calc(var(--i)*170ms)}@keyframes pxi-timeline-t{0%,8%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateX(1.4px)}76%{transform:translateX(-.2px)}}}.pxi-timeline [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTimeline = forwardRef(function IconTimeline2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-timeline", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-timeline ${className}` : "pxi pxi-timeline",
        children: [
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M3.6 4.65a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M3.6 12a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "2" }, d: "M3.6 19.35a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "0" }, d: "M5.5 6.55V10.1" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", style: { "--i": "1" }, d: "M5.5 13.9V17.45" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "0" }, d: "M11 4.65L20.75 4.65" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "1" }, d: "M11 12L17.25 12" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "2" }, d: "M11 19.35L20.75 19.35" })
        ]
      }
    )
  ] });
});
export {
  IconTimeline
};
