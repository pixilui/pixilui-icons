/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-audio{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-audio *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-audio .v{animation:pxi-ai-audio-v .52s calc(var(--i)*75ms)}@keyframes pxi-ai-audio-v{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(1,.45);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1,1.3)}78%{transform:scale(1,.92)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-audio .s{animation:pxi-ai-audio-s .9s}@keyframes pxi-ai-audio-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-20deg) scale(.7)}44%{transform:rotate(-20deg) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translate(.6px,-.6px) rotate(90deg) scale(1.25)}82%{transform:rotate(90deg) scale(.95)}100%{transform:rotate(90deg)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiAudio = forwardRef(function IconAiAudio2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-audio", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-audio ${className}` : "pxi pxi-ai-audio",
        children: [
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "0" }, d: "M3.25 12.5L3.25 15.5" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "1" }, d: "M7.25 9L7.25 19" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "2" }, d: "M11.25 6.75L11.25 21.25" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "3" }, d: "M15.25 10.75L15.25 17.25" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "4" }, d: "M19.25 12.5L19.25 15.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M18.25 1.75Q19.09 4.41 21.75 5.25Q19.09 6.09 18.25 8.75Q17.41 6.09 14.75 5.25Q17.41 4.41 18.25 1.75Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiAudio
};
