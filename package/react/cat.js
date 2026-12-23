/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cat{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cat *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cat .h{animation:pxi-cat-h 1.1s}@keyframes pxi-cat-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-2deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cat .e{animation:pxi-cat-e 1.1s}@keyframes pxi-cat-e{0%,20%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(1.5,.05)}36%{transform:scale(1.5,.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:none}60%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.5,.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1.1,1.3)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cat .m{animation:pxi-cat-m 1.1s}@keyframes pxi-cat-m{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1px) scale(1.4,1.2)}76%{transform:none}}}.pxi-cat .h{transform-box:view-box;transform-origin:12px 21px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCat = forwardRef(function IconCat2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-cat", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-cat ${className}` : "pxi pxi-cat",
        children: /* @__PURE__ */ jsxs("g", { className: "h", children: [
          /* @__PURE__ */ jsx("path", { d: "M4 4.75A.9 .9 0 0 1 5.5 4.1L8.4 6.6A10.4 10.4 0 0 1 15.6 6.6L18.5 4.1A.9 .9 0 0 1 20 4.75V13.25A8 8 0 0 1 4 13.25Z" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M8.75 11.75V12.75M15.25 11.75V12.75" }),
          /* @__PURE__ */ jsx("path", { className: "m", d: "M10.75 15.75L12 16.75L13.25 15.75" })
        ] })
      }
    )
  ] });
});
export {
  IconCat
};
