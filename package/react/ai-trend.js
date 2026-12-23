/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-trend{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-trend *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-trend .l{animation:pxi-ai-trend-l .95s}@keyframes pxi-ai-trend-l{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-trend .s{animation:pxi-ai-trend-s .95s}@keyframes pxi-ai-trend-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0)}24%{transform:translate(-16px,11px) scale(0);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-11px,6.6px) rotate(90deg) scale(.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}45%{transform:translate(-7px,9px) rotate(180deg) scale(.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(-.4px,.6px) rotate(270deg) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(360deg) scale(1.25)}100%{transform:rotate(360deg)}}}.pxi-ai-trend [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiTrend = forwardRef(function IconAiTrend2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-trend", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-trend ${className}` : "pxi pxi-ai-trend",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M2.75 17.5L7.59 12.44A1 1 0 0 1 8.97 12.38L11.51 14.6A1 1 0 0 0 12.91 14.51L16.6 10.4" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18.6 2.3Q19.49 5.11 22.3 6Q19.49 6.89 18.6 9.7Q17.71 6.89 14.9 6Q17.71 5.11 18.6 2.3Z" }),
          /* @__PURE__ */ jsx("path", { d: "M2.75 21.25H21.25" })
        ]
      }
    )
  ] });
});
export {
  IconAiTrend
};
