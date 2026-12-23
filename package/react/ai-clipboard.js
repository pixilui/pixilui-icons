/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-clipboard{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-clipboard *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-clipboard .c{animation:pxi-ai-clipboard-c .9s}@keyframes pxi-ai-clipboard-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(0) scale(1,.7)}28%{transform:scale(1,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1,1.05)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-clipboard .k{animation:pxi-ai-clipboard-k .9s}@keyframes pxi-ai-clipboard-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(-1.6px) rotate(-8deg)}34%{transform:translateY(-1.6px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(.5px) rotate(0deg) scale(1.06,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-clipboard .s{animation:pxi-ai-clipboard-s .9s}@keyframes pxi-ai-clipboard-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:rotate(90deg) scale(0)}40%{transform:rotate(-150deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(8deg) scale(1.3)}88%{transform:scale(.98)}}}.pxi-ai-clipboard .c{transform-box:view-box;transform-origin:12px 3px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiClipboard = forwardRef(function IconAiClipboard2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-clipboard", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-clipboard ${className}` : "pxi pxi-ai-clipboard",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M8 4H7.25A4 4 0 0 0 3.25 8V17.5A4 4 0 0 0 7.25 21.5H16.75A4 4 0 0 0 20.75 17.5V8A4 4 0 0 0 16.75 4H16" }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M8 3.95A1.7 1.7 0 0 1 9.7 2.25L14.3 2.25A1.7 1.7 0 0 1 16 3.95L16 4.3A1.7 1.7 0 0 1 14.3 6L9.7 6A1.7 1.7 0 0 1 8 4.3Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 9.6Q12.96 12.64 16 13.6Q12.96 14.56 12 17.6Q11.04 14.56 8 13.6Q11.04 12.64 12 9.6Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiClipboard
};
