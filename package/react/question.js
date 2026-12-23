/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-question{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-question *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-question .m{animation:pxi-question-wag .55s}@keyframes pxi-question-wag{20%{transform:rotate(-18deg)}45%{transform:rotate(13deg)}70%{transform:rotate(-6deg)}}[data-state=new] .pxi-question .b{animation:pxi-pop .5s cubic-bezier(.34,1.56,.64,1)}[data-state=new] .pxi-question .q{animation:pxi-draw .32s cubic-bezier(.23,1,.32,1) .15s both}[data-state=new] .pxi-question .d{animation:pxi-pop0 .3s cubic-bezier(.34,1.56,.64,1) .42s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-pop{from{transform:scale(.6)}}@keyframes pxi-pop0{from{transform:scale(0)}}}.pxi-question .m{transform-origin:50% 100%}.pxi-question .q{stroke-dasharray:1}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconQuestion = forwardRef(function IconQuestion2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-question", precedence: "pixilui-icons", children: css }),
    still && /* @__PURE__ */ jsx("style", { href: "pxi-still", precedence: "pixilui-icons", children: stillCss }),
    /* @__PURE__ */ jsx(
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
        className: className ? `pxi pxi-question ${className}` : "pxi pxi-question",
        children: /* @__PURE__ */ jsxs("g", { className: "b", children: [
          /* @__PURE__ */ jsx("path", { d: "M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z" }),
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { className: "q", pathLength: "1", d: "M9.6 8.3A2.45 2.45 0 1 1 13.3 10.4C12.4 10.95 12 11.45 12 12.25" }),
            /* @__PURE__ */ jsx("path", { className: "d", d: "M11.7 15a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 15L12.01 15" })
          ] })
        ] })
      }
    )
  ] });
});
export {
  IconQuestion
};
