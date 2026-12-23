/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-chat{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-chat *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-chat .b{animation:pxi-ai-chat-b .85s}@keyframes pxi-ai-chat-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.3);opacity:0}17%,20%{transform:rotate(-14deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{opacity:1}48%{transform:rotate(3deg) scale(1.07)}70%{transform:rotate(-1deg) scale(.98)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-chat .s{animation:pxi-ai-chat-s .85s}@keyframes pxi-ai-chat-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:rotate(-120deg) scale(0)}34%{transform:rotate(-120deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(8deg) scale(1.25)}82%{transform:scale(.97)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-chat .d{animation:pxi-ai-chat-d .48s calc(var(--i)*110ms)}@keyframes pxi-ai-chat-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(0)}62%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateY(-1px) scale(1.8)}100%{transform:scale(1)}}}.pxi-ai-chat .b{transform-box:view-box;transform-origin:4px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiChat = forwardRef(function IconAiChat2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-chat", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-chat ${className}` : "pxi pxi-ai-chat",
        children: [
          /* @__PURE__ */ jsx("g", { className: "b", children: /* @__PURE__ */ jsx("path", { d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }) }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.75 7.4Q9.52 9.83 11.95 10.6Q9.52 11.37 8.75 13.8Q7.98 11.37 5.55 10.6Q7.98 9.83 8.75 7.4Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M13.7 10.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14 10.6L14.01 10.6" }),
          /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M16.7 10.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17 10.6L17.01 10.6" })
        ]
      }
    )
  ] });
});
export {
  IconAiChat
};
