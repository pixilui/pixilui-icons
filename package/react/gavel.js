/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-gavel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gavel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gavel .h{animation:pxi-gavel-h .95s}@keyframes pxi-gavel-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(38deg)}24%{transform:rotate(38deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gavel .b{animation:pxi-gavel-b .95s}@keyframes pxi-gavel-b{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(1px) scale(.8,1)}48%{transform:translateY(0) scale(1.1,1)}56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.8px) scale(.88,1)}80%{transform:none}}}.pxi-gavel .h{transform-box:view-box;transform-origin:19px 18.1px}.pxi-gavel .b{transform-box:view-box;transform-origin:7.5px 21.25px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGavel = forwardRef(function IconGavel2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-gavel", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-gavel ${className}` : "pxi pxi-gavel",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "h", children: [
            /* @__PURE__ */ jsx("path", { d: "M4.33 8.64A0.9 0.9 0 0 1 4.33 7.36L8.21 3.48A0.9 0.9 0 0 1 9.49 3.48L12.17 6.16A0.9 0.9 0 0 1 12.17 7.44L8.29 11.32A0.9 0.9 0 0 1 7.01 11.32Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7.3 1.9L13.8 8.4M2.8 6.4L9.3 12.9" }),
            /* @__PURE__ */ jsx("path", { d: "M10.6 9.75L19 18.1" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M3 21.25H12" })
        ]
      }
    )
  ] });
});
export {
  IconGavel
};
