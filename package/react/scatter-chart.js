/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-scatter-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-scatter-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scatter-chart .a{animation:pxi-scatter-chart-a .85s}@keyframes pxi-scatter-chart-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translate(-3px,3.25px) scale(.4)}28%{transform:translate(-3px,3.25px) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(0.21px,-0.23px) scale(1.12)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scatter-chart .b{animation:pxi-scatter-chart-b .85s}@keyframes pxi-scatter-chart-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}19%{transform:translate(-6.25px,9px) scale(.4)}31%{transform:translate(-6.25px,9px) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translate(0.44px,-0.63px) scale(1.12)}83%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scatter-chart .c{animation:pxi-scatter-chart-c .85s}@keyframes pxi-scatter-chart-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translate(-9.5px,4.5px) scale(.4)}34%{transform:translate(-9.5px,4.5px) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translate(0.67px,-0.32px) scale(1.12)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scatter-chart .d{animation:pxi-scatter-chart-d .85s}@keyframes pxi-scatter-chart-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}21%{transform:translate(-11.5px,12.25px) scale(.4)}37%{transform:translate(-11.5px,12.25px) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(0.81px,-0.86px) scale(1.12)}89%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scatter-chart .e{animation:pxi-scatter-chart-e .85s}@keyframes pxi-scatter-chart-e{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translate(-15px,8.25px) scale(.4)}40%{transform:translate(-15px,8.25px) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translate(1.05px,-0.58px) scale(1.12)}92%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconScatterChart = forwardRef(function IconScatterChart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-scatter-chart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-scatter-chart ${className}` : "pxi pxi-scatter-chart",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M3.25 3L3.25 16.75A4 4 0 0 0 7.25 20.75L21 20.75" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.75 15.5a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM7.45 15.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM7.75 15.5L7.76 15.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M10 9.75a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM10.7 9.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11 9.75L11.01 9.75" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M13.25 14.25a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM13.95 14.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM14.25 14.25L14.26 14.25" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M15.25 6.5a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM15.95 6.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM16.25 6.5L16.26 6.5" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M18.75 10.5a1 1 0 1 1 2 0a1 1 0 1 1 -2 0ZM19.45 10.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM19.75 10.5L19.76 10.5" })
        ]
      }
    )
  ] });
});
export {
  IconScatterChart
};
