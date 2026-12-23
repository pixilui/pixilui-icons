/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bring-forward{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bring-forward *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bring-forward .a{animation:pxi-bring-forward-a .9s}@keyframes pxi-bring-forward-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(-1.6px,-1.6px) scale(.84)}26%{transform:translate(-1.6px,-1.6px) scale(.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translate(1.2px,1.2px) scale(1.18)}72%{transform:scale(.98)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bring-forward .b{animation:pxi-bring-forward-b .9s}@keyframes pxi-bring-forward-b{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translate(-1.6px,-1.6px) scale(.88)}72%{transform:translate(.2px,.2px)}88%{transform:none}}}.pxi-bring-forward .b{transform-box:view-box;transform-origin:8.6px 8.6px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBringForward = forwardRef(function IconBringForward2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bring-forward", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bring-forward ${className}` : "pxi pxi-bring-forward",
        children: [
          /* @__PURE__ */ jsx("path", { className: "b", d: "M14.75 5.5V5.25A2.75 2.75 0 0 0 12 2.5H5.25A2.75 2.75 0 0 0 2.5 5.25V12A2.75 2.75 0 0 0 5.25 14.75H5.5" }),
          /* @__PURE__ */ jsx("path", { className: "a", d: "M8.75 12.25A3.5 3.5 0 0 1 12.25 8.75L17.5 8.75A3.5 3.5 0 0 1 21 12.25L21 17.5A3.5 3.5 0 0 1 17.5 21L12.25 21A3.5 3.5 0 0 1 8.75 17.5Z" })
        ]
      }
    )
  ] });
});
export {
  IconBringForward
};
