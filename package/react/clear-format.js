/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-clear-format{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-clear-format *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clear-format .t{animation:pxi-clear-format-t .95s}@keyframes pxi-clear-format-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(1px) skewX(-26deg)}40%{transform:translateX(1px) skewX(-26deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-.4px) skewX(10deg)}78%{transform:skewX(-3deg)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clear-format .u{animation:pxi-clear-format-u .95s}@keyframes pxi-clear-format-u{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{stroke-dashoffset:-1;opacity:1}10.1%,38%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}39%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-clear-format .v{animation:pxi-clear-format-v .95s}@keyframes pxi-clear-format-v{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,52%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}53%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}}.pxi-clear-format [pathLength]{stroke-dasharray:1}.pxi-clear-format .t{transform-box:view-box;transform-origin:9px 18.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconClearFormat = forwardRef(function IconClearFormat2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-clear-format", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-clear-format ${className}` : "pxi pxi-clear-format",
        children: [
          /* @__PURE__ */ jsx("g", { className: "t", children: /* @__PURE__ */ jsx("path", { d: "M4 7V4.5H18V7M11.5 4.5L8.5 18.5M6 18.5H11" }) }),
          /* @__PURE__ */ jsx("path", { className: "u", pathLength: "1", d: "M15 15L20.5 20.5" }),
          /* @__PURE__ */ jsx("path", { className: "v", pathLength: "1", d: "M20.5 15L15 20.5" })
        ]
      }
    )
  ] });
});
export {
  IconClearFormat
};
