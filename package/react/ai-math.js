/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-math{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-math *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-math .a{animation:pxi-ai-math-a 1.05s}@keyframes pxi-ai-math-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(190deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:rotate(178deg)}78%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-math .b{animation:pxi-ai-math-b 1.05s}@keyframes pxi-ai-math-b{0%,10%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(190deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(178deg)}86%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-math .c{animation:pxi-ai-math-c 1.05s}@keyframes pxi-ai-math-c{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(190deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(178deg)}92%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-math .s{animation:pxi-ai-math-s 1.05s}@keyframes pxi-ai-math-s{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:rotate(-24deg) scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(100deg) scale(1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(88deg)}96%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-math .s{transform-box:view-box;transform-origin:17.25px 17.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiMath = forwardRef(function IconAiMath2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-math", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-math ${className}` : "pxi pxi-ai-math",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.5 3.1L6.5 9.9M3.1 6.5L9.9 6.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.1 6.5L20.9 6.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3.9 14.9L9.1 20.1M9.1 14.9L3.9 20.1" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17.25 12.75Q18.15 16.35 21.75 17.25Q18.15 18.15 17.25 21.75Q16.35 18.15 12.75 17.25Q16.35 16.35 17.25 12.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiMath
};
