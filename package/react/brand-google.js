/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-google{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-google *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-google .w{animation:pxi-brand-google-w 1.2s}@keyframes pxi-brand-google-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(371deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(357deg)}100%{transform:rotate(360deg)}}}.pxi-brand-google .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-google path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-google path{fill:#4285F4}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandGoogle = forwardRef(function IconBrandGoogle2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-google", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-google ${className}` : "pxi pxi-brand-google",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M12.4 11.1V13.83H18.93C18.73 15.37 18.22 16.49 17.44 17.28C16.49 18.23 15 19.28 12.4 19.28C8.38 19.28 5.23 16.03 5.23 12.01S8.38 4.74 12.4 4.74C14.57 4.74 16.16 5.6 17.32 6.7L19.25 4.78C17.62 3.2 15.44 2 12.4 2C6.89 2 2.26 6.49 2.26 12S6.89 22 12.4 22C15.38 22 17.62 21.02 19.38 19.2C21.18 17.4 21.74 14.86 21.74 12.81C21.74 12.18 21.7 11.59 21.6 11.1Z" })
      }
    )
  ] });
});
export {
  IconBrandGoogle
};
