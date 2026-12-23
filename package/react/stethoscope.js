/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-stethoscope{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stethoscope *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stethoscope .c{animation:pxi-stethoscope-c 1s}@keyframes pxi-stethoscope-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.35)}38%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.25)}74%{transform:scale(.95)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stethoscope .t{animation:pxi-stethoscope-t 1s}@keyframes pxi-stethoscope-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-.9px) rotate(-3deg)}38%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-.7px) rotate(-2deg)}74%{transform:none}}}.pxi-stethoscope .t{transform-box:view-box;transform-origin:8.5px 13.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStethoscope = forwardRef(function IconStethoscope2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-stethoscope", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-stethoscope ${className}` : "pxi pxi-stethoscope",
        children: /* @__PURE__ */ jsxs("g", { className: "t", children: [
          /* @__PURE__ */ jsx("path", { d: "M7 3H5.5A2 2 0 0 0 3.5 5V8.5A5 5 0 0 0 13.5 8.5V5A2 2 0 0 0 11.5 3H10M8.5 13.5V15.5A5.5 5.5 0 0 0 19.5 15.5V13.25" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M17.25 11a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" })
        ] })
      }
    )
  ] });
});
export {
  IconStethoscope
};
