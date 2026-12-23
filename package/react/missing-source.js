/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-missing-source{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-missing-source *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-missing-source .q{animation:pxi-missing-source-q 1.05s}@keyframes pxi-missing-source-q{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-1px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translateY(6px);opacity:0}42%{transform:translateY(-6px) rotate(-20deg);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}70%{transform:translateY(.6px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:rotate(-1deg)}98%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-missing-source .l{animation:pxi-missing-source-l 1.05s}@keyframes pxi-missing-source-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateX(3px)}40%{transform:translateX(3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-1px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-missing-source .r{animation:pxi-missing-source-r 1.05s}@keyframes pxi-missing-source-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateX(-3px)}40%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(1px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-missing-source .d{animation:pxi-missing-source-d 1.05s}@keyframes pxi-missing-source-d{0%,66%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}88%{transform:none}}}.pxi-missing-source .q{transform-box:view-box;transform-origin:12px 17px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconMissingSource = forwardRef(function IconMissingSource2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-missing-source", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-missing-source ${className}` : "pxi pxi-missing-source",
        children: [
          /* @__PURE__ */ jsx("path", { className: "l", d: "M7.25 3.5H6A3 3 0 0 0 3 6.5V17.5A3 3 0 0 0 6 20.5H7.25" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M16.75 3.5H18A3 3 0 0 1 21 6.5V17.5A3 3 0 0 1 18 20.5H16.75" }),
          /* @__PURE__ */ jsxs("g", { className: "q", children: [
            /* @__PURE__ */ jsx("path", { d: "M9.1 9.6A2.95 2.95 0 1 1 13.4 12.2C12.5 12.7 12 13.1 12 14.1" }),
            /* @__PURE__ */ jsx("path", { className: "d", d: "M11.7 16.9a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 16.9L12.01 16.9" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconMissingSource
};
