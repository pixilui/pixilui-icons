/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-enhance{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-enhance *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-enhance .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 140ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-enhance .w{animation:pxi-enhance-swish .6s}@keyframes pxi-enhance-swish{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:rotate(-22deg)}60%{transform:rotate(8deg)}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}.pxi-enhance .w{transform-origin:0 100%}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEnhance = forwardRef(function IconEnhance2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-enhance", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-enhance ${className}` : "pxi pxi-enhance",
        children: [
          /* @__PURE__ */ jsx("g", { className: "w", children: /* @__PURE__ */ jsx("path", { d: "M13.63 8.11A1.6 1.6 0 0 1 15.89 8.11L15.89 8.11A1.6 1.6 0 0 1 15.89 10.37L6.48 19.78A1.6 1.6 0 0 1 4.22 19.78L4.22 19.78A1.6 1.6 0 0 1 4.22 17.52ZM12 9.74L14.26 12" }) }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "0" }, children: /* @__PURE__ */ jsx("path", { d: "M6.5 3Q7.16 5.09 9.25 5.75Q7.16 6.41 6.5 8.5Q5.84 6.41 3.75 5.75Q5.84 5.09 6.5 3Z" }) }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "1" }, children: /* @__PURE__ */ jsx("path", { d: "M19.5 2.25Q20.04 3.96 21.75 4.5Q20.04 5.04 19.5 6.75Q18.96 5.04 17.25 4.5Q18.96 3.96 19.5 2.25Z" }) }),
          /* @__PURE__ */ jsx("g", { className: "k", style: { "--i": "2" }, children: /* @__PURE__ */ jsx("path", { d: "M19 14.25Q19.66 16.34 21.75 17Q19.66 17.66 19 19.75Q18.34 17.66 16.25 17Q18.34 16.34 19 14.25Z" }) })
        ]
      }
    )
  ] });
});
export {
  IconEnhance
};
