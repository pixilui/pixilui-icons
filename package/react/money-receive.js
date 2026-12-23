/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-money-receive{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-money-receive *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-money-receive .a{animation:pxi-money-receive-a .85s}@keyframes pxi-money-receive-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(1px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{transform:translateX(-3px) scale(.5,1);opacity:0}27%{transform:translateX(6px) scale(1);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}48%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:translateX(.4px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-money-receive .c{animation:pxi-money-receive-c .85s}@keyframes pxi-money-receive-c{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(-1.1px)}76%{transform:translateX(.2px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-money-receive .d{animation:pxi-money-receive-d .85s}@keyframes pxi-money-receive-d{0%,46%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:scale(.22,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.15,1)}92%{transform:none}}}.pxi-money-receive .c{transform-box:view-box;transform-origin:9px 11.75px}.pxi-money-receive .d{transform-box:view-box;transform-origin:9px 11.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMoneyReceive = forwardRef(function IconMoneyReceive2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-money-receive", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-money-receive ${className}` : "pxi pxi-money-receive",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "c", children: [
            /* @__PURE__ */ jsx("path", { d: "M14.39 16.6A7.25 7.25 0 1 1 14.39 6.9" }),
            /* @__PURE__ */ jsx("path", { className: "d", d: "M11.4 9.3C11 8.5 10.1 8 9 8C7.6 8 6.6 8.7 6.6 9.8C6.6 12.3 11.6 10.9 11.6 13.6C11.6 14.8 10.4 15.5 9 15.5C7.8 15.5 6.8 15 6.4 14.1M9 6.75V8M9 15.5V16.75" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M22 11.75L15.85 11.75M18.25 9L16.14 11.11A0.9 0.9 0 0 0 16.14 12.39L18.25 14.5" })
        ]
      }
    )
  ] });
});
export {
  IconMoneyReceive
};
