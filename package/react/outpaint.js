/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-outpaint{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-outpaint *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-outpaint .f{animation:pxi-outpaint-f 1s}@keyframes pxi-outpaint-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.68)}32%{transform:scale(.68);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.08)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-outpaint .i{animation:pxi-outpaint-i 1s}@keyframes pxi-outpaint-i{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.92)}32%{transform:scale(.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.07)}76%{transform:none}}}.pxi-outpaint .f{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconOutpaint = forwardRef(function IconOutpaint2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-outpaint", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-outpaint ${className}` : "pxi pxi-outpaint",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16" }),
          /* @__PURE__ */ jsx("path", { className: "f", d: "M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16" }),
          /* @__PURE__ */ jsxs("g", { className: "i", children: [
            /* @__PURE__ */ jsx("path", { d: "M6.75 9.35A2.6 2.6 0 0 1 9.35 6.75L14.65 6.75A2.6 2.6 0 0 1 17.25 9.35L17.25 14.65A2.6 2.6 0 0 1 14.65 17.25L9.35 17.25A2.6 2.6 0 0 1 6.75 14.65Z" }),
            /* @__PURE__ */ jsx("path", { d: "M7 15.2L9.65 12.47A0.8 0.8 0 0 1 10.77 12.45L11.87 13.5A0.8 0.8 0 0 0 12.95 13.52L13.48 13.06A0.8 0.8 0 0 1 14.53 13.06L17 15.2" })
          ] })
        ]
      }
    )
  ] });
});
export {
  IconOutpaint
};
