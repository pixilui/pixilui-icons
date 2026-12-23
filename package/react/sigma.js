/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-sigma{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sigma *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sigma .a{animation:pxi-sigma-a .8s}@keyframes pxi-sigma-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1.04,.5)}34%{transform:scale(1.04,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(.97,1.1)}78%{transform:scale(1,.98)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sigma .b{animation:pxi-sigma-b .8s}@keyframes pxi-sigma-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1.04,.5)}34%{transform:scale(1.04,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(.97,1.1)}78%{transform:scale(1,.98)}}}.pxi-sigma .a{transform-box:view-box;transform-origin:12px 12px}.pxi-sigma .b{transform-box:view-box;transform-origin:12px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconSigma = forwardRef(function IconSigma2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-sigma", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-sigma ${className}` : "pxi pxi-sigma",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M18.25 7L18.25 5.35A1.6 1.6 0 0 0 16.65 3.75L8.59 3.75A1.4 1.4 0 0 0 7.54 6.07L12.75 12" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M12.75 12L7.54 17.93A1.4 1.4 0 0 0 8.59 20.25L16.65 20.25A1.6 1.6 0 0 0 18.25 18.65L18.25 17" })
        ]
      }
    )
  ] });
});
export {
  IconSigma
};
