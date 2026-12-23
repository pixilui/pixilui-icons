/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-text-to-speech{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-to-speech *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-speech .w{animation:pxi-text-to-speech-w .85s calc(var(--i)*50ms)}@keyframes pxi-text-to-speech-w{0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{stroke-dashoffset:-1;opacity:1}27%,54%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{opacity:1}92%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-speech .v{animation:pxi-text-to-speech-v .85s calc(var(--i)*60ms)}@keyframes pxi-text-to-speech-v{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1,.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1,1.35)}60%{transform:scale(1,.7)}74%{transform:scale(1,1.15)}88%{transform:scale(1,.96)}}}.pxi-text-to-speech [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTextToSpeech = forwardRef(function IconTextToSpeech2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-text-to-speech", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-text-to-speech ${className}` : "pxi pxi-text-to-speech",
        children: [
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "0" }, d: "M2.75 7H10.5" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "1" }, d: "M2.75 12H10.5" }),
          /* @__PURE__ */ jsx("path", { className: "w", pathLength: "1", style: { "--i": "2" }, d: "M2.75 17H7.25" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "0" }, d: "M14.75 8.75L14.75 15.25" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "1" }, d: "M18 6L18 18" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "2" }, d: "M21.25 10.25L21.25 13.75" })
        ]
      }
    )
  ] });
});
export {
  IconTextToSpeech
};
