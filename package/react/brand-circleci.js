/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-circleci{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-circleci *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-circleci .r{animation:pxi-brand-circleci-r 1.15s}@keyframes pxi-brand-circleci-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(372deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(357deg)}96%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-circleci .c{animation:pxi-brand-circleci-c 1.15s}@keyframes pxi-brand-circleci-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-brand-circleci .r{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-circleci .c{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-circleci path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandCircleci = forwardRef(function IconBrandCircleci2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-circleci", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-circleci ${className}` : "pxi pxi-brand-circleci",
        children: [
          /* @__PURE__ */ jsx("path", { className: "c", d: "M9.47 12A2.38 2.38 0 0 1 11.85 9.62A2.39 2.39 0 0 1 14.23 12A2.39 2.39 0 0 1 11.85 14.38A2.39 2.39 0 0 1 9.47 12" }),
          /* @__PURE__ */ jsx("path", { className: "r", d: "M11.85 2C7.18 2 3.27 5.2 2.16 9.52C2.15 9.55 2.15 9.58 2.15 9.62C2.15 9.88 2.36 10.1 2.63 10.1H6.66C6.85 10.1 7.02 9.99 7.09 9.82C7.92 8.02 9.74 6.76 11.85 6.76A5.24 5.24 0 0 1 17.09 12C17.09 14.89 14.74 17.24 11.85 17.24A5.23 5.23 0 0 1 7.09 14.18A.49 .49 0 0 0 6.66 13.9H2.63A.48 .48 0 0 0 2.15 14.38C2.15 14.41 2.16 14.44 2.16 14.48C3.26 18.8 7.18 22 11.85 22C17.37 22 21.85 17.52 21.85 12C21.85 6.48 17.37 2 11.85 2" })
        ]
      }
    )
  ] });
});
export {
  IconBrandCircleci
};
