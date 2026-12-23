/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-money-send{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-money-send *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-money-send .a{animation:pxi-money-send-a .85s}@keyframes pxi-money-send-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1.6px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(6px);opacity:0}41%{transform:translateX(-4px) scale(.5,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}72%{transform:translateX(.9px) scale(1.05,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-money-send .c{animation:pxi-money-send-c .85s}@keyframes pxi-money-send-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateX(-.6px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(1px) rotate(4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateX(-.3px) rotate(-1deg)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-money-send .d{animation:pxi-money-send-d .85s}@keyframes pxi-money-send-d{0%,20%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:scale(.22,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.12,1)}80%{transform:none}}}.pxi-money-send .c{transform-box:view-box;transform-origin:9px 11.75px}.pxi-money-send .d{transform-box:view-box;transform-origin:9px 11.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMoneySend = forwardRef(function IconMoneySend2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-money-send", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-money-send ${className}` : "pxi pxi-money-send",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M14.39 16.6A7.25 7.25 0 1 1 14.39 6.9" }),
            /* @__PURE__ */ jsx("path", { className: "d", d: "M11.4 9.3C11 8.5 10.1 8 9 8C7.6 8 6.6 8.7 6.6 9.8C6.6 12.3 11.6 10.9 11.6 13.6C11.6 14.8 10.4 15.5 9 15.5C7.8 15.5 6.8 15 6.4 14.1M9 6.75V8M9 15.5V16.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M15.5 11.75L21.4 11.75M19 9L21.11 11.11A0.9 0.9 0 0 1 21.11 12.39L19 14.5" })
        ]
      }
    )
  ] });
});
export {
  IconMoneySend
};
