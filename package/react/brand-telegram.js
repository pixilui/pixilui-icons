/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-telegram{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-telegram *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-telegram .w{animation:pxi-brand-telegram-w 1s}@keyframes pxi-brand-telegram-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-1.2px,1px) rotate(-10deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translate(1.8px,-1.6px) rotate(8deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translate(-.3px,.3px) rotate(-1deg)}88%{transform:none}}}.pxi-brand-telegram .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-telegram path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-telegram path{fill:#26A5E4}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandTelegram = forwardRef(function IconBrandTelegram2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-telegram", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-telegram ${className}` : "pxi pxi-brand-telegram",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M11.95 2A10 10 0 0 0 2 12A10 10 0 0 0 12 22A10 10 0 0 0 22 12A10 10 0 0 0 12 2ZM16.09 8.02C16.17 8.02 16.36 8.04 16.48 8.14A.42 .42 0 0 1 16.62 8.41C16.63 8.48 16.65 8.66 16.63 8.8C16.48 10.38 15.83 14.22 15.5 15.99C15.36 16.74 15.09 16.99 14.82 17.02C14.24 17.07 13.8 16.63 13.23 16.26C12.35 15.69 11.86 15.33 11 14.76C10.02 14.11 10.66 13.75 11.22 13.17C11.37 13.02 13.92 10.69 13.97 10.48C13.98 10.45 13.99 10.35 13.93 10.3S13.78 10.27 13.72 10.28Q13.59 10.31 9.5 13.07Q8.9 13.48 8.42 13.47C8.06 13.46 7.37 13.27 6.86 13.1C6.24 12.9 5.74 12.79 5.78 12.45Q5.82 12.18 6.53 11.89Q10.9 9.99 12.36 9.38C15.14 8.23 15.71 8.03 16.09 8.02" })
      }
    )
  ] });
});
export {
  IconBrandTelegram
};
