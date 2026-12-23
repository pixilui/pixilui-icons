/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-nodejs{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-nodejs *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-nodejs .a{animation:pxi-brand-nodejs-a 1.05s}@keyframes pxi-brand-nodejs-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-3deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-nodejs .b{animation:pxi-brand-nodejs-b 1.05s}@keyframes pxi-brand-nodejs-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(.5px,1px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translate(-.3px,-1px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}}.pxi-brand-nodejs .a{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-nodejs .b{transform-box:view-box;transform-origin:14.5px 12px}.pxi-brand-nodejs path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-nodejs path{fill:#5FA04E}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandNodejs = forwardRef(function IconBrandNodejs2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-nodejs", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-nodejs ${className}` : "pxi pxi-brand-nodejs",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M12 22C11.73 22 11.46 21.93 11.23 21.79L8.78 20.35C8.42 20.14 8.6 20.07 8.72 20.03C9.2 19.86 9.3 19.82 9.82 19.52C9.88 19.49 9.95 19.51 10.01 19.54L11.88 20.65A.24 .24 0 0 0 12.11 20.65L19.44 16.42A.23 .23 0 0 0 19.55 16.23V7.77A.23 .23 0 0 0 19.44 7.57L12.11 3.34A.23 .23 0 0 0 11.89 3.34L4.56 7.57A.23 .23 0 0 0 4.45 7.77V16.23A.23 .23 0 0 0 4.56 16.42L6.57 17.58C7.66 18.13 8.33 17.48 8.33 16.84V8.49C8.33 8.37 8.42 8.28 8.54 8.28H9.47C9.59 8.28 9.68 8.37 9.68 8.49V16.84C9.68 18.29 8.89 19.13 7.51 19.13C7.09 19.13 6.75 19.13 5.82 18.67L3.9 17.56A1.55 1.55 0 0 1 3.13 16.23V7.77C3.13 7.22 3.43 6.71 3.9 6.43L11.23 2.2A1.61 1.61 0 0 1 12.77 2.2L20.1 6.43C20.57 6.71 20.87 7.22 20.87 7.77V16.23A1.55 1.55 0 0 1 20.1 17.56L12.77 21.79C12.54 21.93 12.27 22 12 22" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M17.92 13.66C17.92 12.08 16.85 11.66 14.59 11.36C12.32 11.06 12.09 10.9 12.09 10.37C12.09 9.93 12.28 9.34 13.97 9.34C15.47 9.34 16.03 9.67 16.26 10.68A.21 .21 0 0 0 16.46 10.85H17.41A.22 .22 0 0 0 17.57 10.78A.22 .22 0 0 0 17.62 10.62C17.48 8.87 16.31 8.05 13.97 8.05C11.88 8.05 10.63 8.93 10.63 10.41C10.63 12.02 11.87 12.46 13.88 12.66C16.28 12.89 16.46 13.24 16.46 13.72C16.46 14.54 15.8 14.88 14.26 14.88C12.32 14.88 11.89 14.4 11.75 13.43A.21 .21 0 0 0 11.54 13.25H10.59A.21 .21 0 0 0 10.38 13.46C10.38 14.7 11.05 16.17 14.26 16.17C16.58 16.17 17.92 15.26 17.92 13.66" })
        ]
      }
    )
  ] });
});
export {
  IconBrandNodejs
};
