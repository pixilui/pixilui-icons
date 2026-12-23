/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-voice-orb{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-voice-orb *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voice-orb .v{animation:pxi-voice-orb-v .82s calc(var(--i)*60ms)}@keyframes pxi-voice-orb-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(1,.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(1,1.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(1,.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voice-orb .r{animation:pxi-voice-orb-r 1.05s}@keyframes pxi-voice-orb-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconVoiceOrb = forwardRef(function IconVoiceOrb2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-voice-orb", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-voice-orb ${className}` : "pxi pxi-voice-orb",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "0" }, d: "M7.75 10.75L7.75 13.25" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "1" }, d: "M10.6 8.1L10.6 15.9" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "2" }, d: "M13.4 9.4L13.4 14.6" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "3" }, d: "M16.25 10.75L16.25 13.25" })
        ]
      }
    )
  ] });
});
export {
  IconVoiceOrb
};
