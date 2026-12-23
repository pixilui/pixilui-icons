/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cold-start{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cold-start *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cold-start .f{animation:pxi-cold-start-f 1.2s}@keyframes pxi-cold-start-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(80deg) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(184deg) scale(1.04)}90%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cold-start .t{animation:pxi-cold-start-t 1.2s}@keyframes pxi-cold-start-t{0%{animation-timing-function:ease-in-out}8%{transform:translateX(-.5px);animation-timing-function:ease-in-out}16%{transform:translateX(.5px);animation-timing-function:ease-in-out}24%{transform:translateX(-.5px);animation-timing-function:ease-in-out}32%{transform:translateX(.5px);animation-timing-function:ease-in-out}40%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateX(1.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(-.4px)}94%{transform:none}}}.pxi-cold-start .f{transform-box:view-box;transform-origin:8.5px 8.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconColdStart = forwardRef(function IconColdStart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cold-start", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cold-start ${className}` : "pxi pxi-cold-start",
        children: [
          /* @__PURE__ */ jsx("g", { className: "f", children: /* @__PURE__ */ jsx("path", { d: "M8.5 2.5V14.5M3.3 5.5L13.7 11.5M13.7 5.5L3.3 11.5M6.75 3.4L8.5 5L10.25 3.4M6.75 13.6L8.5 12L10.25 13.6" }) }),
          /* @__PURE__ */ jsx("path", { className: "t", d: "M15.25 15.69A1.4 1.4 0 0 1 17.42 14.52L19.81 16.08A1.4 1.4 0 0 1 19.81 18.42L17.42 19.98A1.4 1.4 0 0 1 15.25 18.81Z" })
        ]
      }
    )
  ] });
});
export {
  IconColdStart
};
