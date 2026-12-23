/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-heading{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-heading *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading .a{animation:pxi-heading-a .8s}@keyframes pxi-heading-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-1.6px)}36%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateX(.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading .b{animation:pxi-heading-b .8s}@keyframes pxi-heading-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(1.6px)}36%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateX(-.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading .l{animation:pxi-heading-l .8s}@keyframes pxi-heading-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,46%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}47%{opacity:1}74%{stroke-dashoffset:0;opacity:1}}}.pxi-heading [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconHeading = forwardRef(function IconHeading2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-heading", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-heading ${className}` : "pxi pxi-heading",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5.5 4V20" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.5 4V20" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M5.5 12H18.5" })
        ]
      }
    )
  ] });
});
export {
  IconHeading
};
