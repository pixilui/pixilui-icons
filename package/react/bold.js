/*! PixilUI Icons. MIT. */
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
const css = `/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-bold{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bold *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bold .a{animation:pxi-bold-a .8s}@keyframes pxi-bold-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.78,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1.16,1)}66%{transform:scale(.98,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bold .b{animation:pxi-bold-b .8s}@keyframes pxi-bold-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(.78,1)}34%{transform:scale(.78,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.16,1)}80%{transform:scale(.98,1)}}}.pxi-bold .a{transform-box:view-box;transform-origin:7px 12px}.pxi-bold .b{transform-box:view-box;transform-origin:7px 12px}`;
const stillCss = ".pxi[data-pxi-still] *{animation:none!important;transition:none!important}";
const IconBold = forwardRef(function IconBold2({ size = 24, still = false, className, ...props }, ref) {
  const named = props["aria-label"] != null || props["aria-labelledby"] != null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("style", { href: "pxi-bold", precedence: "pixilui-icons", children: css }),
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
        className: className ? `pxi pxi-bold ${className}` : "pxi pxi-bold",
        children: [
          /* @__PURE__ */ jsx("path", { className: "a", d: "M7 12V4.75A1 1 0 0 1 8 3.75H12.75A4.13 4.13 0 0 1 12.75 12H7" }),
          /* @__PURE__ */ jsx("path", { className: "b", d: "M7 12V19.25A1 1 0 0 0 8 20.25H13.75A4.13 4.13 0 0 0 13.75 12H7" })
        ]
      }
    )
  ] });
});
export {
  IconBold
};
