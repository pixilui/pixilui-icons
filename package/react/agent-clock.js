/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-clock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-clock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-clock .m{animation:pxi-agent-clock-m 1.05s}@keyframes pxi-agent-clock-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(730deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(716deg)}92%{transform:rotate(720deg)}100%{transform:rotate(720deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-clock .u{animation:pxi-agent-clock-u 1.05s}@keyframes pxi-agent-clock-u{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(62deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(-4deg)}98%{transform:rotate(0deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-clock .e{animation:pxi-agent-clock-e 1.05s}@keyframes pxi-agent-clock-e{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(1,.12)}58%{transform:scale(1,.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.15,1.5)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-clock .h{animation:pxi-agent-clock-h 1.05s}@keyframes pxi-agent-clock-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(1.6px) rotate(-4deg)}56%{transform:translateY(1.6px) rotate(-4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-1.8px) rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-agent-clock .m{transform-box:view-box;transform-origin:17.4px 17.4px}.pxi-agent-clock .u{transform-box:view-box;transform-origin:17.4px 17.4px}.pxi-agent-clock .h{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentClock = forwardRef(function IconAgentClock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-clock", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-clock ${className}` : "pxi pxi-agent-clock",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.5V14.25M13.75 12.5V14.25" }),
          /* @__PURE__ */ jsx("path", { d: "M13.3 17.4a4.1 4.1 0 1 1 8.2 0a4.1 4.1 0 1 1 -8.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M17.4 15.3V17.4" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M17.4 17.4L18.75 18.3" })
        ]
      }
    )
  ] });
});
export {
  IconAgentClock
};
