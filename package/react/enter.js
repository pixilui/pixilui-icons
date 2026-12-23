/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-enter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-enter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-enter .g{animation:pxi-enter-g .8s}@keyframes pxi-enter-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1.4px)}26%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-.4px)}60%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-enter .l{animation:pxi-enter-l .8s}@keyframes pxi-enter-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}50%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-enter .h{animation:pxi-enter-h .8s}@keyframes pxi-enter-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(-3px);opacity:0}15%,38%{transform:translateX(9px) scale(.8);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{opacity:1}56%{transform:translateX(-1.6px) scale(1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateX(.3px)}}}.pxi-enter [pathLength]{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEnter = forwardRef(function IconEnter2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-enter", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-enter ${className}` : "pxi pxi-enter",
        children: /* @__PURE__ */ jsxs("g", { className: "g", children: [
          /* @__PURE__ */ jsx("path", { className: "l", pathLength: "1", d: "M20.5 4.5V9.5A4.5 4.5 0 0 1 16 14H4" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M8.25 9L3.96 13.29A1 1 0 0 0 3.96 14.71L8.25 19" })
        ] })
      }
    )
  ] });
});
export {
  IconEnter
};
