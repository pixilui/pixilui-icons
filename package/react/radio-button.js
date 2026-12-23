/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-radio-button{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-radio-button *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radio-button .d{animation:pxi-radio-button-d .8s}@keyframes pxi-radio-button-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0);opacity:0}17%,34%{transform:scale(1.7);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{opacity:1}52%{transform:scale(.72);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.12)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radio-button .r{animation:pxi-radio-button-r .8s}@keyframes pxi-radio-button-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.95)}46%{transform:scale(.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.05)}82%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRadioButton = forwardRef(function IconRadioButton2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-radio-button", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-radio-button ${className}` : "pxi pxi-radio-button",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M9 12a3 3 0 1 1 6 0a3 3 0 1 1 -6 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconRadioButton
};
