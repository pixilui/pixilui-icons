/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-voice-clone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-voice-clone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voice-clone .f{animation:pxi-voice-clone-f .95s}@keyframes pxi-voice-clone-f{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translate(-4px,-4px)}34%{transform:translate(-4px,-4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(1px,1px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voice-clone .k{animation:pxi-voice-clone-k .95s}@keyframes pxi-voice-clone-k{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:translate(1.6px,1.6px)}34%{transform:translate(1.6px,1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(-.6px,-.6px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voice-clone .w{animation:pxi-voice-clone-w .56s calc(var(--i)*80ms)}@keyframes pxi-voice-clone-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(1,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVoiceClone = forwardRef(function IconVoiceClone2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-voice-clone", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-voice-clone ${className}` : "pxi pxi-voice-clone",
        children: [
          /* @__PURE__ */ jsx("path", { className: "k", d: "M15.5 4.6A3.5 3.5 0 0 0 12.2 2.5H6.5A4 4 0 0 0 2.5 6.5V12.2A3.5 3.5 0 0 0 4.6 15.5" }),
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M8 12A4 4 0 0 1 12 8L17.5 8A4 4 0 0 1 21.5 12L21.5 17.5A4 4 0 0 1 17.5 21.5L12 21.5A4 4 0 0 1 8 17.5Z" }),
            /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "0" }, d: "M11.75 13.75V15.75" }),
            /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "1" }, d: "M14.75 11.75V17.75" }),
            /* @__PURE__ */ jsx("path", { className: "w", style: { "--i": "2" }, d: "M17.75 13.75V15.75" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconVoiceClone
};
