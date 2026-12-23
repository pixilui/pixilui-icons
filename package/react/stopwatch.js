/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-stopwatch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stopwatch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stopwatch .b{animation:pxi-stopwatch-b .95s}@keyframes pxi-stopwatch-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}9%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stopwatch .h{animation:pxi-stopwatch-h .95s}@keyframes pxi-stopwatch-h{0%,8%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(98deg)}24%{transform:rotate(90deg)}28%{transform:rotate(90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:rotate(188deg)}44%{transform:rotate(180deg)}48%{transform:rotate(180deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:rotate(278deg)}64%{transform:rotate(270deg)}68%{transform:rotate(270deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(369deg)}92%{transform:rotate(359deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stopwatch .k{animation:pxi-stopwatch-k .95s}@keyframes pxi-stopwatch-k{0%,72%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translate(1px,-1px)}94%{transform:none}}}.pxi-stopwatch .h{transform-box:view-box;transform-origin:12px 13.5px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconStopwatch = forwardRef(function IconStopwatch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-stopwatch", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-stopwatch ${className}` : "pxi pxi-stopwatch",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.75 2.25H14.25M12 2.25V5" }),
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { className: "k", d: "M18.1 7.4L19.6 5.9" }),
            /* @__PURE__ */ jsx("path", { d: "M3.75 13.5a8.25 8.25 0 1 1 16.5 0a8.25 8.25 0 1 1 -16.5 0Z" }),
            /* @__PURE__ */ jsx("path", { className: "h", d: "M12 13.5L15 10.5" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconStopwatch
};
