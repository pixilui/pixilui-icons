/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-discord{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-discord *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-discord .w{animation:pxi-brand-discord-w 1s}@keyframes pxi-brand-discord-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.05,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-1.8px) scale(.98,1.04);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:scale(1.05,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-1.2px) scale(.99,1.02);animation-timing-function:cubic-bezier(.55,0,1,.45)}70%{transform:scale(1.03,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}}.pxi-brand-discord .w{transform-box:view-box;transform-origin:12px 19px}.pxi-brand-discord path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-discord path{fill:#5865F2}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandDiscord = forwardRef(function IconBrandDiscord2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-discord", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-discord ${className}` : "pxi pxi-brand-discord",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M18.93 5.64A16.5 16.5 0 0 0 14.86 4.38A.06 .06 0 0 0 14.79 4.41C14.62 4.72 14.42 5.13 14.29 5.45A15.25 15.25 0 0 0 9.71 5.45A10.83 10.83 0 0 0 9.2 4.41A.07 .07 0 0 0 9.13 4.38A16.42 16.42 0 0 0 5.06 5.64A.08 .08 0 0 0 5.04 5.66C2.44 9.54 1.73 13.32 2.08 17.05A.07 .07 0 0 0 2.11 17.09A16.58 16.58 0 0 0 7.1 19.62A.07 .07 0 0 0 7.17 19.6A11.67 11.67 0 0 0 8.19 17.94A.06 .06 0 0 0 8.16 17.85A10.83 10.83 0 0 1 6.6 17.1A.06 .06 0 0 1 6.59 17A8.33 8.33 0 0 0 6.9 16.75A.06 .06 0 0 1 6.97 16.74C10.24 18.24 13.78 18.24 17.02 16.74A.06 .06 0 0 1 17.08 16.75Q17.23 16.88 17.4 17A.06 .06 0 0 1 17.39 17.1A10.25 10.25 0 0 1 15.83 17.85A.06 .06 0 0 0 15.79 17.93C16.09 18.52 16.44 19.07 16.82 19.6A.07 .07 0 0 0 16.89 19.62A16.5 16.5 0 0 0 21.89 17.09A.07 .07 0 0 0 21.91 17.05C22.33 12.73 21.22 8.99 18.96 5.67A.05 .05 0 0 0 18.93 5.64M8.68 14.78C7.7 14.78 6.89 13.87 6.89 12.76C6.89 11.65 7.68 10.74 8.68 10.74C9.69 10.74 10.5 11.66 10.48 12.76C10.48 13.87 9.68 14.77 8.68 14.77M15.33 14.77C14.34 14.77 13.53 13.87 13.53 12.76C13.53 11.65 14.33 10.74 15.33 10.74C16.34 10.74 17.14 11.66 17.13 12.76C17.13 13.87 16.34 14.77 15.33 14.77" })
      }
    )
  ] });
});
export {
  IconBrandDiscord
};
