/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-prompt-template{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-prompt-template *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-template .w{animation:pxi-prompt-template-w 1s}@keyframes pxi-prompt-template-w{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(5px);opacity:0}19%,30%{transform:translateY(-7px) scale(1.4,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{opacity:1}56%{transform:translateY(.4px) scale(1.7,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-template .l{animation:pxi-prompt-template-l 1s}@keyframes pxi-prompt-template-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-2px)}36%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(-.4px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-template .r{animation:pxi-prompt-template-r 1s}@keyframes pxi-prompt-template-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(2px)}36%{transform:translateX(2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(.4px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-prompt-template .f{animation:pxi-prompt-template-f 1s}@keyframes pxi-prompt-template-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.03,.97)}38%{transform:scale(1.03,.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.98,1.03)}72%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPromptTemplate = forwardRef(function IconPromptTemplate2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-prompt-template", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-prompt-template ${className}` : "pxi pxi-prompt-template",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2 9.75A4.25 4.25 0 0 1 6.25 5.5L17.75 5.5A4.25 4.25 0 0 1 22 9.75L22 14.25A4.25 4.25 0 0 1 17.75 18.5L6.25 18.5A4.25 4.25 0 0 1 2 14.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M9 9C7.75 9 7.75 9.75 7.75 10.6C7.75 11.4 7.25 12 6.5 12C7.25 12 7.75 12.6 7.75 13.4C7.75 14.25 7.75 15 9 15" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M15 9C16.25 9 16.25 9.75 16.25 10.6C16.25 11.4 16.75 12 17.5 12C16.75 12 16.25 12.6 16.25 13.4C16.25 14.25 16.25 15 15 15" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M11 12H13" })
        ]
      }
    )
  ] });
});
export {
  IconPromptTemplate
};
