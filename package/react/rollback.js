/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-rollback{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rollback *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rollback .l{animation:pxi-rollback-l .95s}@keyframes pxi-rollback-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}58%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rollback .a{animation:pxi-rollback-a .95s}@keyframes pxi-rollback-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(-4px);opacity:0}19%,50%{transform:translateX(7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{opacity:1}72%{transform:translateX(-1.6px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rollback .c{animation:pxi-rollback-c .95s}@keyframes pxi-rollback-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(1.2);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(4px) scale(.6);opacity:0}25%,30%{transform:translateX(9px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{opacity:1}60%{transform:translateX(-1px) scale(1.1)}80%{transform:none}}}.pxi-rollback [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRollback = forwardRef(function IconRollback2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-rollback", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-rollback ${className}` : "pxi pxi-rollback",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M8.25 9.5H15.5A5.25 5.25 0 0 1 15.5 20H8" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.25 4.5L3.96 8.79A1 1 0 0 0 3.96 10.21L8.25 14.5M3.5 9.5H8.25" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3.15 20a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconRollback
};
