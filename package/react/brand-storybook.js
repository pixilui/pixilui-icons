/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-storybook{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-storybook *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-storybook .w{animation:pxi-brand-storybook-w 1.05s}@keyframes pxi-brand-storybook-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-11deg)}32%{transform:rotate(-11deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-brand-storybook .w{transform-box:view-box;transform-origin:4px 21px}.pxi-brand-storybook path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-storybook path{fill:#FF4785}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandStorybook = forwardRef(function IconBrandStorybook2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-storybook", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-storybook ${className}` : "pxi pxi-brand-storybook",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M15.93 2.2L15.83 4.46A.15 .15 0 0 0 16.07 4.59L16.95 3.92L17.7 4.5A.15 .15 0 0 0 17.93 4.39L17.85 2.09L18.96 2A1 1 0 0 1 20.02 3V21A1 1 0 0 1 18.97 22L5.56 21.4A1 1 0 0 1 4.6 20.43L3.98 3.93A1 1 0 0 1 4.92 2.88L15.92 2.19ZM13.37 9.75C13.37 10.14 16 9.95 16.36 9.68C16.36 7.02 14.93 5.61 12.31 5.61C9.68 5.61 8.23 7.04 8.23 9.18C8.23 12.89 13.23 12.96 13.23 14.98C13.23 15.57 12.96 15.9 12.35 15.9C11.55 15.9 11.23 15.49 11.27 14.1C11.27 13.8 8.23 13.7 8.13 14.1C7.9 17.46 9.98 18.43 12.38 18.43C14.7 18.43 16.52 17.19 16.52 14.95C16.52 10.97 11.43 11.08 11.43 9.12C11.43 8.31 12.03 8.2 12.38 8.2C12.75 8.2 13.42 8.26 13.37 9.76Z" })
      }
    )
  ] });
});
export {
  IconBrandStorybook
};
