/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-fullscreen{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fullscreen *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fullscreen .tl{animation:pxi-fullscreen-tl .75s}@keyframes pxi-fullscreen-tl{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(2.8px,2.8px)}36%{transform:translate(2.8px,2.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(-1.6px,-1.6px)}82%{transform:translate(0.2px,0.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fullscreen .tr{animation:pxi-fullscreen-tr .75s}@keyframes pxi-fullscreen-tr{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-2.8px,2.8px)}36%{transform:translate(-2.8px,2.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(1.6px,-1.6px)}82%{transform:translate(-0.2px,0.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fullscreen .br{animation:pxi-fullscreen-br .75s}@keyframes pxi-fullscreen-br{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-2.8px,-2.8px)}36%{transform:translate(-2.8px,-2.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(1.6px,1.6px)}82%{transform:translate(-0.2px,-0.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fullscreen .bl{animation:pxi-fullscreen-bl .75s}@keyframes pxi-fullscreen-bl{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(2.8px,-2.8px)}36%{transform:translate(2.8px,-2.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(-1.6px,1.6px)}82%{transform:translate(0.2px,-0.2px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFullscreen = forwardRef(function IconFullscreen2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-fullscreen", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-fullscreen ${className}` : "pxi pxi-fullscreen",
        children: [
          /* @__PURE__ */ jsx("path", { className: "tl", d: "M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8" }),
          /* @__PURE__ */ jsx("path", { className: "tr", d: "M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8" }),
          /* @__PURE__ */ jsx("path", { className: "br", d: "M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16" }),
          /* @__PURE__ */ jsx("path", { className: "bl", d: "M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16" })
        ]
      }
    )
  ] });
});
export {
  IconFullscreen
};
