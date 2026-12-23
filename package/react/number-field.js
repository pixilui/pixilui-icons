/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-number-field{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-number-field *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-number-field .p{animation:pxi-number-field-p 1.05s}@keyframes pxi-number-field-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:rotate(90deg) scale(1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(90deg) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(180deg) scale(1.1)}88%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-number-field .n{animation:pxi-number-field-n 1.05s}@keyframes pxi-number-field-n{0%,14%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translateY(-3.2px) scale(1,.4);opacity:0}29%{transform:translateY(3.2px) scale(1,.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}50%{transform:translateY(0);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateY(-3.2px) scale(1,.4);opacity:0}61%{transform:translateY(3.2px) scale(1,.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{opacity:1}86%{transform:translateY(-.4px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-number-field .m{animation:pxi-number-field-m 1.05s}@keyframes pxi-number-field-m{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(.6,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-number-field .f{animation:pxi-number-field-f 1.05s}@keyframes pxi-number-field-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(.7px) rotate(1.5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:none}48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(.7px) rotate(1.5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconNumberField = forwardRef(function IconNumberField2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-number-field", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-number-field ${className}` : "pxi pxi-number-field",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2 11A4.5 4.5 0 0 1 6.5 6.5L17.5 6.5A4.5 4.5 0 0 1 22 11L22 13A4.5 4.5 0 0 1 17.5 17.5L6.5 17.5A4.5 4.5 0 0 1 2 13Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M5.25 12H8" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M10.9 10.2L11.84 9.6A0.3 0.3 0 0 1 12.3 9.85L12.3 14.7" }),
          /* @__PURE__ */ jsx("path", { className: "p", d: "M17.4 10.5L17.4 13.5M15.9 12L18.9 12" })
        ]
      }
    )
  ] });
});
export {
  IconNumberField
};
