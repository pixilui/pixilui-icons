/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-chip{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-chip *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-chip .t{animation:pxi-ai-chip-t .8s}@keyframes pxi-ai-chip-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-chip .l{animation:pxi-ai-chip-l .8s}@keyframes pxi-ai-chip-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(1.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateX(-1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-chip .b{animation:pxi-ai-chip-b .8s}@keyframes pxi-ai-chip-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-chip .r{animation:pxi-ai-chip-r .8s}@keyframes pxi-ai-chip-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-1.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateX(1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(-.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-chip .c{animation:pxi-ai-chip-c .8s}@keyframes pxi-ai-chip-c{0%,24%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:scale(.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.03)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-chip .s{animation:pxi-ai-chip-s .8s}@keyframes pxi-ai-chip-s{0%,16%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:rotate(-45deg) scale(.45);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:rotate(90deg) scale(1.22)}84%{transform:rotate(90deg) scale(.96)}100%{transform:rotate(90deg)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiChip = forwardRef(function IconAiChip2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-chip", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-chip ${className}` : "pxi pxi-ai-chip",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M4.25 8.5A4.25 4.25 0 0 1 8.5 4.25L15.5 4.25A4.25 4.25 0 0 1 19.75 8.5L19.75 15.5A4.25 4.25 0 0 1 15.5 19.75L8.5 19.75A4.25 4.25 0 0 1 4.25 15.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M9 4.25L9 2M15 4.25L15 2" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M19.75 9L22 9M19.75 15L22 15" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15 19.75L15 22M9 19.75L9 22" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M4.25 15L2 15M4.25 9L2 9" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 7.75Q13.02 10.98 16.25 12Q13.02 13.02 12 16.25Q10.98 13.02 7.75 12Q10.98 10.98 12 7.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiChip
};
