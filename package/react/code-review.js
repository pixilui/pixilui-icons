/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-code-review{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-code-review *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-review .i{animation:pxi-code-review-i 1.05s}@keyframes pxi-code-review-i{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(-3.2px)}30%{transform:translateX(-3.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateX(3.2px)}60%{transform:translateX(3.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-review .e{animation:pxi-code-review-e 1.05s}@keyframes pxi-code-review-e{0%,72%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}79%{transform:scale(1,.08);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:scale(1,1.08)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-review .l{animation:pxi-code-review-l 1.05s}@keyframes pxi-code-review-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-2px)}32%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-review .r{animation:pxi-code-review-r 1.05s}@keyframes pxi-code-review-r{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(2px)}62%{transform:translateX(2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-code-review .s{animation:pxi-code-review-s 1.05s}@keyframes pxi-code-review-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-4deg)}90%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCodeReview = forwardRef(function IconCodeReview2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-code-review", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-code-review ${className}` : "pxi pxi-code-review",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M6 5.5L3.14 8.36A0.9 0.9 0 0 0 3.14 9.64L6 12.5" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M18 5.5L20.86 8.36A0.9 0.9 0 0 1 20.86 9.64L18 12.5" }),
          /* @__PURE__ */ jsxs("g", { className: "e", children: [
            /* @__PURE__ */ jsx("path", { d: "M5.5 17C7 14.5 9.3 13.1 12 13.1C14.7 13.1 17 14.5 18.5 17C17 19.5 14.7 20.9 12 20.9C9.3 20.9 7 19.5 5.5 17Z" }),
            /* @__PURE__ */ jsx("path", { className: "i", d: "M10.7 17a1.3 1.3 0 1 1 2.6 0a1.3 1.3 0 1 1 -2.6 0Z" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M13.4 3L10.6 10" })
        ]
      }
    )
  ] });
});
export {
  IconCodeReview
};
