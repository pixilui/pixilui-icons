/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-latency{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-latency *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-latency .n{animation:pxi-latency-rev .8s}@keyframes pxi-latency-rev{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-62deg);animation-timing-function:ease-in-out}58%{transform:rotate(58deg)}80%{transform:rotate(-6deg)}}}.pxi-latency .n{transform-box:view-box;transform-origin:12px 18px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconLatency = forwardRef(function IconLatency2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-latency", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-latency ${className}` : "pxi pxi-latency",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M9.5 18a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "n", d: "M12 15.5L12 9.5" }),
          /* @__PURE__ */ jsx("path", { d: "M2.75 14.5A9.25 9.25 0 0 1 21.25 14.5" })
        ]
      }
    )
  ] });
});
export {
  IconLatency
};
