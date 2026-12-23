/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-syringe{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-syringe *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-syringe .k{animation:pxi-syringe-k 1s}@keyframes pxi-syringe-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(1.6px,-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translate(-3.4px,3.4px)}54%{transform:translate(-3.4px,3.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translate(.3px,-.3px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-syringe .s{animation:pxi-syringe-s 1s}@keyframes pxi-syringe-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(.8px,-.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translate(-1.4px,1.4px)}54%{transform:translate(-1.4px,1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translate(.4px,-.4px)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSyringe = forwardRef(function IconSyringe2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-syringe", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-syringe ${className}` : "pxi pxi-syringe",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M10.5 12.25L12 13.75M7.75 15L9.25 16.5M17.1 11.4L8.9 19.6A1.75 1.75 0 0 1 7.65 20.1H3.9V16.35A1.75 1.75 0 0 1 4.4 15.1L12.6 6.9Z" }),
            /* @__PURE__ */ jsx("path", { d: "M11 5.3L18.7 13" }),
            /* @__PURE__ */ jsx("path", { d: "M3.9 20.1L2.25 21.75" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "k", children: [
            /* @__PURE__ */ jsx("path", { d: "M14.9 9.1L19.25 4.75" }),
            /* @__PURE__ */ jsx("path", { d: "M17 2.5L21.5 7" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconSyringe
};
