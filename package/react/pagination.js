/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-pagination{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pagination *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pagination .m{animation:pxi-pagination-m .95s}@keyframes pxi-pagination-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(3.6px,-2.6px) scale(.8);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateX(6.5px);opacity:0}49%{transform:translate(-6.5px,0);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{opacity:1}78%{transform:translateX(.6px) scale(1.1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pagination .b{animation:pxi-pagination-b .95s}@keyframes pxi-pagination-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateX(1.6px)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pagination .a{animation:pxi-pagination-a .95s}@keyframes pxi-pagination-a{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-1.2px)}80%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPagination = forwardRef(function IconPagination2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-pagination", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-pagination ${className}` : "pxi pxi-pagination",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M5.5 7.5L2.38 11.51A0.8 0.8 0 0 0 2.38 12.49L5.5 16.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18.5 7.5L21.62 11.51A0.8 0.8 0 0 1 21.62 12.49L18.5 16.5" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M8.6 12a3.4 3.4 0 1 1 6.8 0a3.4 3.4 0 1 1 -6.8 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M11.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 12L12.01 12" })
        ]
      }
    )
  ] });
});
export {
  IconPagination
};
