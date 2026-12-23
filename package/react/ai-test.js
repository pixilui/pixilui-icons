/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-test{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-test *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-test .f{animation:pxi-ai-test-f 1.1s}@keyframes pxi-ai-test-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(-2deg)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-test .l{animation:pxi-ai-test-l 1.1s}@keyframes pxi-ai-test-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(1,-1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(1,1.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(1,-1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1,1.2)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-test .s{animation:pxi-ai-test-s 1.1s}@keyframes pxi-ai-test-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translate(-1.4px,.6px) rotate(-30deg) scale(.75);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(1px) rotate(25deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateY(2.4px) rotate(-10deg) scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-1px) rotate(100deg) scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-test .f{transform-box:view-box;transform-origin:10.5px 21.25px}.pxi-ai-test .s{transform-box:view-box;transform-origin:19.25px 6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiTest = forwardRef(function IconAiTest2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-test", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-test ${className}` : "pxi pxi-ai-test",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.75 2.75V8.75L2.9 17.4A2.5 2.5 0 0 0 5.05 21.25H15.95A2.5 2.5 0 0 0 18.1 17.4L13.25 8.75V2.75M6.25 2.75H14.75" }),
            /* @__PURE__ */ jsx("path", { className: "l", d: "M5.2 14.5C7 13.4 8.7 13.4 10.5 14.5C12.3 15.6 14 15.6 15.8 14.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M19.25 2.9Q19.87 5.38 22.35 6Q19.87 6.62 19.25 9.1Q18.63 6.62 16.15 6Q18.63 5.38 19.25 2.9Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiTest
};
