/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-record{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-record *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-record .r{animation:pxi-record-r .9s}@keyframes pxi-record-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.92)}36%{transform:scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.04)}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-record .d{animation:pxi-record-d .9s}@keyframes pxi-record-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:scale(1.16);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:scale(1.1)}86%{transform:scale(.99)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconRecord = forwardRef(function IconRecord2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-record", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-record ${className}` : "pxi pxi-record",
        children: [
          /* @__PURE__ */ jsx("path", { className: "r", d: "M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M6.75 12a5.25 5.25 0 1 1 10.5 0a5.25 5.25 0 1 1 -10.5 0Z" })
        ]
      }
    )
  ] });
});
export {
  IconRecord
};
