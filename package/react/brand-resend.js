/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-resend{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-resend *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-resend .w{animation:pxi-brand-resend-w .95s}@keyframes pxi-brand-resend-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-.6px) rotate(-12deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateX(.8px) rotate(7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-brand-resend .w{transform-box:view-box;transform-origin:6px 22px}.pxi-brand-resend path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandResend = forwardRef(function IconBrandResend2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-resend", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-resend ${className}` : "pxi pxi-brand-resend",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M14.23 2C18.11 2 20.41 4.3 20.41 7.36S18.11 12.72 14.23 12.72H12.28L22 22H15.13L7.73 14.97C7.2 14.48 6.95 13.91 6.95 13.42C6.95 12.72 7.44 12.11 8.38 11.85L12.19 10.83C13.64 10.44 14.64 9.32 14.64 7.85C14.64 6.06 13.17 5.02 11.36 5.02H2V2Z" })
      }
    )
  ] });
});
export {
  IconBrandResend
};
