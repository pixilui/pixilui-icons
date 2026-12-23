/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-translate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-translate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-translate .a{animation:pxi-ai-translate-a .85s}@keyframes pxi-ai-translate-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(1.6px,1.6px) scale(.9)}34%{transform:translate(1.6px,1.6px) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(-.6px,-.5px) scale(1.04)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-translate .b{animation:pxi-ai-translate-b .85s}@keyframes pxi-ai-translate-b{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translate(-1.4px,-1.2px) scale(.9)}42%{transform:translate(-1.4px,-1.2px) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translate(.6px,.5px) scale(1.06)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-translate .s{animation:pxi-ai-translate-s .85s}@keyframes pxi-ai-translate-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-1.5px,1.5px) rotate(-45deg) scale(.5)}42%{transform:translate(-1.5px,1.5px) rotate(-45deg) scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(90deg) scale(1.2)}84%{transform:rotate(90deg) scale(.96)}100%{transform:rotate(90deg)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiTranslate = forwardRef(function IconAiTranslate2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-translate", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-translate ${className}` : "pxi pxi-ai-translate",
        children: [
          /* @__PURE__ */ jsx("g", { className: "a", children: /* @__PURE__ */ jsx("path", { d: "M2.75 6.25H12.25M7.5 6.25V3.75M10.25 6.25C9.5 10.5 7 13.5 3.25 15.25M5 9.5C6.2 12 8.4 14 11.25 15" }) }),
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M12 21L15.61 12.72A0.7 0.7 0 0 1 16.89 12.72L20.5 21M13.6 17.5H18.9" }) }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18.5 2.25Q19.22 4.53 21.5 5.25Q19.22 5.97 18.5 8.25Q17.78 5.97 15.5 5.25Q17.78 4.53 18.5 2.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiTranslate
};
