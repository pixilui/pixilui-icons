/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-report{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-report *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-report .f{animation:pxi-report-wave .8s ease-in-out}@keyframes pxi-report-wave{20%{transform:skewY(-14deg) scaleX(.84)}45%{transform:skewY(10deg) scaleX(1.05)}70%{transform:skewY(-5deg) scaleX(.95)}}[data-state=sent] .pxi-report .f{animation:pxi-report-raise .7s}@keyframes pxi-report-raise{0%{transform:translateY(6px) scaleY(.5);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}50%{opacity:1;transform:none}70%{transform:skewY(-6deg)}85%{transform:skewY(3deg)}}}.pxi-report .f{transform-origin:0 50%}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconReport = forwardRef(function IconReport2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-report", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-report ${className}` : "pxi pxi-report",
        children: [
          /* @__PURE__ */ jsx("path", { d: "M4.5 2.75L4.5 21.5" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M4.5 4.25C7 2.9 9.5 3 12 4.25C14.5 5.5 17 5.6 20 4.25V13.75C17 15.1 14.5 15 12 13.75C9.5 12.5 7 12.4 4.5 13.75" })
        ]
      }
    )
  ] });
});
export {
  IconReport
};
