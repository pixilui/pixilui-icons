/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-paused{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-paused *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-paused .h{animation:pxi-agent-paused-h 1s}@keyframes pxi-agent-paused-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(1px) rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateY(.4px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(1px) rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-paused .e{animation:pxi-agent-paused-e 1s}@keyframes pxi-agent-paused-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1.4,.1)}66%{transform:scale(1.4,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-paused .u{animation:pxi-agent-paused-u 1s}@keyframes pxi-agent-paused-u{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(-6px);opacity:0}15%,26%{transform:translateY(-8px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}44%{transform:translateY(.6px) scale(1,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-paused .v{animation:pxi-agent-paused-v 1s}@keyframes pxi-agent-paused-v{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(-6px);opacity:0}15%,34%{transform:translateY(-8px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{opacity:1}52%{transform:translateY(.6px) scale(1,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}}.pxi-agent-paused .h{transform-box:view-box;transform-origin:10px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentPaused = forwardRef(function IconAgentPaused2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-paused", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-paused ${className}` : "pxi pxi-agent-paused",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { className: "h", d: "M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.5V14.25M13.75 12.5V14.25" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M16.75 16.25V20.75" }),
          /* @__PURE__ */ jsx("path", { className: "v", d: "M20.25 16.25V20.75" })
        ]
      }
    )
  ] });
});
export {
  IconAgentPaused
};
