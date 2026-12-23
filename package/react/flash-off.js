/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-flash-off{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-flash-off *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flash-off .b{animation:pxi-flash-off-b .95s}@keyframes pxi-flash-off-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:scale(1.14);animation-timing-function:steps(1)}16%{opacity:.15;animation-timing-function:steps(1)}22%{opacity:1;animation-timing-function:steps(1)}28%{opacity:.15;animation-timing-function:steps(1)}34%{opacity:1}44%{transform:scale(1.14);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(.6px,.6px) scale(.88)}76%{transform:scale(1.02)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flash-off .s{animation:pxi-flash-off-s .95s}@keyframes pxi-flash-off-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{stroke-dashoffset:-1;opacity:1}8.1%,38%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}39%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}}.pxi-flash-off [pathLength]{stroke-dasharray:1}.pxi-flash-off .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFlashOff = forwardRef(function IconFlashOff2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-flash-off", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-flash-off ${className}` : "pxi pxi-flash-off",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M10.2 6.5L13.5 2.25L12.75 10.75H17.4A.9 .9 0 0 1 18.1 12.2L16.6 14.1M7.4 10.1L5.9 12A.9 .9 0 0 0 6.6 13.25H11.25L10.5 21.75L13.9 17.4" }),
          /* @__PURE__ */ jsx("path", { className: "s", pathLength: "1", d: "M3.25 3.25L20.75 20.75" })
        ]
      }
    )
  ] });
});
export {
  IconFlashOff
};
