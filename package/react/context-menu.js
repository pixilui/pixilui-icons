/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-context-menu{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-context-menu *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-context-menu .a{animation:pxi-context-menu-a 1s}@keyframes pxi-context-menu-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translate(1.2px,1.2px) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translate(-.4px,-.4px) scale(1.06)}54%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-context-menu .m{animation:pxi-context-menu-m 1s}@keyframes pxi-context-menu-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.3);opacity:0}22%{transform:scale(.05);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{opacity:1}54%{transform:scale(1.05)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-context-menu .x{animation:pxi-context-menu-x 1s}@keyframes pxi-context-menu-x{0%{}14%{transform:scale(.05,1)}40%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.1,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-context-menu .y{animation:pxi-context-menu-y 1s}@keyframes pxi-context-menu-y{0%{}14%{transform:scale(.05,1)}50%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1.12,1)}90%{transform:none}}}.pxi-context-menu .a{transform-box:view-box;transform-origin:2px 2px}.pxi-context-menu .m{transform-box:view-box;transform-origin:9.5px 8.75px}.pxi-context-menu .x{transform-box:view-box;transform-origin:13px 13px}.pxi-context-menu .y{transform-box:view-box;transform-origin:13px 17.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconContextMenu = forwardRef(function IconContextMenu2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-context-menu", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-context-menu ${className}` : "pxi pxi-context-menu",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M2.74 4.02A1 1 0 0 1 4.02 2.74L7.66 4.07A0.65 0.65 0 0 1 7.65 5.3L6.13 5.82A0.5 0.5 0 0 0 5.82 6.13L5.3 7.65A0.65 0.65 0 0 1 4.07 7.66Z" }),
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.5 12.15A3.4 3.4 0 0 1 12.9 8.75L18.6 8.75A3.4 3.4 0 0 1 22 12.15L22 18.35A3.4 3.4 0 0 1 18.6 21.75L12.9 21.75A3.4 3.4 0 0 1 9.5 18.35Z" }),
            /* @__PURE__ */ jsx("path", { className: "x", d: "M13 13H18.5" }),
            /* @__PURE__ */ jsx("path", { className: "y", d: "M13 17.5H16.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconContextMenu
};
