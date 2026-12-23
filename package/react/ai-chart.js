/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-chart .b{animation:pxi-ai-chart-b .56s calc(var(--i)*80ms)}@keyframes pxi-ai-chart-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:scale(1,.12)}32%{transform:scale(1,.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1,1.22)}86%{transform:scale(1,.97)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-chart .s{animation:pxi-ai-chart-s .9s}@keyframes pxi-ai-chart-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(9px) scale(.4);opacity:0}17%,40%{transform:translateY(7px) rotate(-90deg) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}72%{transform:translateY(-1px) rotate(8deg) scale(1.2)}90%{transform:none}}}.pxi-ai-chart .b{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiChart = forwardRef(function IconAiChart2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-chart", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-chart ${className}` : "pxi pxi-ai-chart",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "0" }, d: "M5 21V14.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "1" }, d: "M10 21V10.5" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "2" }, d: "M15 21V13" }),
          /* @__PURE__ */ jsx("path", { className: "b", style: { "--i": "3" }, d: "M20 21V16.5" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M17.5 2Q18.46 5.04 21.5 6Q18.46 6.96 17.5 10Q16.54 6.96 13.5 6Q16.54 5.04 17.5 2Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiChart
};
