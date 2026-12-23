/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-breakpoint{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-breakpoint *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-breakpoint .o{animation:pxi-breakpoint-o .9s}@keyframes pxi-breakpoint-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(104deg) scale(1.05);animation-timing-function:ease-in-out}58%{transform:rotate(84deg);animation-timing-function:ease-in-out}68%{transform:rotate(93deg);animation-timing-function:ease-in-out}78%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-breakpoint .a{animation:pxi-breakpoint-a .9s}@keyframes pxi-breakpoint-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(1,0);opacity:1}44%{transform:translateY(-6px) scale(1,.3);opacity:0}45%{transform:translateY(-7px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{opacity:1}60%{transform:translateY(1px) scale(1,1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-breakpoint .b{animation:pxi-breakpoint-b .9s}@keyframes pxi-breakpoint-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(1,0);opacity:1}52%{transform:translateY(-6px) scale(1,.3);opacity:0}53%{transform:translateY(-7px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{opacity:1}68%{transform:translateY(1px) scale(1,1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}}.pxi-breakpoint .o{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBreakpoint = forwardRef(function IconBreakpoint2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-breakpoint", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-breakpoint ${className}` : "pxi pxi-breakpoint",
        children: [
          /* @__PURE__ */ jsx("path", { className: "o", d: "M8.01 3.59A2 2 0 0 1 9.43 3L14.57 3A2 2 0 0 1 15.99 3.59L20.41 8.01A2 2 0 0 1 21 9.43L21 14.57A2 2 0 0 1 20.41 15.99L15.99 20.41A2 2 0 0 1 14.57 21L9.43 21A2 2 0 0 1 8.01 20.41L3.59 15.99A2 2 0 0 1 3 14.57L3 9.43A2 2 0 0 1 3.59 8.01Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M9.75 8.5V15.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.25 8.5V15.5" })
        ]
      }
    )
  ] });
});
export {
  IconBreakpoint
};
