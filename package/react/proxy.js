/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-proxy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-proxy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-proxy .a{animation:pxi-proxy-a 1.1s}@keyframes pxi-proxy-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-1px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateX(6px);opacity:0}35%{transform:translateX(-4px);opacity:0}60%{transform:translateX(-4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}67%{opacity:1}86%{transform:translateX(.5px)}97%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-proxy .w{animation:pxi-proxy-w 1.1s}@keyframes pxi-proxy-w{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateX(1px) scale(1.06,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-proxy .i{animation:pxi-proxy-i 1.1s}@keyframes pxi-proxy-i{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(1,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1,1.12)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-proxy .b{animation:pxi-proxy-b 1.1s}@keyframes pxi-proxy-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateX(-2px);opacity:0}40%{transform:translateX(-6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}66%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconProxy = forwardRef(function IconProxy2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-proxy", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-proxy ${className}` : "pxi pxi-proxy",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M1.75 12a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "w", d: "M8.75 5.5A2.75 2.75 0 0 1 11.5 2.75L12.5 2.75A2.75 2.75 0 0 1 15.25 5.5L15.25 18.5A2.75 2.75 0 0 1 12.5 21.25L11.5 21.25A2.75 2.75 0 0 1 8.75 18.5Z" }),
          /* @__PURE__ */ jsx("path", { className: "i", d: "M12 7V17" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M18 12L21.5 12M19.6 9.6L21.72 11.72A0.4 0.4 0 0 1 21.72 12.28L19.6 14.4" })
        ]
      }
    )
  ] });
});
export {
  IconProxy
};
