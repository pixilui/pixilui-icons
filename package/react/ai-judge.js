/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-judge{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-judge *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-judge .h{animation:pxi-ai-judge-h 1s}@keyframes pxi-ai-judge-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:rotate(-26deg)}32%{transform:rotate(-26deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:rotate(26deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-judge .b{animation:pxi-ai-judge-b 1s}@keyframes pxi-ai-judge-b{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(.8px) scale(1.08,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-judge .s{animation:pxi-ai-judge-s 1s}@keyframes pxi-ai-judge-s{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-3px) rotate(45deg) scale(1.15);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateY(.3px) rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-judge .h{transform-box:view-box;transform-origin:2.75px 15.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiJudge = forwardRef(function IconAiJudge2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-judge", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-judge ${className}` : "pxi pxi-ai-judge",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.16 8.32A1.7 1.7 0 0 1 5.16 5.91L6.71 4.36A1.7 1.7 0 0 1 9.12 4.36L13.64 8.88A1.7 1.7 0 0 1 13.64 11.29L12.09 12.84A1.7 1.7 0 0 1 9.68 12.84Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7.4 10.6L2.75 15.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M11.5 21H21.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18.7 11.4Q19.47 13.83 21.9 14.6Q19.47 15.37 18.7 17.8Q17.93 15.37 15.5 14.6Q17.93 13.83 18.7 11.4Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiJudge
};
