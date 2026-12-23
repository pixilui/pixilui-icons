/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-arrow-merge{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-merge *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-merge .a{animation:pxi-arrow-merge-a .9s}@keyframes pxi-arrow-merge-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}19%{opacity:1}44%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-merge .b{animation:pxi-arrow-merge-b .9s}@keyframes pxi-arrow-merge-b{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}19%{opacity:1}44%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-merge .h{animation:pxi-arrow-merge-h .9s}@keyframes pxi-arrow-merge-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(-10px);opacity:0}19%,38%{transform:translateY(9px) scale(1,.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}62%{transform:translateY(-2.2px) scale(1,1.08)}82%{transform:translateY(.3px)}}}.pxi-arrow-merge [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconArrowMerge = forwardRef(function IconArrowMerge2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-arrow-merge", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-arrow-merge ${className}` : "pxi pxi-arrow-merge",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M5 21.25C5 14.5 12 15.5 12 9.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", pathLength: "1", d: "M19 21.25C19 14.5 12 15.5 12 9.5" }),
          /* @__PURE__ */ jsx("g", { className: "h", children: /* @__PURE__ */ jsx("path", { d: "M12 9.5L12 3.5M7.75 7.25L11.36 3.64A0.9 0.9 0 0 1 12.64 3.64L16.25 7.25" }) })
        ]
      }
    )
  ] });
});
export {
  IconArrowMerge
};
