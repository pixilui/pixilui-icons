/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-italic{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-italic *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-italic .i{animation:pxi-italic-i .8s}@keyframes pxi-italic-i{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:skewX(13deg)}38%{transform:skewX(13deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:skewX(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:skewX(2.5deg)}88%{transform:skewX(-.6deg)}}}.pxi-italic .i{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconItalic = forwardRef(function IconItalic2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-italic", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-italic ${className}` : "pxi pxi-italic",
        children: /* @__PURE__ */ jsx("g", { className: "i", children: /* @__PURE__ */ jsx("path", { d: "M10 4H17.5M6.5 20H14M13.75 4L10.25 20" }) })
      }
    )
  ] });
});
export {
  IconItalic
};
