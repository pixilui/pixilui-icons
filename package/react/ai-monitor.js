/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-monitor{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-monitor *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-monitor .m{animation:pxi-ai-monitor-m .85s}@keyframes pxi-ai-monitor-m{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(1,.06)}26%{transform:scale(.4,.06);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(1.04,.06);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1,1.07)}80%{transform:scale(1,.99)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-monitor .s{animation:pxi-ai-monitor-s .85s}@keyframes pxi-ai-monitor-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}52%{transform:rotate(-120deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(8deg) scale(1.3)}94%{transform:scale(.98)}}}.pxi-ai-monitor .m{transform-box:view-box;transform-origin:12px 10.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiMonitor = forwardRef(function IconAiMonitor2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-monitor", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-monitor ${className}` : "pxi pxi-ai-monitor",
        children: [
          /* @__PURE__ */ jsx("path", { className: "m", d: "M2.25 7.5A4.25 4.25 0 0 1 6.5 3.25L17.5 3.25A4.25 4.25 0 0 1 21.75 7.5L21.75 13A4.25 4.25 0 0 1 17.5 17.25L6.5 17.25A4.25 4.25 0 0 1 2.25 13Z" }),
          /* @__PURE__ */ jsx("path", { d: "M8.5 21H15.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 6.25Q12.96 9.29 16 10.25Q12.96 11.21 12 14.25Q11.04 11.21 8 10.25Q11.04 9.29 12 6.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiMonitor
};
