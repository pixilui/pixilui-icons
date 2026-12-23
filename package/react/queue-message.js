/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-queue-message{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-queue-message *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-queue-message .m{animation:pxi-queue-message-m 1.1s}@keyframes pxi-queue-message-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-.8px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(5px);opacity:0}33%{transform:translateY(-4px) scale(.8);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{opacity:1}62%{transform:translateY(.8px) scale(1.02)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-queue-message .c{animation:pxi-queue-message-c 1.1s}@keyframes pxi-queue-message-c{0%,26%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(4px) scale(1.2,1);opacity:0}39%{transform:translateY(-3.75px) scale(.6,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}70%{transform:translateY(.4px) scale(1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-queue-message .b{animation:pxi-queue-message-b 1.1s}@keyframes pxi-queue-message-b{0%,34%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(3.5px) scale(1.4,1);opacity:0}45%{transform:translateY(-2px) scale(.3,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{opacity:1}80%{transform:scale(1.1,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-queue-message .t{animation:pxi-queue-message-t 1.1s}@keyframes pxi-queue-message-t{0%,44%{transform:scale(1)}45%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.12,1)}92%{transform:none}}}.pxi-queue-message .t{transform-box:view-box;transform-origin:7px 14.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconQueueMessage = forwardRef(function IconQueueMessage2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-queue-message", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-queue-message ${className}` : "pxi pxi-queue-message",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7.75 2.75H16.25" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M5 6.5H19" }),
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M2.5 13.25A3.25 3.25 0 0 1 5.75 10H18.25A3.25 3.25 0 0 1 21.5 13.25V15.25A3.25 3.25 0 0 1 18.25 18.5H9.75L6.9 20.9A.8 .8 0 0 1 5.6 20.3V18.5A3.2 3.2 0 0 1 2.5 15.25Z" }),
            /* @__PURE__ */ jsx("path", { className: "t", d: "M7 14.25H13" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconQueueMessage
};
