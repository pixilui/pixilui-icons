/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-sentry{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-sentry *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-sentry .w{animation:pxi-brand-sentry-w 1.15s}@keyframes pxi-brand-sentry-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}}.pxi-brand-sentry .w{transform-box:view-box;transform-origin:12px 21px}.pxi-brand-sentry path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandSentry = forwardRef(function IconBrandSentry2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-sentry", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-sentry ${className}` : "pxi pxi-brand-sentry",
        children: /* @__PURE__ */ jsx("path", { className: "w", d: "M13.59 4.09C12.86 2.88 11.12 2.88 10.39 4.09L7.75 8.6A12.9 12.9 0 0 1 14.86 19.28H13.01A11.08 11.08 0 0 0 6.82 10.18L4.38 14.39A6.38 6.38 0 0 1 8.08 19.27H3.83A.3 .3 0 0 1 3.58 18.82L4.76 16.82A4.33 4.33 0 0 0 3.41 16.06L2.25 18.06A1.82 1.82 0 0 0 2.92 20.56A1.87 1.87 0 0 0 3.83 20.8H9.65A7.77 7.77 0 0 0 6.44 13.87L7.37 12.27A9.56 9.56 0 0 1 11.49 20.8H16.42A14.37 14.37 0 0 0 9.85 8.07L11.72 4.86A.31 .31 0 0 1 12.14 4.76C12.35 4.87 20.27 18.68 20.41 18.84A.3 .3 0 0 1 20.14 19.29H18.24Q18.27 20.06 18.24 20.82H20.15A1.84 1.84 0 0 0 21.75 18.06Z" })
      }
    )
  ] });
});
export {
  IconBrandSentry
};
