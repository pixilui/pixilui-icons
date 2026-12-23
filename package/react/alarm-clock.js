/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-alarm-clock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-alarm-clock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-alarm-clock .a{animation:pxi-alarm-clock-a 1.05s}@keyframes pxi-alarm-clock-a{0%{animation-timing-function:ease-in-out}6%{transform:rotate(-16deg);animation-timing-function:ease-in-out}14%{transform:translateY(-1.6px) rotate(16deg);animation-timing-function:ease-in-out}22%{transform:rotate(-16deg);animation-timing-function:ease-in-out}30%{transform:translateY(-1.6px) rotate(15deg);animation-timing-function:ease-in-out}38%{transform:rotate(-13deg);animation-timing-function:ease-in-out}46%{transform:translateY(-1px) rotate(11deg);animation-timing-function:ease-in-out}55%{transform:rotate(-7deg);animation-timing-function:ease-in-out}64%{transform:rotate(4deg);animation-timing-function:ease-in-out}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-alarm-clock .u{animation:pxi-alarm-clock-u 1.05s}@keyframes pxi-alarm-clock-u{0%{animation-timing-function:ease-in-out}8%{transform:translate(-1.6px,-1.6px) rotate(-14deg);animation-timing-function:ease-in-out}18%{animation-timing-function:ease-in-out}28%{transform:translate(-1.6px,-1.6px) rotate(-14deg);animation-timing-function:ease-in-out}38%{animation-timing-function:ease-in-out}48%{transform:translate(-1.2px,-1.2px);animation-timing-function:ease-in-out}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-alarm-clock .v{animation:pxi-alarm-clock-v 1.05s}@keyframes pxi-alarm-clock-v{0%{animation-timing-function:ease-in-out}8%{animation-timing-function:ease-in-out}18%{transform:translate(1.6px,-1.6px) rotate(14deg);animation-timing-function:ease-in-out}28%{animation-timing-function:ease-in-out}38%{transform:translate(1.6px,-1.6px) rotate(14deg);animation-timing-function:ease-in-out}48%{animation-timing-function:ease-in-out}58%{transform:translate(1px,-1px);animation-timing-function:ease-in-out}72%{transform:none}}}.pxi-alarm-clock .a{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAlarmClock = forwardRef(function IconAlarmClock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-alarm-clock", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-alarm-clock ${className}` : "pxi pxi-alarm-clock",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "a", children: [
            /* @__PURE__ */ jsx("path", { d: "M4 13a8 8 0 1 1 16 0a8 8 0 1 1 -16 0Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 8.75V13L14.75 14.75" }),
            /* @__PURE__ */ jsx("path", { d: "M6.25 19L4.5 21M17.75 19L19.5 21" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M5.75 3L2.5 6" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M18.25 3L21.5 6" })
        ]
      }
    )
  ] });
});
export {
  IconAlarmClock
};
