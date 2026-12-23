/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-error{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-error *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-error .h{animation:pxi-agent-error-h .9s}@keyframes pxi-agent-error-h{0%{animation-timing-function:ease-in-out}7%{transform:translateX(-2.2px) rotate(-5deg);animation-timing-function:ease-in-out}15%{transform:translateX(2.2px) rotate(5deg);animation-timing-function:ease-in-out}23%{transform:translateX(-1.9px) rotate(-4deg);animation-timing-function:ease-in-out}31%{transform:translateX(1.6px) rotate(3deg);animation-timing-function:ease-in-out}39%{transform:translateX(-1px);animation-timing-function:ease-in-out}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-error .e{animation:pxi-agent-error-e .9s}@keyframes pxi-agent-error-e{0%{animation-timing-function:steps(1)}7%{transform:scale(1,.1);animation-timing-function:steps(1)}13%{transform:scale(1,1.4);animation-timing-function:steps(1)}19%{transform:scale(1,.1);animation-timing-function:steps(1)}25%{transform:scale(1,1.4);animation-timing-function:steps(1)}31%{transform:scale(1,.1);animation-timing-function:steps(1)}60%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-error .s{animation:pxi-agent-error-s .9s}@keyframes pxi-agent-error-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}34%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(8deg) scale(1.35)}82%{transform:scale(.97)}}}.pxi-agent-error .h{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentError = forwardRef(function IconAgentError2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-error", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-error ${className}` : "pxi pxi-agent-error",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { className: "h", d: "M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.5V14.25M13.75 12.5V14.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M15.85 16L20.65 20.8M20.65 16L15.85 20.8" })
        ]
      }
    )
  ] });
});
export {
  IconAgentError
};
