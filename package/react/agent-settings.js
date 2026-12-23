/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-agent-settings{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-settings *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-settings .s{animation:pxi-agent-settings-s 1s}@keyframes pxi-agent-settings-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-46deg) scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(330deg) scale(1.08);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(302deg)}94%{transform:rotate(308.57deg)}100%{transform:rotate(308.57deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-settings .h{animation:pxi-agent-settings-h 1s}@keyframes pxi-agent-settings-h{0%,14%{transform:none;animation-timing-function:ease-in-out}22%{transform:rotate(-8deg);animation-timing-function:ease-in-out}30%{transform:rotate(8deg);animation-timing-function:ease-in-out}38%{transform:rotate(-8deg);animation-timing-function:ease-in-out}46%{transform:rotate(6deg);animation-timing-function:ease-in-out}56%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(1.5deg)}92%{transform:none}}}.pxi-agent-settings .s{transform-box:view-box;transform-origin:17.6px 17.6px}.pxi-agent-settings .h{transform-box:view-box;transform-origin:12px 20px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAgentSettings = forwardRef(function IconAgentSettings2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-agent-settings", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-agent-settings ${className}` : "pxi pxi-agent-settings",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25" }),
            /* @__PURE__ */ jsx("path", { className: "a", d: "M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 12.5V14.25M13.75 12.5V14.25" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "s", children: [
            /* @__PURE__ */ jsx("path", { d: "M16.37 14.58A0.6 0.6 0 0 0 16.71 14.06L16.72 13.75A0.7 0.7 0 0 1 17.41 13.08L17.79 13.08A0.7 0.7 0 0 1 18.48 13.75L18.49 14.06A0.6 0.6 0 0 0 18.83 14.58L19.19 14.76A0.6 0.6 0 0 0 19.81 14.7L20.06 14.51A0.7 0.7 0 0 1 21.01 14.64L21.25 14.93A0.7 0.7 0 0 1 21.16 15.89L20.92 16.09A0.6 0.6 0 0 0 20.73 16.68L20.81 17.07A0.6 0.6 0 0 0 21.25 17.51L21.55 17.59A0.7 0.7 0 0 1 22.05 18.42L21.96 18.79A0.7 0.7 0 0 1 21.15 19.32L20.85 19.26A0.6 0.6 0 0 0 20.27 19.47L20.02 19.78A0.6 0.6 0 0 0 19.94 20.4L20.07 20.68A0.7 0.7 0 0 1 19.73 21.59L19.39 21.75A0.7 0.7 0 0 1 18.47 21.45L18.33 21.17A0.6 0.6 0 0 0 17.8 20.85L17.4 20.85A0.6 0.6 0 0 0 16.87 21.17L16.73 21.45A0.7 0.7 0 0 1 15.81 21.75L15.47 21.59A0.7 0.7 0 0 1 15.13 20.68L15.26 20.4A0.6 0.6 0 0 0 15.18 19.78L14.93 19.47A0.6 0.6 0 0 0 14.35 19.26L14.05 19.32A0.7 0.7 0 0 1 13.24 18.79L13.15 18.42A0.7 0.7 0 0 1 13.65 17.59L13.95 17.51A0.6 0.6 0 0 0 14.39 17.07L14.47 16.68A0.6 0.6 0 0 0 14.28 16.09L14.04 15.89A0.7 0.7 0 0 1 13.95 14.93L14.19 14.64A0.7 0.7 0 0 1 15.14 14.51L15.39 14.7A0.6 0.6 0 0 0 16.01 14.76Z" }),
            /* @__PURE__ */ jsx("path", { d: "M17.3 17.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.6 17.6L17.61 17.6" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconAgentSettings
};
