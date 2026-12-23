/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ambulance{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ambulance *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ambulance .v{animation:pxi-ambulance-v 1s}@keyframes pxi-ambulance-v{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1.6px) skewX(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(2.2px) skewX(-11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(1px) skewX(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateX(-.4px) skewX(2deg)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ambulance .w{animation:pxi-ambulance-w 1s}@keyframes pxi-ambulance-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(2.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translateX(-.4px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ambulance .l{animation:pxi-ambulance-l 1s}@keyframes pxi-ambulance-l{0%{animation-timing-function:steps(1)}8%{transform:translate(-2.4px,-.6px);animation-timing-function:steps(1)}18%{transform:translate(2.4px,-.6px);animation-timing-function:steps(1)}28%{transform:translateX(-2.4px);animation-timing-function:steps(1)}38%{transform:translateX(2.4px);animation-timing-function:steps(1)}48%{transform:translateX(-2px);animation-timing-function:steps(1)}58%{transform:translateX(2px);animation-timing-function:steps(1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ambulance .s{animation:pxi-ambulance-s 1s}@keyframes pxi-ambulance-s{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1.35)}66%{transform:none}}}.pxi-ambulance .v{transform-box:view-box;transform-origin:12px 18px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAmbulance = forwardRef(function IconAmbulance2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ambulance", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ambulance ${className}` : "pxi pxi-ambulance",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "v", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.75 17.75H4A1.75 1.75 0 0 1 2.25 16V8.5A2.5 2.5 0 0 1 4.75 6H12A2.5 2.5 0 0 1 14.5 8.5V17.75H9.25M14.5 10H17.6A2 2 0 0 1 19.3 11L21.3 14.2A3 3 0 0 1 21.75 15.75V16A1.75 1.75 0 0 1 20 17.75H19.25" }),
            /* @__PURE__ */ jsx("path", { className: "s", d: "M8.4 9V13.5M6.15 11.25H10.65" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M4.9 18a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M14.9 18a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7.25 3H9.75" })
        ]
      }
    )
  ] });
});
export {
  IconAmbulance
};
