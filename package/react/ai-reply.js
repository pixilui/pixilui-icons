/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-reply{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-reply *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-reply .a{animation:pxi-ai-reply-a .85s}@keyframes pxi-ai-reply-a{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{stroke-dashoffset:-1;opacity:1}24.1%,30%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}31%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-reply .h{animation:pxi-ai-reply-h .85s}@keyframes pxi-ai-reply-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateX(4px) scale(.5);opacity:0}21%,46%{transform:translateX(8px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translateX(-1.6px) scale(1.08)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-reply .s{animation:pxi-ai-reply-s .85s}@keyframes pxi-ai-reply-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-45deg) scale(.4)}30%{transform:rotate(-45deg) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:rotate(90deg) scale(1.3)}76%{transform:rotate(90deg) scale(.97)}100%{transform:rotate(90deg)}}}.pxi-ai-reply [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiReply = forwardRef(function IconAiReply2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-reply", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-reply ${className}` : "pxi pxi-ai-reply",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M20.5 18.75A7.5 7.5 0 0 0 13 11.25H3.5" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M9.5 5.5L3.85 10.58A0.9 0.9 0 0 0 3.85 11.92L9.5 17" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18.4 2.3Q19.29 5.11 22.1 6Q19.29 6.89 18.4 9.7Q17.51 6.89 14.7 6Q17.51 5.11 18.4 2.3Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiReply
};
