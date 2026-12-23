/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-claude{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-claude *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-claude .w{animation:pxi-brand-claude-w 1.2s}@keyframes pxi-brand-claude-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:rotate(-24deg) scale(.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(12deg) scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-2deg) scale(.99)}100%{transform:none}}}.pxi-brand-claude .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-claude path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-claude path{fill:#D97757}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandClaude = forwardRef(function IconBrandClaude2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-claude", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-claude ${className}` : "pxi pxi-brand-claude",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M5.93 15.3L9.86 13.09L9.93 12.9L9.86 12.79H9.67L9.01 12.75L6.76 12.69L4.82 12.61L2.93 12.51L2.45 12.41L2.01 11.82L2.05 11.53L2.45 11.26L3.02 11.31L4.29 11.4L6.19 11.53L7.56 11.61L9.6 11.82H9.93L9.97 11.69L9.86 11.61L9.77 11.53L7.81 10.2L5.69 8.79L4.57 7.98L3.97 7.57L3.67 7.19L3.54 6.35L4.08 5.74L4.82 5.79L5 5.85L5.75 6.42L7.33 7.65L9.41 9.17L9.71 9.43L9.83 9.34L9.85 9.28L9.71 9.05L8.58 7.01L7.38 4.94L6.84 4.08L6.7 3.56A2.5 2.5 0 0 1 6.62 2.96L7.24 2.11L7.58 2L8.41 2.11L8.76 2.42L9.28 3.59L10.11 5.45L11.41 7.98L11.79 8.72L11.99 9.42L12.06 9.63H12.2V9.51L12.3 8.09L12.5 6.34L12.69 4.09L12.76 3.46L13.07 2.7L13.7 2.29L14.18 2.53L14.58 3.1L14.53 3.47L14.29 5.01L13.82 7.43L13.52 9.05H13.7L13.9 8.85L14.72 7.76L16.09 6.04L16.7 5.35L17.41 4.6L17.86 4.24H18.72L19.36 5.18L19.07 6.15L18.19 7.28L17.45 8.23L16.4 9.64L15.74 10.78L15.81 10.87L15.96 10.85L18.34 10.35L19.62 10.11L21.16 9.85L21.85 10.18L21.93 10.5L21.65 11.18L20.01 11.58L18.09 11.97L15.23 12.64L15.19 12.67L15.23 12.72L16.52 12.84L17.08 12.87H18.43L20.94 13.06L21.6 13.49L21.99 14.03L21.93 14.43L20.92 14.95L19.55 14.62L16.36 13.86L15.27 13.59H15.12V13.68L16.03 14.57L17.7 16.08L19.79 18.02L19.89 18.5L19.63 18.88L19.34 18.84L17.51 17.46L16.8 16.84L15.19 15.49H15.09V15.63L15.46 16.17L17.41 19.11L17.51 20.01L17.37 20.3L16.86 20.48L16.31 20.38L15.16 18.77L13.98 16.97L13.03 15.35L12.92 15.41L12.35 21.46L12.09 21.77L11.48 22L10.98 21.62L10.71 20.99L10.98 19.76L11.3 18.16L11.57 16.89L11.8 15.3L11.94 14.78L11.93 14.74L11.82 14.76L10.62 16.39L8.81 18.85L7.37 20.39L7.03 20.52L6.43 20.21L6.49 19.66L6.82 19.17L8.81 16.64L10.01 15.07L10.78 14.17L10.78 14.04H10.73L5.45 17.47L4.51 17.59L4.1 17.21L4.15 16.59L4.35 16.38L5.93 15.29Z" })
      }
    )
  ] });
});
export {
  IconBrandClaude
};
