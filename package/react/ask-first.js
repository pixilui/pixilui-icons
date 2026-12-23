/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ask-first{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ask-first *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ask-first .h{animation:pxi-ask-first-wave .8s ease-in-out}@keyframes pxi-ask-first-wave{15%{transform:translateY(-1.6px) rotate(-14deg)}40%{transform:translateY(-1.6px) rotate(10deg)}65%{transform:rotate(-6deg)}85%{transform:rotate(2deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ask-first .f{animation:pxi-ask-first-f .4s calc(var(--i)*60ms)}@keyframes pxi-ask-first-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-1.4px)}65%{transform:translateY(.3px)}}}.pxi-ask-first .h{transform-origin:50% 100%}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAskFirst = forwardRef(function IconAskFirst2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ask-first", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ask-first ${className}` : "pxi pxi-ask-first",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M17.4 10.5V9A1.7 1.7 0 0 1 20.8 9V14.75A7.25 7.25 0 0 1 13.55 22H12.2A7.25 7.25 0 0 1 6.3 18.97L2.9 14.2A1.75 1.75 0 0 1 5.6 12L7.2 13.9" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--i": "0" }, d: "M7.2 13.9V5.7A1.7 1.7 0 0 1 10.6 5.7V10.75" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--i": "1" }, d: "M10.6 10.5V3.7A1.7 1.7 0 0 1 14 3.7V10.5" }),
          /* @__PURE__ */ jsx("path", { className: "f", style: { "--i": "2" }, d: "M14 10.5V5.2A1.7 1.7 0 0 1 17.4 5.2V11" })
        ] })
      }
    )
  ] });
});
export {
  IconAskFirst
};
