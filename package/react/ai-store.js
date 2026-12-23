/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-store{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-store *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-store .a{animation:pxi-ai-store-a 1s}@keyframes pxi-ai-store-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.02,.7)}26%{transform:scale(1.02,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:skewY(2deg) scale(1,1.16);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:skewY(-1deg) scale(1,.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-store .s{animation:pxi-ai-store-s 1s}@keyframes pxi-ai-store-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(2.6px) scale(1.1,.6)}28%{transform:translateY(2.6px) scale(1.1,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-1.6px) rotate(60deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateY(.3px) rotate(94deg)}90%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-store .w{animation:pxi-ai-store-w 1s}@keyframes pxi-ai-store-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.03,.93)}28%{transform:scale(1.03,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(.98,1.03)}66%{transform:none}}}.pxi-ai-store .a{transform-box:view-box;transform-origin:12px 3px}.pxi-ai-store .s{transform-box:view-box;transform-origin:12px 16px}.pxi-ai-store .w{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiStore = forwardRef(function IconAiStore2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-store", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-store ${className}` : "pxi pxi-ai-store",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", d: "M4.25 11.5V18A3 3 0 0 0 7.25 21H16.75A3 3 0 0 0 19.75 18V11.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M4.9 3H19.1L21.5 8.25A2.6 2.6 0 0 1 16.6 9.2A2.6 2.6 0 0 1 12 9.2A2.6 2.6 0 0 1 7.4 9.2A2.6 2.6 0 0 1 2.5 8.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 13Q12.6 15.4 15 16Q12.6 16.6 12 19Q11.4 16.6 9 16Q11.4 15.4 12 13Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiStore
};
