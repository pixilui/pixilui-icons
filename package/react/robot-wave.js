/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-robot-wave{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-robot-wave *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-wave .w{animation:pxi-robot-wave-w 1.2s}@keyframes pxi-robot-wave-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:rotate(26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(28deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-wave .h{animation:pxi-robot-wave-h 1.2s}@keyframes pxi-robot-wave-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-.6px) rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-wave .b{animation:pxi-robot-wave-b 1.2s}@keyframes pxi-robot-wave-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(.3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-wave .e{animation:pxi-robot-wave-e 1.2s}@keyframes pxi-robot-wave-e{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1)}100%{transform:none}}}.pxi-robot-wave .w{transform-box:view-box;transform-origin:15.75px 15.5px}.pxi-robot-wave .h{transform-box:view-box;transform-origin:11.75px 11.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRobotWave = forwardRef(function IconRobotWave2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-robot-wave", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-robot-wave ${className}` : "pxi pxi-robot-wave",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "b", children: [
            /* @__PURE__ */ jsx("path", { d: "M7.75 15.7A2.2 2.2 0 0 1 9.95 13.5L13.55 13.5A2.2 2.2 0 0 1 15.75 15.7L15.75 17.05A2.2 2.2 0 0 1 13.55 19.25L9.95 19.25A2.2 2.2 0 0 1 7.75 17.05Z" }),
            /* @__PURE__ */ jsx("path", { d: "M10 19.25V21.5M13.5 19.25V21.5M7.75 15.25L4.5 17.75" })
          ] }),
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M6.25 7.5A2.75 2.75 0 0 1 9 4.75L14.5 4.75A2.75 2.75 0 0 1 17.25 7.5L17.25 8.75A2.75 2.75 0 0 1 14.5 11.5L9 11.5A2.75 2.75 0 0 1 6.25 8.75Z" }),
            /* @__PURE__ */ jsx("path", { d: "M11.75 4.75V2.5" }),
            /* @__PURE__ */ jsx("path", { className: "e", d: "M9.75 7.6V8.6M13.75 7.6V8.6" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M15.75 15.5L20.5 11.25V8.75" })
        ]
      }
    )
  ] });
});
export {
  IconRobotWave
};
