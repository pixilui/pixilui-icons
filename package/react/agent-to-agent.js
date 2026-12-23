/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-to-agent{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-to-agent *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-to-agent .m{animation:pxi-agent-to-agent-m 1.1s}@keyframes pxi-agent-to-agent-m{0%,0%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(.8);opacity:0}11%,20%{transform:translate(-5px,3px) rotate(-24deg) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{opacity:1}48%{transform:translateY(-1.4px) rotate(6deg) scale(1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(.5px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-to-agent .l{animation:pxi-agent-to-agent-l 1.1s}@keyframes pxi-agent-to-agent-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(.6px) scale(1.06,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-1.4px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-to-agent .r{animation:pxi-agent-to-agent-r 1.1s}@keyframes pxi-agent-to-agent-r{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(.6px) scale(1.06,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-1.4px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-agent-to-agent .l{transform-box:view-box;transform-origin:5.75px 19.75px}.pxi-agent-to-agent .r{transform-box:view-box;transform-origin:18.25px 19.75px}.pxi-agent-to-agent .m{transform-box:view-box;transform-origin:12px 7px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentToAgent = forwardRef(function IconAgentToAgent2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-to-agent", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-to-agent ${className}` : "pxi pxi-agent-to-agent",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "l", children: [
            /* @__PURE__ */ jsx("path", { d: "M1.75 14.85A2.6 2.6 0 0 1 4.35 12.25L7.15 12.25A2.6 2.6 0 0 1 9.75 14.85L9.75 17.15A2.6 2.6 0 0 1 7.15 19.75L4.35 19.75A2.6 2.6 0 0 1 1.75 17.15Z" }),
            /* @__PURE__ */ jsx("path", { d: "M5.75 12.25V10.5" }),
            /* @__PURE__ */ jsx("path", { d: "M4.4 15.5V16.5M7.1 15.5V16.5" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M14.25 14.85A2.6 2.6 0 0 1 16.85 12.25L19.65 12.25A2.6 2.6 0 0 1 22.25 14.85L22.25 17.15A2.6 2.6 0 0 1 19.65 19.75L16.85 19.75A2.6 2.6 0 0 1 14.25 17.15Z" }),
            /* @__PURE__ */ jsx("path", { d: "M18.25 12.25V10.5" }),
            /* @__PURE__ */ jsx("path", { d: "M16.9 15.5V16.5M19.6 15.5V16.5" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M7.25 6.75A6.6 6.6 0 0 1 16.75 6.75M17.2 3.4L17.11 6.61A0.5 0.5 0 0 1 16.61 7.1L13.4 7.1" })
        ]
      }
    )
  ] });
});
export {
  IconAgentToAgent
};
