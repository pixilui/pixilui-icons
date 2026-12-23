/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-waveform{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-waveform *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-waveform .v{animation:pxi-waveform-v .6s calc(var(--i)*65ms)}@keyframes pxi-waveform-v{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:scale(1,.15)}30%{transform:scale(1,.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1,1.35)}80%{transform:scale(1,.85)}100%{transform:scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconWaveform = forwardRef(function IconWaveform2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-waveform", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-waveform ${className}` : "pxi pxi-waveform",
        children: [
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "0" }, d: "M3 10.75L3 13.25" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "1" }, d: "M6 8L6 16" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "2" }, d: "M9 4.5L9 19.5" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "3" }, d: "M12 8.5L12 15.5" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "4" }, d: "M15 3L15 21" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "5" }, d: "M18 7L18 17" }),
          /* @__PURE__ */ jsx("path", { className: "v", style: { "--i": "6" }, d: "M21 10.25L21 13.75" })
        ]
      }
    )
  ] });
});
export {
  IconWaveform
};
