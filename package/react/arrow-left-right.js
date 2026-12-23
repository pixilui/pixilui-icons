/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-left-right{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-left-right *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-left-right .a{animation:pxi-arrow-left-right-a .8s}@keyframes pxi-arrow-left-right-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(6.5px,0)}36%{transform:translate(6.5px,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(-2.2px,0)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-left-right .b{animation:pxi-arrow-left-right-b .8s}@keyframes pxi-arrow-left-right-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-6.5px,0)}36%{transform:translate(-6.5px,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(2.2px,0)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-left-right .l{animation:pxi-arrow-left-right-l .8s}@keyframes pxi-arrow-left-right-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(0.25,1)}36%{transform:scale(0.25,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.22,1)}82%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowLeftRight = forwardRef(function IconArrowLeftRight2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-left-right", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-left-right ${className}` : "pxi pxi-arrow-left-right",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M2.75 12L21.25 12" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7.25 7.25L3.21 11.29A1 1 0 0 0 3.21 12.71L7.25 16.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16.75 7.25L20.79 11.29A1 1 0 0 1 20.79 12.71L16.75 16.75" })
        ]
      }
    )
  ] });
});
export {
  IconArrowLeftRight
};
