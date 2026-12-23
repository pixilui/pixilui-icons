/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-attach{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-attach *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-attach .r{animation:pxi-redraw .7s linear}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}}.pxi-attach .r{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAttach = forwardRef(function IconAttach2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-attach", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-attach ${className}` : "pxi pxi-attach",
        children: /* @__PURE__ */ jsx("path", { className: "r", pathLength: "1", d: "M17.76 12.92L12.94 18.66A4.75 4.75 0 0 1 5.66 12.55L12.57 4.32A3.25 3.25 0 0 1 17.55 8.5L10.96 16.35A1.75 1.75 0 0 1 8.28 14.1L13.42 7.97" })
      }
    )
  ] });
});
export {
  IconAttach
};
