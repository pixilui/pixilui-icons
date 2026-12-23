/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-disclosure{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-disclosure *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-disclosure .r{animation:pxi-disclosure-dip .5s}@keyframes pxi-disclosure-dip{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(3px)}65%{transform:translateY(-.8px)}}.pxi-disclosure .r{transition:rotate .45s cubic-bezier(.3,1.35,.5,1)}}[aria-expanded=true] .pxi-disclosure .r{rotate:180deg}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconDisclosure = forwardRef(function IconDisclosure2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-disclosure", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-disclosure ${className}` : "pxi pxi-disclosure",
        children: /* @__PURE__ */ jsx("path", { className: "r", d: "M6 9.25L11.08 14.33A1.3 1.3 0 0 0 12.92 14.33L18 9.25" })
      }
    )
  ] });
});
export {
  IconDisclosure
};
