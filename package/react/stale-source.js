/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-stale-source{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stale-source *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stale-source .h{animation:pxi-stale-source-h 1.1s}@keyframes pxi-stale-source-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(720deg)}100%{transform:rotate(720deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stale-source .m{animation:pxi-stale-source-m 1.1s}@keyframes pxi-stale-source-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stale-source .c{animation:pxi-stale-source-c 1.1s}@keyframes pxi-stale-source-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stale-source .l{animation:pxi-stale-source-l 1.1s}@keyframes pxi-stale-source-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateX(-.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stale-source .r{animation:pxi-stale-source-r 1.1s}@keyframes pxi-stale-source-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateX(.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-stale-source .h{transform-box:view-box;transform-origin:12px 12px}.pxi-stale-source .m{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStaleSource = forwardRef(function IconStaleSource2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-stale-source", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-stale-source ${className}` : "pxi pxi-stale-source",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7.25 3.5H6A3 3 0 0 0 3 6.5V17.5A3 3 0 0 0 6 20.5H7.25" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M16.75 3.5H18A3 3 0 0 1 21 6.5V17.5A3 3 0 0 1 18 20.5H16.75" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M7.1 12a4.9 4.9 0 1 1 9.8 0a4.9 4.9 0 1 1 -9.8 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12 9.4V12" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M12 12L13.8 13.1" })
        ]
      }
    )
  ] });
});
export {
  IconStaleSource
};
