/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-question{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-question *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-question .q{animation:pxi-agent-question-q 1s}@keyframes pxi-agent-question-q{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(.6px) scale(1.1,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateY(-3px) rotate(12deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(.4px) scale(1.1,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-1.2px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-question .h{animation:pxi-agent-question-h 1s}@keyframes pxi-agent-question-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-11deg)}44%{transform:rotate(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-question .e{animation:pxi-agent-question-e 1s}@keyframes pxi-agent-question-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1.3,1.5)}44%{transform:scale(1.3,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1,.7)}86%{transform:none}}}.pxi-agent-question .q{transform-box:view-box;transform-origin:18px 22px}.pxi-agent-question .h{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentQuestion = forwardRef(function IconAgentQuestion2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-question", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-question ${className}` : "pxi pxi-agent-question",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.5V14.25M13.75 12.5V14.25" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "q", children: [
            /* @__PURE__ */ jsx("path", { d: "M15.6 16.2A2.4 2.4 0 1 1 18.9 18.35C18.25 18.65 18 19 18 19.6" }),
            /* @__PURE__ */ jsx("path", { d: "M17.7 21.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18 21.75L18.01 21.75" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconAgentQuestion
};
