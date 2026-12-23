/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-calendly{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-calendly *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-calendly .o{animation:pxi-brand-calendly-o 1.2s}@keyframes pxi-brand-calendly-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-370deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:rotate(-358deg)}100%{transform:rotate(-360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-calendly .i{animation:pxi-brand-calendly-i 1.2s}@keyframes pxi-brand-calendly-i{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-brand-calendly .o{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-calendly .i{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-calendly path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-calendly path{fill:#006BFF}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandCalendly = forwardRef(function IconBrandCalendly2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-calendly", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-calendly ${className}` : "pxi pxi-brand-calendly",
        children: [
          /* @__PURE__ */ jsx("path", { className: "i", d: "M18.38 13.89Q18.73 13.89 19.07 13.94C19.07 13.94 19.07 13.95 19.07 13.95A5 5 0 0 1 18.75 14.61L17.73 16.36A5.2 5.2 0 0 1 13.22 18.97H11.2A5.21 5.21 0 0 1 6.69 16.36L5.67 14.61A5.21 5.21 0 0 1 5.67 9.39L6.69 7.64A5.2 5.2 0 0 1 11.2 5.03H13.22A5.21 5.21 0 0 1 17.73 7.64L18.75 9.39C18.87 9.61 18.97 9.83 19.07 10.05C19.07 10.05 19.07 10.06 19.07 10.06A4.58 4.58 0 0 1 18.38 10.11C16.87 10.11 16.3 9.61 15.64 9.03C15 8.46 14.21 7.76 12.77 7.76H11.91C10.87 7.76 9.92 8.14 9.25 8.83C8.58 9.5 8.22 10.41 8.22 11.41V12.59C8.22 13.58 8.58 14.5 9.25 15.17C9.92 15.85 10.87 16.23 11.91 16.23H12.77C14.22 16.23 15 15.53 15.64 14.97C16.3 14.38 16.87 13.88 18.38 13.88" }),
          /* @__PURE__ */ jsx("path", { className: "o", d: "M18.38 11.19Q18.88 11.19 19.37 11.1Q19.36 11.09 19.36 11.08A5.25 5.25 0 0 0 19.07 10.07A3.83 3.83 0 0 0 20.73 9.39C20.73 9.38 20.72 9.38 20.72 9.37A8.83 8.83 0 0 0 19.48 6.85A9.08 9.08 0 0 0 17.54 4.85A8.87 8.87 0 0 0 12.18 3.07C10.98 3.07 9.8 3.3 8.71 3.77C7.64 4.22 6.69 4.87 5.87 5.69S4.4 7.46 3.95 8.53A8.92 8.92 0 0 0 3.25 12C3.25 13.21 3.48 14.38 3.95 15.48C4.4 16.54 5.05 17.5 5.87 18.32S7.64 19.79 8.71 20.24C9.81 20.7 10.98 20.94 12.18 20.94C14.13 20.94 15.99 20.32 17.54 19.16A9 9 0 0 0 19.48 17.16A9 9 0 0 0 20.72 14.64C20.72 14.63 20.73 14.62 20.73 14.62A3.83 3.83 0 0 0 19.07 13.94C19.21 13.61 19.3 13.27 19.36 12.92C19.37 12.92 19.37 12.91 19.37 12.9A4.88 4.88 0 0 1 21.37 13.77C21.94 14.19 21.83 14.66 21.74 14.95C20.49 19.03 16.68 22 12.18 22C6.66 22 2.18 17.52 2.18 12S6.66 2 12.18 2C16.68 2 20.49 4.97 21.74 9.05C21.83 9.34 21.94 9.82 21.37 10.24A4.83 4.83 0 0 1 19.37 11.1C19.48 11.7 19.48 12.31 19.37 12.9A5.25 5.25 0 0 0 18.38 12.81C14.9 12.81 15.08 15.17 12.77 15.17H11.91C10.33 15.17 9.29 14.03 9.29 12.59V11.41C9.29 9.96 10.33 8.83 11.91 8.83H12.77C15.08 8.83 14.9 11.18 18.38 11.19" })
        ]
      }
    )
  ] });
});
export {
  IconBrandCalendly
};
