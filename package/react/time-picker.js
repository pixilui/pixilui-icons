/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-time-picker{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-time-picker *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-time-picker .a{animation:pxi-time-picker-a 1.15s}@keyframes pxi-time-picker-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(-4px) scale(1,.3);opacity:0}15%{transform:translateY(4px) scale(1,.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{opacity:1}32%{transform:translateY(0);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(-4px) scale(1,.3);opacity:0}45%{transform:translateY(4px) scale(1,.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}70%{transform:translateY(-.6px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-time-picker .b{animation:pxi-time-picker-b 1.15s}@keyframes pxi-time-picker-b{0%,12%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateY(4px) scale(1,.3);opacity:0}27%{transform:translateY(-4px) scale(1,.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{opacity:1}44%{transform:translateY(0);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateY(4px) scale(1,.3);opacity:0}57%{transform:translateY(-4px) scale(1,.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{opacity:1}82%{transform:translateY(.6px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-time-picker .u{animation:pxi-time-picker-u 1.15s}@keyframes pxi-time-picker-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(.4px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-time-picker .d{animation:pxi-time-picker-d 1.15s}@keyframes pxi-time-picker-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(-.4px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-time-picker .c{animation:pxi-time-picker-c 1.15s}@keyframes pxi-time-picker-c{0%,40%{opacity:1;animation-timing-function:steps(1)}46%{opacity:0;animation-timing-function:steps(1)}56%{opacity:1;animation-timing-function:steps(1)}66%{opacity:0;animation-timing-function:steps(1)}76%{opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-time-picker .f{animation:pxi-time-picker-f 1.15s}@keyframes pxi-time-picker-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.03,.92)}54%{transform:scale(1.03,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconTimePicker = forwardRef(function IconTimePicker2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-time-picker", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-time-picker ${className}` : "pxi pxi-time-picker",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M2.25 11.15A3.4 3.4 0 0 1 5.65 7.75L18.35 7.75A3.4 3.4 0 0 1 21.75 11.15L21.75 12.85A3.4 3.4 0 0 1 18.35 16.25L5.65 16.25A3.4 3.4 0 0 1 2.25 12.85Z" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.4 10.5V13.5M9 10.5V13.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M11.7 10.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 10.9L12.01 10.9M11.7 13.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 13.1L12.01 13.1" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M15 10.5V13.5M17.6 10.5V13.5" }),
          /* @__PURE__ */ jsx("path", { className: "u", d: "M6.4 3.75H9M15 3.75H17.6" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M6.4 20.25H9M15 20.25H17.6" })
        ]
      }
    )
  ] });
});
export {
  IconTimePicker
};
