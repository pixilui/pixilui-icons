/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sidebar-right{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sidebar-right *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar-right .d{animation:pxi-sidebar-right-d .8s}@keyframes pxi-sidebar-right-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(3.4px) scale(1,.9)}36%{transform:translateX(3.4px) scale(1,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-1.3px)}84%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar-right .l{animation:pxi-sidebar-right-l .8s}@keyframes pxi-sidebar-right-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(2px);opacity:0}15%,48%{transform:translateX(2px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{opacity:1}76%{transform:translateX(-.4px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar-right .f{animation:pxi-sidebar-right-f .8s}@keyframes pxi-sidebar-right-f{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-.5px)}80%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSidebarRight = forwardRef(function IconSidebarRight2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sidebar-right", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sidebar-right ${className}` : "pxi pxi-sidebar-right",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 8.25A4.75 4.75 0 0 1 7 3.5L17 3.5A4.75 4.75 0 0 1 21.75 8.25L21.75 15.75A4.75 4.75 0 0 1 17 20.5L7 20.5A4.75 4.75 0 0 1 2.25 15.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M15 3.5V20.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M17.75 7.75H18.9M17.75 10.75H18.9" })
        ]
      }
    )
  ] });
});
export {
  IconSidebarRight
};
