/*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. The logo belongs to its owner. */
.pxi-brand-pytorch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-pytorch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-pytorch .f{animation:pxi-brand-pytorch-f 1.1s}@keyframes pxi-brand-pytorch-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-pytorch .s{animation:pxi-brand-pytorch-s 1.1s}@keyframes pxi-brand-pytorch-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(-.8px,.8px) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translate(1.4px,-1.4px) scale(1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:none}}}.pxi-brand-pytorch .f{transform-box:view-box;transform-origin:12px 14px}.pxi-brand-pytorch path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-pytorch path{fill:#EE4C2C}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBrandPytorch = forwardRef(function IconBrandPytorch2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-brand-pytorch", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-brand-pytorch ${className}` : "pxi pxi-brand-pytorch",
        children: [
          /* @__PURE__ */ jsx("path", { className: "f", d: "M12 2L6.13 7.88A8.22 8.22 0 0 0 6.13 19.56A8.22 8.22 0 0 0 17.81 19.56C21.13 16.31 21.13 11.06 17.88 7.88L16.43 9.33C18.85 11.75 18.85 15.69 16.43 18.11S10.07 20.53 7.65 18.11S5.23 11.75 7.65 9.33L11.52 5.46L12.01 4.9Z" }),
          /* @__PURE__ */ jsx("path", { className: "s", d: "M14.98 5.25A1.11 1.11 0 0 0 13.87 6.36A1.11 1.11 0 0 0 14.98 7.46A1.11 1.11 0 0 0 16.08 6.36A1.11 1.11 0 0 0 14.98 5.25Z" })
        ]
      }
    )
  ] });
});
export {
  IconBrandPytorch
};
