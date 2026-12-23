/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-fact-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fact-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fact-check .l{animation:pxi-fact-check-l .95s}@keyframes pxi-fact-check-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(3px,2.4px) rotate(10deg) scale(.94)}34%{transform:translate(3px,2.4px) rotate(10deg) scale(.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translate(-.8px,-.6px) rotate(-3deg) scale(1.04)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fact-check .k{animation:pxi-fact-check-k .95s}@keyframes pxi-fact-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,44%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{opacity:1}74%{stroke-dashoffset:0;opacity:1}}}.pxi-fact-check [pathLength]{stroke-dasharray:1}.pxi-fact-check .l{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFactCheck = forwardRef(function IconFactCheck2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-fact-check", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-fact-check ${className}` : "pxi pxi-fact-check",
        children: [
          /* @__PURE__ */ jsx("g", { className: "l", children: /* @__PURE__ */ jsx("path", { d: "M3.5 10.75a7.25 7.25 0 1 1 14.5 0a7.25 7.25 0 1 1 -14.5 0ZM16.25 16.25L20.75 20.75" }) }),
          /* @__PURE__ */ jsx("path", { className: "k", pathLength: "1", d: "M7.44 11.03L9.52 13.03A0.4 0.4 0 0 0 10.1 13L14.06 8.18" })
        ]
      }
    )
  ] });
});
export {
  IconFactCheck
};
