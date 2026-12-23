/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-minus-circle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-minus-circle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minus-circle .s{animation:pxi-minus-circle-s .95s}@keyframes pxi-minus-circle-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(-52deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(40deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minus-circle .r{animation:pxi-minus-circle-r .95s}@keyframes pxi-minus-circle-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-.6px) scale(.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateX(.6px) scale(.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.05)}84%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMinusCircle = forwardRef(function IconMinusCircle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-minus-circle", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-minus-circle ${className}` : "pxi pxi-minus-circle",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M8.1 12H15.9" })
        ]
      }
    )
  ] });
});
export {
  IconMinusCircle
};
