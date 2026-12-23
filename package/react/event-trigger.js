/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-event-trigger{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-event-trigger *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-event-trigger .b{animation:pxi-event-trigger-b .95s}@keyframes pxi-event-trigger-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(-.8px,-2px) rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(1.6px,.6px) rotate(10deg) scale(1.06);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-.4px) rotate(-2deg)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-event-trigger .l{animation:pxi-event-trigger-l .95s}@keyframes pxi-event-trigger-l{0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}15%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{opacity:1}50%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-event-trigger .n{animation:pxi-event-trigger-n .95s}@keyframes pxi-event-trigger-n{0%,42%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateX(1.6px) scale(.84,1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateX(-.4px) scale(1.1,.95)}88%{transform:none}}}.pxi-event-trigger [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEventTrigger = forwardRef(function IconEventTrigger2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-event-trigger", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-event-trigger ${className}` : "pxi pxi-event-trigger",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M6.5 7.46A0.5 0.5 0 0 0 5.6 7.07L2.05 12.49A0.5 0.5 0 0 0 2.47 13.26L4.83 13.26A0.5 0.5 0 0 1 5.32 13.87L4.7 16.54A0.5 0.5 0 0 0 5.6 16.93L9.15 11.51A0.5 0.5 0 0 0 8.73 10.74L6.37 10.74A0.5 0.5 0 0 1 5.88 10.13Z" }),
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M11 12H13.25" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M15 10.55A2.3 2.3 0 0 1 17.3 8.25L19.45 8.25A2.3 2.3 0 0 1 21.75 10.55L21.75 13.45A2.3 2.3 0 0 1 19.45 15.75L17.3 15.75A2.3 2.3 0 0 1 15 13.45Z" })
        ]
      }
    )
  ] });
});
export {
  IconEventTrigger
};
