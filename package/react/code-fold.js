/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-code-fold{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-code-fold *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-fold .m{animation:pxi-code-fold-m 1.1s}@keyframes pxi-code-fold-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(1,1.32)}40%{transform:scale(1,1.32);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1,.88)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-fold .d{animation:pxi-code-fold-d 1.1s}@keyframes pxi-code-fold-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.3,1);opacity:0}48%{transform:scale(.3,1);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}74%{transform:scale(1.14,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-fold .a{animation:pxi-code-fold-a 1.1s}@keyframes pxi-code-fold-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateY(-1.6px)}40%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(.6px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-fold .c{animation:pxi-code-fold-c 1.1s}@keyframes pxi-code-fold-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateY(1.6px)}40%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.6px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-fold .h{animation:pxi-code-fold-h 1.1s}@keyframes pxi-code-fold-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:rotate(180deg)}40%{transform:rotate(180deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(-8deg)}84%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCodeFold = forwardRef(function IconCodeFold2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-code-fold", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-code-fold ${className}` : "pxi pxi-code-fold",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3 4H15.5" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M3 20H12" }),
          /* @__PURE__ */ jsxs("g", { className: "m", children: [
            /* @__PURE__ */ jsx("path", { d: "M3 11.85A3.1 3.1 0 0 1 6.1 8.75L12.9 8.75A3.1 3.1 0 0 1 16 11.85L16 12.15A3.1 3.1 0 0 1 12.9 15.25L6.1 15.25A3.1 3.1 0 0 1 3 12.15Z" }),
            /* @__PURE__ */ jsx("path", { className: "d", d: "M6.45 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.75 12L6.76 12M9.2 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.5 12L9.51 12M11.95 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12.25 12L12.26 12" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "h", d: "M18.5 11.2L20.22 12.92A0.4 0.4 0 0 0 20.78 12.92L22.5 11.2" })
        ]
      }
    )
  ] });
});
export {
  IconCodeFold
};
