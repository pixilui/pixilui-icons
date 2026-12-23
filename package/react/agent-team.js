/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-team{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-team *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-team .h{animation:pxi-agent-team-h 1s}@keyframes pxi-agent-team-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) scale(1.04,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateY(-1.8px) scale(.98,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(.3px) scale(1.04,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-team .l{animation:pxi-agent-team-l 1s}@keyframes pxi-agent-team-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translate(3px,1.2px) scale(.9)}32%{transform:translate(3px,1.2px) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translate(-.6px,-1px) rotate(-8deg)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-team .r{animation:pxi-agent-team-r 1s}@keyframes pxi-agent-team-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translate(-3px,1.2px) scale(.9)}40%{transform:translate(-3px,1.2px) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translate(.6px,-1px) rotate(8deg)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-team .e{animation:pxi-agent-team-e 1s}@keyframes pxi-agent-team-e{0%,60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1)}100%{transform:none}}}.pxi-agent-team .h{transform-box:view-box;transform-origin:12px 20.5px}.pxi-agent-team .l{transform-box:view-box;transform-origin:4px 18px}.pxi-agent-team .r{transform-box:view-box;transform-origin:20px 18px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentTeam = forwardRef(function IconAgentTeam2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-team", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-team ${className}` : "pxi pxi-agent-team",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "l", children: [
            /* @__PURE__ */ jsx("path", { d: "M5 18H4.5A2.5 2.5 0 0 1 2 15.5V11.5A2.75 2.75 0 0 1 4.75 8.75H7.5M5.5 8.75V6.25" }),
            /* @__PURE__ */ jsx("path", { d: "M5.2 5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM5.5 5L5.51 5M4.9 12.5V13.75" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M19 18H19.5A2.5 2.5 0 0 0 22 15.5V11.5A2.75 2.75 0 0 0 19.25 8.75H16.5M18.5 8.75V6.25" }),
            /* @__PURE__ */ jsx("path", { d: "M18.2 5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.5 5L18.51 5M19.1 12.5V13.75" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.25 14A3 3 0 0 1 10.25 11L13.75 11A3 3 0 0 1 16.75 14L16.75 17.5A3 3 0 0 1 13.75 20.5L10.25 20.5A3 3 0 0 1 7.25 17.5Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 11V8" }),
            /* @__PURE__ */ jsx("path", { d: "M11.7 6.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 6.75L12.01 6.75" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M10.4 15V16.5M13.6 15V16.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconAgentTeam
};
