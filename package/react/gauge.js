/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-gauge{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gauge *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gauge .n{animation:pxi-gauge-n 1s}@keyframes pxi-gauge-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-118deg)}30%{transform:rotate(-118deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:rotate(52deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:rotate(36deg);animation-timing-function:ease-in-out}65%{transform:rotate(50deg);animation-timing-function:ease-in-out}72%{transform:rotate(38deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gauge .r{animation:pxi-gauge-r 1s}@keyframes pxi-gauge-r{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(-2deg)}84%{transform:none}}}.pxi-gauge .n{transform-box:view-box;transform-origin:12px 16.75px}.pxi-gauge .r{transform-box:view-box;transform-origin:12px 16.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconGauge = forwardRef(function IconGauge2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-gauge", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-gauge ${className}` : "pxi pxi-gauge",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 16.75A9.25 9.25 0 0 1 21.25 16.75" }),
          /* @__PURE__ */ jsx("g", { className: "n", children: /* @__PURE__ */ jsx("path", { d: "M12 16.75L15.6 10" }) }),
          /* @__PURE__ */ jsx("path", { d: "M11.7 16.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 16.75L12.01 16.75" }),
          /* @__PURE__ */ jsx("path", { d: "M6.25 16.75H6.26M17.75 16.75H17.74M8 12.4H8.01" }),
          /* @__PURE__ */ jsx("path", { d: "M9 20.75H15" })
        ]
      }
    )
  ] });
});
export {
  IconGauge
};
