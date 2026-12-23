/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-chat{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-chat *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-chat .h{animation:pxi-agent-chat-h .95s}@keyframes pxi-agent-chat-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(1px) scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-1.8px) scale(.98,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateY(.6px) scale(1.04,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-chat .e{animation:pxi-agent-chat-e .95s}@keyframes pxi-agent-chat-e{0%,60%{transform:none}66%{transform:scale(1,.1)}74%{transform:scale(1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-chat .b{animation:pxi-agent-chat-b .95s}@keyframes pxi-agent-chat-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.2);opacity:0}17%,26%{transform:rotate(24deg) scale(.1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{opacity:1}54%{transform:rotate(-5deg) scale(1.1)}74%{transform:rotate(1deg) scale(.98)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-chat .d{animation:pxi-agent-chat-d .48s calc(var(--i)*130ms)}@keyframes pxi-agent-chat-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(0)}66%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(-1px) scale(2)}100%{transform:scale(1)}}}.pxi-agent-chat .b{transform-box:view-box;transform-origin:16px 14px}.pxi-agent-chat .h{transform-box:view-box;transform-origin:8px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentChat = forwardRef(function IconAgentChat2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-chat", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-chat ${className}` : "pxi pxi-agent-chat",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 15.5A3 3 0 0 1 5.5 12.5L10.5 12.5A3 3 0 0 1 13.5 15.5L13.5 18.25A3 3 0 0 1 10.5 21.25L5.5 21.25A3 3 0 0 1 2.5 18.25Z" }),
            /* @__PURE__ */ jsx("path", { d: "M8 12.5V10.25" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M6.25 16.25V17.5M9.75 16.25V17.5" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M11.5 5.75A3 3 0 0 1 14.5 2.75L18.5 2.75A3 3 0 0 1 21.5 5.75L21.5 9.5A2 2 0 0 1 19.5 11.5L18.3 11.5A0.8 0.8 0 0 0 17.5 12.3L17.5 12.75A0.53 0.53 0 0 1 16.6 13.13L15.13 11.72A0.8 0.8 0 0 0 14.58 11.5L13.2 11.5A1.7 1.7 0 0 1 11.5 9.8Z" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "0" }, d: "M14.45 7.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.75 7.1L14.76 7.1" }),
            /* @__PURE__ */ jsx("path", { className: "d", style: { "--i": "1" }, d: "M17.95 7.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.25 7.1L18.26 7.1" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconAgentChat
};
