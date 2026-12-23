/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-deno{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-deno *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-deno .w{animation:pxi-brand-deno-w 1.15s}@keyframes pxi-brand-deno-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(.5px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(-.7px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-2deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-deno .e{animation:pxi-brand-deno-e 1.15s}@keyframes pxi-brand-deno-e{0%,30%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:none}54%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}}.pxi-brand-deno .w{transform-box:view-box;transform-origin:14px 22px}.pxi-brand-deno path{fill:currentColor;stroke:none}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandDeno = forwardRef(function IconBrandDeno2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-deno", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-deno ${className}` : "pxi pxi-brand-deno",
        children: /* @__PURE__ */ jsxs("g", { className: "w", children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.92 17.02A9.92 9.92 0 0 1 2 12.82Q2 12.24 2.06 11.67A10 10 0 0 1 2.26 10.56A10 10 0 0 1 5.35 5.35A10 10 0 0 1 9.9 3.04A10 10 0 0 1 12.76 2.85C13.97 2.94 15.12 3.25 16.16 3.72A10 10 0 0 1 18.48 5.2A10.02 10.02 0 0 1 21.85 11.1A10 10 0 0 1 22 12.82Q22 13.2 21.97 13.58A10 10 0 0 1 21.36 16.34A10 10 0 0 1 19.38 19.57C18.27 20.7 16.86 21.2 15.69 21.18A3.67 3.67 0 0 1 13.42 20.33C12.59 19.61 12.26 18.8 12.14 17.89A4.17 4.17 0 0 1 12.25 16.63C12.34 16.31 12.56 15.7 12.88 15.43C12.5 15.27 12.02 14.91 11.86 14.74C11.82 14.7 11.83 14.63 11.86 14.59A.13 .13 0 0 1 12.01 14.54C12.34 14.65 12.73 14.77 13.15 14.83C13.7 14.93 14.39 15.04 15.08 15.08C16.77 15.16 18.54 14.4 19.09 12.89S19.43 9.88 17.46 8.98S14.58 7.02 12.99 6.38C11.95 5.96 10.79 6.21 9.61 6.86C6.41 8.63 3.54 14.21 4.87 19.39A.16 .16 0 0 1 4.6 19.55A10 10 0 0 1 3.56 18.19A10 10 0 0 1 2.92 17.02" }),
          /* @__PURE__ */ jsx("path", { className: "e", d: "M11.64 7.07C12.18 7.03 12.65 7.49 12.73 8.1C12.84 8.92 12.54 9.76 11.56 9.78C10.72 9.8 10.46 8.95 10.52 8.43C10.57 7.92 11 7.12 11.64 7.07" })
        ] })
      }
    )
  ] });
});
export {
  IconBrandDeno
};
