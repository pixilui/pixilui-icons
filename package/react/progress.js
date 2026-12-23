/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-progress{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-progress *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-progress .a{animation:pxi-progress-a .95s}@keyframes pxi-progress-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}35%{opacity:1}84%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-progress .t{animation:pxi-progress-t .48s calc(var(--i)*70ms)}@keyframes pxi-progress-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:scale(1.12)}70%{transform:scale(.99)}}}.pxi-progress [pathLength]{stroke-dasharray:1}.pxi-progress .t{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconProgress = forwardRef(function IconProgress2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-progress", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-progress ${className}` : "pxi pxi-progress",
        children: [
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "0" }, d: "M9.76 20.98A9.25 9.25 0 0 1 8.53 20.58" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "1" }, d: "M5.46 18.54A9.25 9.25 0 0 1 4.61 17.57" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "2" }, d: "M3.02 14.24A9.25 9.25 0 0 1 2.8 12.97" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "3" }, d: "M3.15 9.3A9.25 9.25 0 0 1 3.62 8.09" }),
          /* @__PURE__ */ jsx("path", { className: "t", style: { "--i": "4" }, d: "M5.81 5.13A9.25 9.25 0 0 1 6.83 4.33" }),
          /* @__PURE__ */ jsx("path", { className: "a", pathLength: "1", d: "M12 2.75A9.25 9.25 0 0 1 14.24 20.98" })
        ]
      }
    )
  ] });
});
export {
  IconProgress
};
