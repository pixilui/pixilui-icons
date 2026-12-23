/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-game{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-game *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-game .c{animation:pxi-ai-game-c .9s}@keyframes pxi-ai-game-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(-.8px) rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateX(.8px) rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-game .s{animation:pxi-ai-game-s .9s}@keyframes pxi-ai-game-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:rotate(90deg) scale(1.35);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:rotate(90deg) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(180deg) scale(1.35)}88%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}}.pxi-ai-game .c{transform-box:view-box;transform-origin:12px 12.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiGame = forwardRef(function IconAiGame2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-game", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-game ${className}` : "pxi pxi-ai-game",
        children: /* @__PURE__ */ jsxs("g", { className: "c", children: [
          /* @__PURE__ */ jsx("path", { d: "M7 6.25H17C19 6.25 20.4 7.6 20.8 9.5L22 15.4C22.4 17.4 21 19 19.2 19C18 19 17.1 18.4 16.5 17.4L15.75 16.1H8.25L7.5 17.4C6.9 18.4 6 19 4.8 19C3 19 1.6 17.4 2 15.4L3.2 9.5C3.6 7.6 5 6.25 7 6.25Z" }),
          /* @__PURE__ */ jsx("path", { d: "M7.75 9.25V12.75M6 11H9.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15.75 8.3Q16.4 10.35 18.45 11Q16.4 11.65 15.75 13.7Q15.1 11.65 13.05 11Q15.1 10.35 15.75 8.3Z" })
        ] })
      }
    )
  ] });
});
export {
  IconAiGame
};
