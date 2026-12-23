/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-code{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-code *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-code .l{animation:pxi-agent-code-l .95s}@keyframes pxi-agent-code-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(2.4px)}30%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(.5px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-code .r{animation:pxi-agent-code-r .95s}@keyframes pxi-agent-code-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-2.4px)}30%{transform:translateX(-2.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-.5px)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-code .e{animation:pxi-agent-code-e .95s}@keyframes pxi-agent-code-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateX(1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-code .h{animation:pxi-agent-code-h .95s}@keyframes pxi-agent-code-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(1px) scale(1.02,.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-1px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}}.pxi-agent-code .h{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentCode = forwardRef(function IconAgentCode2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-code", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-code ${className}` : "pxi pxi-agent-code",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.5V14.25M13.75 12.5V14.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M16.4 15.6L14.2 18.07A0.5 0.5 0 0 0 14.2 18.73L16.4 21.2" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M19.25 15.6L21.45 18.07A0.5 0.5 0 0 1 21.45 18.73L19.25 21.2" })
        ]
      }
    )
  ] });
});
export {
  IconAgentCode
};
