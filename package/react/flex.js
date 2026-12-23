/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-flex{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-flex *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flex .a{animation:pxi-flex-a 1.05s}@keyframes pxi-flex-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-17deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:rotate(9deg)}58%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-2deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flex .b{animation:pxi-flex-b 1.05s}@keyframes pxi-flex-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1.03,.86);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1,1.2)}58%{transform:scale(1,1.14);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-flex .a{transform-box:view-box;transform-origin:4px 19px}.pxi-flex .b{transform-box:view-box;transform-origin:12px 20.75px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconFlex = forwardRef(function IconFlex2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-flex", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-flex ${className}` : "pxi pxi-flex",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M3.25 18.5C3.5 13.5 4.6 8.6 6.9 4.1A2 2 0 0 1 9.2 3.1L10.7 3.6A1.7 1.7 0 0 1 11 6.6L8.9 7.7C8.7 9.6 9 11 9.7 12.1" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M9.7 12.1C12.8 9.6 18 10 20.3 13.3C22.6 16.8 20.8 20.75 16.5 20.75H5.5A2.25 2.25 0 0 1 3.25 18.5" })
        ]
      }
    )
  ] });
});
export {
  IconFlex
};
