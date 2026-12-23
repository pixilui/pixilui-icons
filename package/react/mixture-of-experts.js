/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-mixture-of-experts{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mixture-of-experts *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mixture-of-experts .q{animation:pxi-mixture-of-experts-q 1.2s}@keyframes pxi-mixture-of-experts-q{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateX(-1px) scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(1px) scale(1.18)}38%{transform:translateX(-1px) scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateX(1px) scale(1.18)}66%{transform:translateX(-1px) scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(1px) scale(1.14)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mixture-of-experts .b{animation:pxi-mixture-of-experts-b 1.2s}@keyframes pxi-mixture-of-experts-b{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateX(1.8px) scale(1.3)}40%{transform:translateX(1.8px) scale(1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mixture-of-experts .d{animation:pxi-mixture-of-experts-d 1.2s}@keyframes pxi-mixture-of-experts-d{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateX(1.8px) scale(1.3)}66%{transform:translateX(1.8px) scale(1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mixture-of-experts .a{animation:pxi-mixture-of-experts-a 1.2s}@keyframes pxi-mixture-of-experts-a{0%,68%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(1.8px) scale(1.3)}97%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mixture-of-experts .c{animation:pxi-mixture-of-experts-c 1.2s}@keyframes pxi-mixture-of-experts-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-.8px) scale(.6)}66%{transform:translateX(-.8px) scale(.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMixtureOfExperts = forwardRef(function IconMixtureOfExperts2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-mixture-of-experts", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-mixture-of-experts ${className}` : "pxi pxi-mixture-of-experts",
        children: [
          /* @__PURE__ */ jsx("path", { className: "q", d: "M2 12a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z" }),
          /* @__PURE__ */ jsx("path", { d: "M7 12C11.5 12 11.5 3.9 16.9 3.9M7 12C11.5 12 11.5 9.3 16.9 9.3M7 12C11.5 12 11.5 14.7 16.9 14.7M7 12C11.5 12 11.5 20.1 16.9 20.1" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M17 3.9a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17 9.3a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "c", d: "M17 14.7a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M17 20.1a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconMixtureOfExperts
};
