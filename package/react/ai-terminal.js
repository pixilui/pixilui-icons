/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-terminal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-terminal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-terminal .c{animation:pxi-ai-terminal-c .95s}@keyframes pxi-ai-terminal-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(-.5px)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-terminal .s{animation:pxi-ai-terminal-s .95s}@keyframes pxi-ai-terminal-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(4px) scale(.6);opacity:0}21%,32%{transform:translateX(-7px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}62%{transform:translateX(.8px) rotate(100deg) scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(88deg)}94%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-terminal .f{animation:pxi-ai-terminal-f .95s}@keyframes pxi-ai-terminal-f{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateX(-.2px)}90%{transform:none}}}.pxi-ai-terminal .s{transform-box:view-box;transform-origin:15.6px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiTerminal = forwardRef(function IconAiTerminal2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-terminal", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-terminal ${className}` : "pxi pxi-ai-terminal",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 8A4.5 4.5 0 0 1 6.75 3.5L17.25 3.5A4.5 4.5 0 0 1 21.75 8L21.75 16A4.5 4.5 0 0 1 17.25 20.5L6.75 20.5A4.5 4.5 0 0 1 2.25 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M6.5 8.5L9.65 11.65A0.5 0.5 0 0 1 9.65 12.35L6.5 15.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15.6 8.6Q16.28 11.32 19 12Q16.28 12.68 15.6 15.4Q14.92 12.68 12.2 12Q14.92 11.32 15.6 8.6Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiTerminal
};
