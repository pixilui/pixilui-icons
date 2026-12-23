/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-event-bus{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-event-bus *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-event-bus .a{animation:pxi-event-bus-a .56s calc(var(--i)*160ms)}@keyframes pxi-event-bus-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateY(1.4px) scale(1.1,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-3px) scale(1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}80%{transform:translateY(.8px) scale(1.08,.9)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-event-bus .b{animation:pxi-event-bus-b .56s .16s}@keyframes pxi-event-bus-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateY(-1.4px) scale(1.1,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(3px) scale(1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}80%{transform:translateY(-.8px) scale(1.08,.9)}100%{transform:translateY(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-event-bus .l{animation:pxi-event-bus-l .95s}@keyframes pxi-event-bus-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.8,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(1.04,1)}62%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-event-bus .x{animation:pxi-event-bus-x .95s}@keyframes pxi-event-bus-x{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:scale(1,1.2)}70%{transform:none}}}.pxi-event-bus .l{transform-box:view-box;transform-origin:2px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEventBus = forwardRef(function IconEventBus2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-event-bus", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-event-bus ${className}` : "pxi pxi-event-bus",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M2 12H22" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M6.5 12V8.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "0" }, d: "M4 6.25a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M12 12V15.25" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.5 17.75a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "x", d: "M17.5 12V8.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", style: { "--i": "2" }, d: "M15 6.25a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconEventBus
};
