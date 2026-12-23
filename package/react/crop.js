/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-crop{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-crop *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-crop .a{animation:pxi-crop-a .8s}@keyframes pxi-crop-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(-1px,1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(1.7px,-1.7px)}50%{transform:translate(1.7px,-1.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translate(-.3px,.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-crop .b{animation:pxi-crop-b .8s}@keyframes pxi-crop-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(1px,-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(-1.7px,1.7px)}50%{transform:translate(-1.7px,1.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translate(.3px,-.3px)}}}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconCrop = forwardRef(function IconCrop2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-crop", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-crop ${className}` : "pxi pxi-crop",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M6.75 2.25V14A3.25 3.25 0 0 0 10 17.25H21.75" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M2.25 6.75H14A3.25 3.25 0 0 1 17.25 10V21.75" })
        ]
      }
    )
  ] });
});
export {
  IconCrop
};
