/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-sync{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-sync *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-sync .r{animation:pxi-agent-sync-r 1.1s}@keyframes pxi-agent-sync-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(205deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(176deg)}96%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-sync .h{animation:pxi-agent-sync-h 1.1s}@keyframes pxi-agent-sync-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(8deg) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(-3deg) scale(1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-sync .e{animation:pxi-agent-sync-e 1.1s}@keyframes pxi-agent-sync-e{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1)}100%{transform:none}}}.pxi-agent-sync .r{transform-box:view-box;transform-origin:12px 12px}.pxi-agent-sync .h{transform-box:view-box;transform-origin:12px 13px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentSync = forwardRef(function IconAgentSync2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-sync", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-sync ${className}` : "pxi pxi-agent-sync",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M3.31 8.84A9.25 9.25 0 0 1 20.01 7.37M20.69 15.16A9.25 9.25 0 0 1 3.99 16.62" }),
            /* @__PURE__ */ jsx("path", { d: "M20.4 3.4L20.05 6.89A0.5 0.5 0 0 1 19.49 7.33L16.1 6.9M3.6 20.6L3.95 17.11A0.5 0.5 0 0 1 4.51 16.67L7.9 17.1" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.25 12.35A2.6 2.6 0 0 1 9.85 9.75L14.15 9.75A2.6 2.6 0 0 1 16.75 12.35L16.75 13.9A2.6 2.6 0 0 1 14.15 16.5L9.85 16.5A2.6 2.6 0 0 1 7.25 13.9Z" }),
            /* @__PURE__ */ jsx("path", { d: "M12 9.75V7.75" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M10.25 12.5V13.75M13.75 12.5V13.75" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconAgentSync
};
