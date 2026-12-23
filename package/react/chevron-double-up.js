/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-chevron-double-up{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chevron-double-up *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chevron-double-up .a{animation:pxi-chevron-double-up-a .85s}@keyframes pxi-chevron-double-up-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(2.4px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-7px);opacity:0}37%{transform:translateY(8px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}64%{transform:translateY(-1.4px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chevron-double-up .b{animation:pxi-chevron-double-up-b .85s}@keyframes pxi-chevron-double-up-b{0%,8%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(1.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(-8px);opacity:0}45%{transform:translateY(6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}74%{transform:translateY(-1.2px)}92%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconChevronDoubleUp = forwardRef(function IconChevronDoubleUp2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-chevron-double-up", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-chevron-double-up ${className}` : "pxi pxi-chevron-double-up",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6 11.5L11.08 6.42A1.3 1.3 0 0 1 12.92 6.42L18 11.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6 18.5L11.08 13.42A1.3 1.3 0 0 1 12.92 13.42L18 18.5" })
        ]
      }
    )
  ] });
});
export {
  IconChevronDoubleUp
};
