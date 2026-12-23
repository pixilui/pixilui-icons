/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-checkpoint{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-checkpoint *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-checkpoint .r{animation:pxi-checkpoint-back .65s}@keyframes pxi-checkpoint-back{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(-50deg)}70%{transform:rotate(6deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-checkpoint .h{animation:pxi-checkpoint-hands .65s cubic-bezier(.23,1,.32,1)}@keyframes pxi-checkpoint-hands{to{transform:rotate(-1turn)}}}.pxi-checkpoint .r,.pxi-checkpoint .h{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCheckpoint = forwardRef(function IconCheckpoint2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-checkpoint", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-checkpoint ${className}` : "pxi pxi-checkpoint",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "r", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.2 8.03A8.75 8.75 0 1 1 3.78 14.99" }),
            /* @__PURE__ */ jsx("path", { d: "M3.75 3.5L3.75 7A1 1 0 0 0 4.75 8L8.25 8" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M12 7.25V12L15 13.9" })
        ]
      }
    )
  ] });
});
export {
  IconCheckpoint
};
