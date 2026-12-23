/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-eye-scan{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-eye-scan *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eye-scan .f{animation:pxi-eye-scan-f 1.05s}@keyframes pxi-eye-scan-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.04)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eye-scan .e{animation:pxi-eye-scan-e 1.05s}@keyframes pxi-eye-scan-e{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(1.02,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(1,1.25)}60%{transform:scale(1,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eye-scan .d{animation:pxi-eye-scan-d 1.05s}@keyframes pxi-eye-scan-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateX(-2px) scale(1.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateX(2px) scale(1.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateX(0) scale(1)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconEyeScan = forwardRef(function IconEyeScan2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-eye-scan", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-eye-scan ${className}` : "pxi pxi-eye-scan",
        children: [
          /* @__PURE__ */ jsxs("g", { className: "f", children: [
            /* @__PURE__ */ jsx("path", { d: "M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8" }),
            /* @__PURE__ */ jsx("path", { d: "M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8" }),
            /* @__PURE__ */ jsx("path", { d: "M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16" }),
            /* @__PURE__ */ jsx("path", { d: "M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16" })
          ] }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M6 12.75C5.6 12.3 5.6 11.7 6 11.25C7.5 9.4 9.6 8.25 12 8.25C14.4 8.25 16.5 9.4 18 11.25C18.4 11.7 18.4 12.3 18 12.75C16.5 14.6 14.4 15.75 12 15.75C9.6 15.75 7.5 14.6 6 12.75Z" }),
          /* @__PURE__ */ jsx("path", { className: "d", d: "M11.7 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 12L12.01 12" })
        ]
      }
    )
  ] });
});
export {
  IconEyeScan
};
