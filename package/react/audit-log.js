/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-audit-log{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-audit-log *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-audit-log .l{animation:pxi-audit-log-l 1.2s}@keyframes pxi-audit-log-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-3px,-6px)}28%{transform:translate(-3px,-6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(-3px,3.4px)}68%{transform:translate(-3px,3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-audit-log .a{animation:pxi-audit-log-a 1.2s}@keyframes pxi-audit-log-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-audit-log .b{animation:pxi-audit-log-b 1.2s}@keyframes pxi-audit-log-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateX(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAuditLog = forwardRef(function IconAuditLog2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-audit-log", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-audit-log ${className}` : "pxi pxi-audit-log",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 4.5H20.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 10H8.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 15.5H7.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 21H10.5" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M10.6 13.5a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0ZM18.17 16.67L20.57 19.07" })
        ]
      }
    )
  ] });
});
export {
  IconAuditLog
};
