/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-phone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-phone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-phone .h{animation:pxi-phone-h .9s}@keyframes pxi-phone-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}8%{transform:rotate(-14deg);animation-timing-function:ease-in-out}15%{transform:rotate(12deg);animation-timing-function:ease-in-out}22%{transform:rotate(-12deg);animation-timing-function:ease-in-out}29%{transform:rotate(9deg);animation-timing-function:ease-in-out}36%{transform:rotate(0deg)}46%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}53%{transform:rotate(-11deg);animation-timing-function:ease-in-out}60%{transform:rotate(10deg);animation-timing-function:ease-in-out}67%{transform:rotate(-8deg);animation-timing-function:ease-in-out}75%{transform:rotate(5deg);animation-timing-function:ease-in-out}86%{transform:rotate(-1deg)}}}.pxi-phone .h{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconPhone = forwardRef(function IconPhone2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-phone", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-phone ${className}` : "pxi pxi-phone",
        children: /* @__PURE__ */ jsx("path", { className: "h", d: "M5.25 3.25H7.4A1.75 1.75 0 0 1 9.06 4.45L10 7.3A1.75 1.75 0 0 1 9.55 9.1L8.1 10.5A13 13 0 0 0 13.5 15.9L14.9 14.45A1.75 1.75 0 0 1 16.7 14L19.55 14.94A1.75 1.75 0 0 1 20.75 16.6V18.75A2 2 0 0 1 18.75 20.75A15.5 15.5 0 0 1 3.25 5.25A2 2 0 0 1 5.25 3.25Z" })
      }
    )
  ] });
});
export {
  IconPhone
};
