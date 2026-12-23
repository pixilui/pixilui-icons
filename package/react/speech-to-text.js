/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-speech-to-text{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-speech-to-text *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-speech-to-text .v{animation:pxi-speech-to-text-v .56s calc(var(--i)*70ms)}@keyframes pxi-speech-to-text-v{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1,.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1,1.25)}66%{transform:scale(1,.7)}84%{transform:scale(1,1.06)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-speech-to-text .w{animation:pxi-speech-to-text-w .75s calc(var(--i)*70ms)}@keyframes pxi-speech-to-text-w{0%,18%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}19%{stroke-dashoffset:-1;opacity:1}19.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{opacity:1}78%{stroke-dashoffset:0;opacity:1}}}.pxi-speech-to-text [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSpeechToText = forwardRef(function IconSpeechToText2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-speech-to-text", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-speech-to-text ${className}` : "pxi pxi-speech-to-text",
        children: [
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "0" }, d: "M2.75 10.25L2.75 13.75" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "1" }, d: "M6 6L6 18" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "2" }, d: "M9.25 8.75L9.25 15.25" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "0" }, d: "M13.5 7H21.25" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "1" }, d: "M13.5 12H21.25" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "2" }, d: "M13.5 17H18" })
        ]
      }
    )
  ] });
});
export {
  IconSpeechToText
};
