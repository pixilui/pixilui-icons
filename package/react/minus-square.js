/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-minus-square{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-minus-square *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minus-square .r{animation:pxi-minus-square-r .9s}@keyframes pxi-minus-square-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(1.1,.3)}30%{transform:scale(1.1,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(.93,1.12)}68%{transform:scale(1.02,.97)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minus-square .s{animation:pxi-minus-square-s .9s}@keyframes pxi-minus-square-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(1.9,1)}30%{transform:scale(1.9,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.7,1)}72%{transform:scale(1.06,1)}88%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMinusSquare = forwardRef(function IconMinusSquare2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-minus-square", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-minus-square ${className}` : "pxi pxi-minus-square",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.1 12H15.9" })
        ]
      }
    )
  ] });
});
export {
  IconMinusSquare
};
