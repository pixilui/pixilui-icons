/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-lock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-lock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-lock .s{animation:pxi-agent-lock-s 1s}@keyframes pxi-agent-lock-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-2.4px) rotate(-16deg)}40%{transform:translateY(-2.4px) rotate(-16deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-lock .k{animation:pxi-agent-lock-k 1s}@keyframes pxi-agent-lock-k{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(.8px) scale(1.1,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-lock .h{animation:pxi-agent-lock-h 1s}@keyframes pxi-agent-lock-h{0%{animation-timing-function:ease-in-out}10%{transform:rotate(-6deg);animation-timing-function:ease-in-out}20%{transform:rotate(6deg);animation-timing-function:ease-in-out}30%{transform:rotate(-6deg);animation-timing-function:ease-in-out}40%{transform:rotate(5deg);animation-timing-function:ease-in-out}50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(.8px) scale(1.02,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}}.pxi-agent-lock .s{transform-box:view-box;transform-origin:19.75px 16.2px}.pxi-agent-lock .k{transform-box:view-box;transform-origin:17.9px 21.75px}.pxi-agent-lock .h{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentLock = forwardRef(function IconAgentLock2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-lock", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-lock ${className}` : "pxi pxi-agent-lock",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.5V14.25M13.75 12.5V14.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "k", d: "M14.25 18.45A1.7 1.7 0 0 1 15.95 16.75L19.8 16.75A1.7 1.7 0 0 1 21.5 18.45L21.5 20.05A1.7 1.7 0 0 1 19.8 21.75L15.95 21.75A1.7 1.7 0 0 1 14.25 20.05Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M16 16.75V15.6A1.9 1.9 0 0 1 19.75 15.6V16.75" })
        ]
      }
    )
  ] });
});
export {
  IconAgentLock
};
