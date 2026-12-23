/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-whatsapp{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-whatsapp *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-whatsapp .p{animation:pxi-brand-whatsapp-p 1s}@keyframes pxi-brand-whatsapp-p{0%{animation-timing-function:ease-in-out}7%{transform:rotate(-18deg);animation-timing-function:ease-in-out}14%{transform:rotate(18deg);animation-timing-function:ease-in-out}21%{transform:rotate(-18deg);animation-timing-function:ease-in-out}28%{transform:rotate(16deg);animation-timing-function:ease-in-out}35%{transform:rotate(-6deg);animation-timing-function:ease-in-out}42%{transform:none}54%{transform:none;animation-timing-function:ease-in-out}61%{transform:rotate(-14deg);animation-timing-function:ease-in-out}68%{transform:rotate(12deg);animation-timing-function:ease-in-out}76%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-whatsapp .b{animation:pxi-brand-whatsapp-b 1s}@keyframes pxi-brand-whatsapp-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-brand-whatsapp .p{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-whatsapp .b{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-whatsapp path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-whatsapp path{fill:#25D366}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandWhatsapp = forwardRef(function IconBrandWhatsapp2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-whatsapp", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-whatsapp ${className}` : "pxi pxi-brand-whatsapp",
        children: [
          /* @__PURE__ */ jsx("path", { className: "p", d: "M16.56 13.98C16.31 13.86 15.1 13.26 14.87 13.18C14.64 13.1 14.48 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 12.99 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.48 11.14 9.61 11.01 9.73 10.89C9.84 10.78 9.98 10.6 10.1 10.45S10.27 10.21 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61S9.77 8.26 9.57 7.77C9.36 7.28 9.16 7.35 9.01 7.34A10.83 10.83 0 0 0 8.53 7.33C8.37 7.33 8.1 7.4 7.87 7.64C7.65 7.89 7.01 8.49 7.01 9.71C7.01 10.93 7.89 12.11 8.02 12.27S9.76 14.94 12.25 16.01C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.69 16.56 16.68 16.03 16.89 15.45S17.1 14.38 17.03 14.27C16.97 14.17 16.81 14.11 16.56 13.98" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.04 20.15H12.04A8.22 8.22 0 0 1 7.85 19.01L7.54 18.83L4.43 19.65L5.26 16.61L5.06 16.29A8.22 8.22 0 0 1 3.8 11.91C3.81 7.37 7.5 3.67 12.04 3.67C14.24 3.67 16.31 4.53 17.87 6.09A8.18 8.18 0 0 1 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15M19.05 4.91A9.85 9.85 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62A9.92 9.92 0 0 0 12.04 21.83H12.04C17.5 21.83 21.95 17.38 21.95 11.92A9.85 9.85 0 0 0 19.05 4.91" })
        ]
      }
    )
  ] });
});
export {
  IconBrandWhatsapp
};
