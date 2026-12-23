/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-raise-hand{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-raise-hand *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-raise-hand .h{animation:pxi-raise-hand-h .95s}@keyframes pxi-raise-hand-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(5px) scale(.94,.84)}26%{transform:translateY(5px) scale(.94,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-2.4px) rotate(0deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(-1.4px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(-.8px) rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-3deg)}94%{transform:none}}}.pxi-raise-hand .h{transform-box:view-box;transform-origin:13px 21.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRaiseHand = forwardRef(function IconRaiseHand2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-raise-hand", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-raise-hand ${className}` : "pxi pxi-raise-hand",
        children: /* @__PURE__ */ jsx("g", { className: "h", children: /* @__PURE__ */ jsx("path", { d: "M8.25 12.5V6A1.5 1.5 0 0 1 11.25 6V11V4.25A1.5 1.5 0 0 1 14.25 4.25V11V5.75A1.5 1.5 0 0 1 17.25 5.75V12.5V9A1.5 1.5 0 0 1 20.25 9V14.5A7 7 0 0 1 13.25 21.5A7 7 0 0 1 7.4 18.4L4 13.4A1.6 1.6 0 0 1 6.6 11.5L8.25 13.5Z" }) })
      }
    )
  ] });
});
export {
  IconRaiseHand
};
