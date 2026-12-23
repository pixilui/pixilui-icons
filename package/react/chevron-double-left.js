/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-chevron-double-left{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chevron-double-left *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chevron-double-left .a{animation:pxi-chevron-double-left-a .75s}@keyframes pxi-chevron-double-left-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-1.6px)}64%{transform:translateX(-2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:translateX(0.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chevron-double-left .b{animation:pxi-chevron-double-left-b .75s}@keyframes pxi-chevron-double-left-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateX(-3.6px) scale(.94,1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(0.3px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChevronDoubleLeft = forwardRef(function IconChevronDoubleLeft2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-chevron-double-left", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-chevron-double-left ${className}` : "pxi pxi-chevron-double-left",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M11.5 6L6.42 11.08A1.3 1.3 0 0 0 6.42 12.92L11.5 18" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.5 6L13.42 11.08A1.3 1.3 0 0 0 13.42 12.92L18.5 18" })
        ]
      }
    )
  ] });
});
export {
  IconChevronDoubleLeft
};
