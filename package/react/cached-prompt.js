/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cached-prompt{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cached-prompt *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cached-prompt .b{animation:pxi-cached-prompt-b .9s}@keyframes pxi-cached-prompt-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(1.6px) skewX(0deg);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translateX(-9px) skewX(-14deg);opacity:0}31%{transform:translateX(-10px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{opacity:1}50%{transform:translateX(1.4px) skewX(-10deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateX(-.3px) skewX(3deg)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cached-prompt .c{animation:pxi-cached-prompt-c .9s}@keyframes pxi-cached-prompt-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1px)}32%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(1.2px)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cached-prompt .w{animation:pxi-cached-prompt-w .9s}@keyframes pxi-cached-prompt-w{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(1px) skewX(-3deg)}74%{transform:translateX(-.2px)}88%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCachedPrompt = forwardRef(function IconCachedPrompt2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cached-prompt", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-cached-prompt ${className}` : "pxi pxi-cached-prompt",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 9A4.5 4.5 0 0 1 6.75 4.5L17.25 4.5A4.5 4.5 0 0 1 21.75 9L21.75 15A4.5 4.5 0 0 1 17.25 19.5L6.75 19.5A4.5 4.5 0 0 1 2.25 15Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M6.25 9L8.57 11.53A0.7 0.7 0 0 1 8.57 12.47L6.25 15" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.57 9.1A0.37 0.37 0 0 0 14.9 8.81L12.75 12.08A0.5 0.5 0 0 0 13.17 12.86L14.28 12.86A0.5 0.5 0 0 1 14.76 13.47L14.43 14.9A0.37 0.37 0 0 0 15.1 15.19L17.25 11.92A0.5 0.5 0 0 0 16.83 11.14L15.72 11.14A0.5 0.5 0 0 1 15.24 10.53Z" })
        ] })
      }
    )
  ] });
});
export {
  IconCachedPrompt
};
