/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-voice-message{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-voice-message *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voice-message .v{animation:pxi-voice-message-v .76s calc(var(--i)*80ms)}@keyframes pxi-voice-message-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1,.25);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(1,1.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1,.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:scale(1,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voice-message .b{animation:pxi-voice-message-b 1s}@keyframes pxi-voice-message-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-3deg) scale(1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(2deg) scale(.98);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-voice-message .b{transform-box:view-box;transform-origin:4px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVoiceMessage = forwardRef(function IconVoiceMessage2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-voice-message", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-voice-message ${className}` : "pxi pxi-voice-message",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "0" }, d: "M7.5 9.2L7.5 12" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "1" }, d: "M10.5 7.35L10.5 13.85" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "2" }, d: "M13.5 8.6L13.5 12.6" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "3" }, d: "M16.5 7.6L16.5 13.6" })
        ]
      }
    )
  ] });
});
export {
  IconVoiceMessage
};
