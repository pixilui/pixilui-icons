/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-loading{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-loading *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-loading .g{animation:pxi-loading-spin .7s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-loading-spin{to{transform:rotate(1turn)}}:is([data-working],[aria-busy=true]) .pxi-loading .r{animation:pxi-loading-fade 1s linear calc(var(--i)*125ms - 1s) infinite}@keyframes pxi-loading-fade{0%{opacity:1}to{opacity:.15}}}[data-pxi-paused] .pxi-loading *{animation-play-state:paused!important}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLoading = forwardRef(function IconLoading2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-loading", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-loading ${className}` : "pxi pxi-loading",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "0" }, d: "M12 2.75L12 6" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "1" }, d: "M18.54 5.46L16.24 7.76" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "2" }, d: "M21.25 12L18 12" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "3" }, d: "M18.54 18.54L16.24 16.24" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "4" }, d: "M12 21.25L12 18" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "5" }, d: "M5.46 18.54L7.76 16.24" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "6" }, d: "M2.75 12L6 12" }),
          /* @__PURE__ */ jsx("path", { className: "r", style: { "--i": "7" }, d: "M5.46 5.46L7.76 7.76" })
        ] })
      }
    )
  ] });
});
export {
  IconLoading
};
