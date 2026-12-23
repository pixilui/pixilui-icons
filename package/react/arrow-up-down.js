/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-up-down{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-up-down *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-up-down .a{animation:pxi-arrow-up-down-a .8s}@keyframes pxi-arrow-up-down-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(0,6.5px)}36%{transform:translate(0,6.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(0,-2.2px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-up-down .b{animation:pxi-arrow-up-down-b .8s}@keyframes pxi-arrow-up-down-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(0,-6.5px)}36%{transform:translate(0,-6.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(0,2.2px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-up-down .l{animation:pxi-arrow-up-down-l .8s}@keyframes pxi-arrow-up-down-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(1,0.25)}36%{transform:scale(1,0.25);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1,1.22)}82%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowUpDown = forwardRef(function IconArrowUpDown2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-up-down", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-up-down ${className}` : "pxi pxi-arrow-up-down",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M12 2.75L12 21.25" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M16.75 7.25L12.71 3.21A1 1 0 0 0 11.29 3.21L7.25 7.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M16.75 16.75L12.71 20.79A1 1 0 0 1 11.29 20.79L7.25 16.75" })
        ]
      }
    )
  ] });
});
export {
  IconArrowUpDown
};
