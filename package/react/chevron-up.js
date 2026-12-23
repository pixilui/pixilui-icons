/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-chevron-up{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chevron-up *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chevron-up .c{animation:pxi-chevron-up-c .7s}@keyframes pxi-chevron-up-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(1.6px) scale(1.12,.55)}32%{transform:translateY(1.6px) scale(1.12,.55);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-2.8px) scale(.94,1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(.3px) scale(1.01,.98)}}}.pxi-chevron-up .c{transform-box:view-box;transform-origin:12px 14.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChevronUp = forwardRef(function IconChevronUp2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-chevron-up", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-chevron-up ${className}` : "pxi pxi-chevron-up",
        children: /* @__PURE__ */ jsx("path", { className: "c", d: "M6 14.75L11.08 9.67A1.3 1.3 0 0 1 12.92 9.67L18 14.75" })
      }
    )
  ] });
});
export {
  IconChevronUp
};
