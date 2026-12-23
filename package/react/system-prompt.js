/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-system-prompt{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-system-prompt *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-system-prompt .g{animation:pxi-system-prompt-g 1.05s}@keyframes pxi-system-prompt-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(148deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(131deg)}94%{transform:rotate(135deg)}100%{transform:rotate(135deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-system-prompt .c{animation:pxi-system-prompt-c 1.05s}@keyframes pxi-system-prompt-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1px)}28%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateX(1px)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-system-prompt .l{animation:pxi-system-prompt-l 1.05s}@keyframes pxi-system-prompt-l{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}29%{opacity:1}58%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-system-prompt .w{animation:pxi-system-prompt-w 1.05s}@keyframes pxi-system-prompt-w{0%,30%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}}.pxi-system-prompt [pathLength]{stroke-dasharray:1}.pxi-system-prompt .g{transform-box:view-box;transform-origin:17.4px 17.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSystemPrompt = forwardRef(function IconSystemPrompt2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-system-prompt", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-system-prompt ${className}` : "pxi pxi-system-prompt",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M11.5 19.5H6.75A4.5 4.5 0 0 1 2.25 15V8A4.5 4.5 0 0 1 6.75 3.5H17.25A4.5 4.5 0 0 1 21.75 8V10.75" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M6.25 8L8.28 10.11A0.7 0.7 0 0 1 8.28 11.09L6.25 13.2" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M11.75 8.25H16" }),
          /* @__PURE__ */ jsx("path", { className: "g", d: "M16.13 14.54A0.78 0.78 0 0 0 16.61 13.85L16.62 13.71A0.67 0.67 0 0 1 17.29 13.06L17.51 13.06A0.67 0.67 0 0 1 18.18 13.71L18.19 13.85A0.78 0.78 0 0 0 18.67 14.54L18.67 14.54A0.78 0.78 0 0 0 19.49 14.39L19.6 14.29A0.67 0.67 0 0 1 20.53 14.31L20.69 14.47A0.67 0.67 0 0 1 20.71 15.4L20.61 15.51A0.78 0.78 0 0 0 20.46 16.33L20.46 16.33A0.78 0.78 0 0 0 21.15 16.81L21.29 16.82A0.67 0.67 0 0 1 21.94 17.49L21.94 17.71A0.67 0.67 0 0 1 21.29 18.38L21.15 18.39A0.78 0.78 0 0 0 20.46 18.87L20.46 18.87A0.78 0.78 0 0 0 20.61 19.69L20.71 19.8A0.67 0.67 0 0 1 20.69 20.73L20.53 20.89A0.67 0.67 0 0 1 19.6 20.91L19.49 20.81A0.78 0.78 0 0 0 18.67 20.66L18.67 20.66A0.78 0.78 0 0 0 18.19 21.35L18.18 21.49A0.67 0.67 0 0 1 17.51 22.14L17.29 22.14A0.67 0.67 0 0 1 16.62 21.49L16.61 21.35A0.78 0.78 0 0 0 16.13 20.66L16.13 20.66A0.78 0.78 0 0 0 15.31 20.81L15.2 20.91A0.67 0.67 0 0 1 14.27 20.89L14.11 20.73A0.67 0.67 0 0 1 14.09 19.8L14.19 19.69A0.78 0.78 0 0 0 14.34 18.87L14.34 18.87A0.78 0.78 0 0 0 13.65 18.39L13.51 18.38A0.67 0.67 0 0 1 12.86 17.71L12.86 17.49A0.67 0.67 0 0 1 13.51 16.82L13.65 16.81A0.78 0.78 0 0 0 14.34 16.33L14.34 16.33A0.78 0.78 0 0 0 14.19 15.51L14.09 15.4A0.67 0.67 0 0 1 14.11 14.47L14.27 14.31A0.67 0.67 0 0 1 15.2 14.29L15.31 14.39A0.78 0.78 0 0 0 16.13 14.54Z" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M17.1 17.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.4 17.6L17.41 17.6" })
        ]
      }
    )
  ] });
});
export {
  IconSystemPrompt
};
