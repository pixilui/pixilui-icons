/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-ai-settings{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-settings *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-settings .g{animation:pxi-ai-settings-g .9s}@keyframes pxi-ai-settings-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(47deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:rotate(45deg)}44%{transform:rotate(45deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(94deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-settings .s{animation:pxi-ai-settings-s .9s}@keyframes pxi-ai-settings-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:rotate(10deg) scale(.8)}30%{transform:rotate(-20deg) scale(1.12)}42%{transform:rotate(-20deg) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:rotate(-90deg) scale(1.25)}84%{transform:rotate(-90deg) scale(.96)}100%{transform:rotate(-90deg)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconAiSettings = forwardRef(function IconAiSettings2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-ai-settings", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-ai-settings ${className}` : "pxi pxi-ai-settings",
        children: [
          /* @__PURE__ */ jsx("path", { className: "g", d: "M9.71 5.08A0.9 0.9 0 0 0 10.27 4.31L10.33 3.41A1.1 1.1 0 0 1 11.43 2.38L12.57 2.38A1.1 1.1 0 0 1 13.67 3.41L13.73 4.31A0.9 0.9 0 0 0 14.29 5.08L15.28 5.49A0.9 0.9 0 0 0 16.21 5.34L16.89 4.74A1.1 1.1 0 0 1 18.39 4.79L19.21 5.61A1.1 1.1 0 0 1 19.26 7.11L18.66 7.79A0.9 0.9 0 0 0 18.51 8.72L18.92 9.71A0.9 0.9 0 0 0 19.69 10.27L20.59 10.33A1.1 1.1 0 0 1 21.62 11.43L21.62 12.57A1.1 1.1 0 0 1 20.59 13.67L19.69 13.73A0.9 0.9 0 0 0 18.92 14.29L18.51 15.28A0.9 0.9 0 0 0 18.66 16.21L19.26 16.89A1.1 1.1 0 0 1 19.21 18.39L18.39 19.21A1.1 1.1 0 0 1 16.89 19.26L16.21 18.66A0.9 0.9 0 0 0 15.28 18.51L14.29 18.92A0.9 0.9 0 0 0 13.73 19.69L13.67 20.59A1.1 1.1 0 0 1 12.57 21.62L11.43 21.62A1.1 1.1 0 0 1 10.33 20.59L10.27 19.69A0.9 0.9 0 0 0 9.71 18.92L8.72 18.51A0.9 0.9 0 0 0 7.79 18.66L7.11 19.26A1.1 1.1 0 0 1 5.61 19.21L4.79 18.39A1.1 1.1 0 0 1 4.74 16.89L5.34 16.21A0.9 0.9 0 0 0 5.49 15.28L5.08 14.29A0.9 0.9 0 0 0 4.31 13.73L3.41 13.67A1.1 1.1 0 0 1 2.38 12.57L2.38 11.43A1.1 1.1 0 0 1 3.41 10.33L4.31 10.27A0.9 0.9 0 0 0 5.08 9.71L5.49 8.72A0.9 0.9 0 0 0 5.34 7.79L4.74 7.11A1.1 1.1 0 0 1 4.79 5.61L5.61 4.79A1.1 1.1 0 0 1 7.11 4.74L7.79 5.34A0.9 0.9 0 0 0 8.72 5.49Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M12 8.4Q12.86 11.14 15.6 12Q12.86 12.86 12 15.6Q11.14 12.86 8.4 12Q11.14 11.14 12 8.4Z" })
        ]
      }
    )
  ] });
});
export {
  IconAiSettings
};
