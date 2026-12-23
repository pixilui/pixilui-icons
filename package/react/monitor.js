/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-monitor{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-monitor *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-monitor .m{animation:pxi-monitor-m .95s}@keyframes pxi-monitor-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.03,.85)}26%{transform:scale(1.03,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:rotate(-2deg) scale(.98,1.05)}64%{transform:rotate(1deg)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-monitor .l{animation:pxi-monitor-l .95s}@keyframes pxi-monitor-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0,1)}32%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.35,1)}74%{transform:scale(.96,1)}90%{transform:none}}}.pxi-monitor .m{transform-box:view-box;transform-origin:12px 20.75px}.pxi-monitor .l{transform-box:view-box;transform-origin:12px 9.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMonitor = forwardRef(function IconMonitor2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-monitor", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-monitor ${className}` : "pxi pxi-monitor",
        children: /* @__PURE__ */ jsxs("g", { className: "m", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.25 7A4 4 0 0 1 6.25 3L17.75 3A4 4 0 0 1 21.75 7L21.75 12.5A4 4 0 0 1 17.75 16.5L6.25 16.5A4 4 0 0 1 2.25 12.5Z" }),
          /* @__PURE__ */ jsx("path", { d: "M12 16.5V20.75M8 20.75H16" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7.5 9.75H16.5" })
        ] })
      }
    )
  ] });
});
export {
  IconMonitor
};
