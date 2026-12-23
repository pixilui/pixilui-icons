/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-road{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-road *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-road .x{animation:pxi-road-x 1s}@keyframes pxi-road-x{0%{animation-timing-function:linear}22%{transform:translateY(5.75px) scale(1,1.5)}22.1%{transform:translateY(-1px) scale(1,.3);animation-timing-function:linear}30%{transform:translateY(0) scale(1);animation-timing-function:linear}52%{transform:translateY(5.75px) scale(1,1.5)}52.1%{transform:translateY(-1px) scale(1,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-road .y{animation:pxi-road-y 1s}@keyframes pxi-road-y{0%{animation-timing-function:linear}22%{transform:translateY(7.7px) scale(1,1.5)}22.1%{transform:translateY(-6.2px) scale(1,.7);animation-timing-function:linear}30%{transform:translateY(0) scale(1);animation-timing-function:linear}52%{transform:translateY(7.7px) scale(1,1.5)}52.1%{transform:translateY(-6.2px) scale(1,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-road .z{animation:pxi-road-z 1s}@keyframes pxi-road-z{0%{animation-timing-function:linear}22%{transform:translateY(5px) scale(1,1.2);opacity:0}22.1%{transform:translateY(-7.6px) scale(1,.7);opacity:1;animation-timing-function:linear}30%{transform:translateY(0) scale(1);opacity:1;animation-timing-function:linear}52%{transform:translateY(5px) scale(1,1.2);opacity:0}52.1%{transform:translateY(-7.6px) scale(1,.7);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-road .a{animation:pxi-road-a 1s}@keyframes pxi-road-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(-2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-road .b{animation:pxi-road-b 1s}@keyframes pxi-road-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-road .a{transform-box:view-box;transform-origin:8.25px 3.25px}.pxi-road .b{transform-box:view-box;transform-origin:15.75px 3.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRoad = forwardRef(function IconRoad2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-road", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-road ${className}` : "pxi pxi-road",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.25 3.25L2.75 20.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15.75 3.25L21.25 20.75" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M12 3.5V5.5" }),
          /* @__PURE__ */ jsx("path", { className: "y", d: "M12 9.25V12.25" }),
          /* @__PURE__ */ jsx("path", { className: "z", d: "M12 16.25V20.75" })
        ]
      }
    )
  ] });
});
export {
  IconRoad
};
